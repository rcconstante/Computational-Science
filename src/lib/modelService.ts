import * as tf from '@tensorflow/tfjs';

let model: tf.LayersModel | null = null;
let isLoading = false;
let loadError: string | null = null;

// Feature means and stds for scaling (these should match training data)
// Based on typical ecological data ranges
const featureMeans = [30, 50, 100, 1.5, 0.3, 0.8, 0.2, 1.5, 0.8, 1.5, 0.8];
const featureStds = [15, 25, 50, 0.8, 0.2, 0.5, 0.15, 0.8, 0.5, 0.8, 0.5];

export interface ModelInput {
  dateSeq: number;
  cover: number;
  vaCover: number;
  preyDensity: number;
  vaPreyDensity: number;
  predatorDensity: number;
  vaPredatorDensity: number;
  preyLag1: number;
  predatorLag1: number;
  preyLag2: number;
  predatorLag2: number;
}

export interface ModelPrediction {
  preyPrediction: number;
  predatorPrediction: number;
}

export async function loadModel(modelPath: string = '/model/model.json'): Promise<boolean> {
  if (model) return true;
  if (isLoading) return false;

  isLoading = true;
  loadError = null;

  try {
    console.log('Loading model from:', modelPath);
    
    if (model) {
      model.dispose();
    }
    
    model = await tf.loadLayersModel(modelPath);
    console.log('✓ Model loaded successfully');
    
    // Test prediction to warm up the model
    const test = tf.zeros([1, 11]);
    const output = model.predict(test) as tf.Tensor;
    test.dispose();
    output.dispose();
    console.log('✓ Model warmed up');
    
    isLoading = false;
    return true;
  } catch (error) {
    console.error('Error loading model:', error);
    loadError = error instanceof Error ? error.message : 'Failed to load model';
    model = null;
    isLoading = false;
    return false;
  }
}

export function getModelStatus(): { loaded: boolean; loading: boolean; error: string | null } {
  return {
    loaded: model !== null,
    loading: isLoading,
    error: loadError,
  };
}

function scaleInput(input: number[]): number[] {
  return input.map((val, i) => (val - featureMeans[i]) / featureStds[i]);
}

async function predictRaw(inputData: number[]): Promise<[number, number]> {
  if (!model) throw new Error('Model not loaded');
  if (inputData.length !== 11) throw new Error('Expected 11 features');
  
  const result = tf.tidy(() => {
    const input = tf.tensor2d([inputData], [1, 11]);
    const output = model!.predict(input) as tf.Tensor;
    const values = output.dataSync();
    return [values[0], values[1]] as [number, number];
  });
  
  return result;
}

export async function predict(input: ModelInput): Promise<ModelPrediction | null> {
  if (!model) {
    const loaded = await loadModel();
    if (!loaded) return null;
  }

  try {
    const inputArray = [
      input.dateSeq,
      input.cover,
      input.vaCover,
      input.preyDensity,
      input.vaPreyDensity,
      input.predatorDensity,
      input.vaPredatorDensity,
      input.preyLag1,
      input.predatorLag1,
      input.preyLag2,
      input.predatorLag2,
    ];

    const scaledInput = scaleInput(inputArray);
    const [preyPred, predatorPred] = await predictRaw(scaledInput);
    
    return {
      preyPrediction: preyPred,
      predatorPrediction: predatorPred,
    };
  } catch (error) {
    console.error('Prediction error:', error);
    return null;
  }
}

export async function predictTimeSeries(
  initialInput: ModelInput,
  steps: number
): Promise<Array<{ time: number; prey: number; predator: number; preyPredicted: number; predatorPredicted: number }>> {
  const results: Array<{ time: number; prey: number; predator: number; preyPredicted: number; predatorPredicted: number }> = [];
  
  let currentInput = { ...initialInput };
  let preyLag2 = currentInput.preyLag2;
  let preyLag1 = currentInput.preyLag1;
  let predatorLag2 = currentInput.predatorLag2;
  let predatorLag1 = currentInput.predatorLag1;

  for (let t = 0; t < steps; t++) {
    const prediction = await predict({
      ...currentInput,
      dateSeq: currentInput.dateSeq + t,
      preyLag1,
      predatorLag1,
      preyLag2,
      predatorLag2,
    });

    if (prediction) {
      results.push({
        time: t + 1,
        prey: currentInput.preyDensity,
        predator: currentInput.predatorDensity,
        preyPredicted: prediction.preyPrediction,
        predatorPredicted: prediction.predatorPrediction,
      });

      // Update lags for next prediction
      preyLag2 = preyLag1;
      preyLag1 = prediction.preyPrediction;
      predatorLag2 = predatorLag1;
      predatorLag1 = prediction.predatorPrediction;
    }
  }

  return results;
}

export const defaultModelInput: ModelInput = {
  dateSeq: 1,
  cover: 50,
  vaCover: 100,
  preyDensity: 1.5,
  vaPreyDensity: 0.3,
  predatorDensity: 0.8,
  vaPredatorDensity: 0.2,
  preyLag1: 1.4,
  predatorLag1: 0.75,
  preyLag2: 1.3,
  predatorLag2: 0.7,
};

export function disposeModel() {
  if (model) {
    model.dispose();
    model = null;
  }
}
