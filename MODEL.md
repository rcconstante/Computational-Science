# EcoFlow ANN Model Documentation

## Overview

This project uses an Artificial Neural Network (ANN) to predict predator-prey population dynamics based on ecological data from the Wacissa River ecosystem. The model predicts both **Killifish (prey)** and **Mosquitofish (predator)** log densities simultaneously.

## Model Architecture

```
Input Layer:  11 features
    ↓
Dense Layer:  64 neurons (ReLU activation)
    ↓
Dense Layer:  32 neurons (ReLU activation)
    ↓
Output Layer: 2 neurons (Linear activation)
              → [prey_prediction, predator_prediction]
```

## Input Features

| Feature | Description | Typical Range |
|---------|-------------|---------------|
| `DATESEQ` | Time sequence index | 1-60 |
| `COVER1` | Vegetation cover (%) | 0-100 |
| `VA1COVER` | Variance of vegetation cover | 0-200 |
| `ME2LOGHETADS` | Current prey density (log) | 0-3 |
| `VA2LOGHETADS` | Variance of prey density | 0-1 |
| `ME4LOGGAMBO` | Current predator density (log) | 0-2 |
| `VA4LOGGAMBO` | Variance of predator density | 0-0.5 |
| `prey_lag1` | Prey density at t-1 | 0-3 |
| `pred_lag1` | Predator density at t-1 | 0-2 |
| `prey_lag2` | Prey density at t-2 | 0-3 |
| `pred_lag2` | Predator density at t-2 | 0-2 |

## Output

- **prey_prediction**: Predicted log density of Killifish (ME2LOGHETADS)
- **predator_prediction**: Predicted log density of Mosquitofish (ME4LOGGAMBO)

## Training Details

- **Optimizer**: Adam (learning rate: 0.001)
- **Loss Function**: Mean Squared Error (MSE)
- **Epochs**: 30
- **Batch Size**: 16
- **Data Split**: 70% train, 15% validation, 15% test
- **Preprocessing**: StandardScaler normalization

## TensorFlow.js Integration

The trained Keras model is converted to TensorFlow.js format for browser-based inference:

```bash
tensorflowjs_converter --input_format=keras ann_model.h5 public/model/
```

### Model Files

After conversion, copy to `public/model/`:
- `model.json` - Model architecture and weight manifest
- `group1-shard1of1.bin` - Model weights (~13KB)

## Usage in React/Vite

The model is loaded and used via `src/lib/modelService.ts`:

```typescript
import { loadModel, predict } from '@/lib/modelService';

// Load the model
await loadModel();

// Make a prediction
const result = await predict({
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
});

console.log(result.preyPrediction, result.predatorPrediction);
```

## Retraining the Model

See the training notebook/script (separate file) for full training pipeline including:
- Data loading and preprocessing
- Feature engineering with lag variables
- Model comparison (Random Forest, XGBoost, ANN)
- Evaluation metrics
- TensorFlow.js export