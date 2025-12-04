import { useState, useEffect, useCallback } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { cn } from "@/lib/utils";
import {
  loadModel,
  predict,
  predictTimeSeries,
  getModelStatus,
  defaultModelInput,
  ModelInput,
} from "@/lib/modelService";
import { Brain, RefreshCw, Loader2 } from "lucide-react";

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="rounded-lg border border-border bg-card p-3 shadow-soft">
        <p className="mb-2 text-sm font-medium text-foreground">Step: {label}</p>
        <div className="space-y-1">
          {payload.map((entry: any, index: number) => (
            <p key={index} className="flex items-center gap-2 text-sm">
              <span
                className="inline-block h-2 w-2 rounded-full"
                style={{ backgroundColor: entry.color }}
              />
              <span className="text-muted-foreground">{entry.name}:</span>
              <span className="font-semibold text-foreground">
                {entry.value?.toFixed(4)}
              </span>
            </p>
          ))}
        </div>
      </div>
    );
  }
  return null;
};

export function ANNPredictions() {
  const [modelStatus, setModelStatus] = useState(getModelStatus());
  const [input, setInput] = useState<ModelInput>(defaultModelInput);
  const [predictions, setPredictions] = useState<Array<{
    time: number;
    preyPredicted: number;
    predatorPredicted: number;
  }>>([]);
  const [currentPrediction, setCurrentPrediction] = useState<{
    prey: number;
    predator: number;
  } | null>(null);
  const [isLoadingPrediction, setIsLoadingPrediction] = useState(false);

  // Load model on mount
  useEffect(() => {
    const initModel = async () => {
      await loadModel();
      setModelStatus(getModelStatus());
    };
    initModel();
  }, []);

  // Make predictions whenever input changes
  const makePrediction = useCallback(async () => {
    if (!modelStatus.loaded) return;
    
    setIsLoadingPrediction(true);
    
    // Single prediction
    const result = await predict(input);
    if (result) {
      setCurrentPrediction({
        prey: result.preyPrediction,
        predator: result.predatorPrediction,
      });
    }

    // Time series prediction
    const series = await predictTimeSeries(input, 20);
    setPredictions(series.map(s => ({
      time: s.time,
      preyPredicted: s.preyPredicted,
      predatorPredicted: s.predatorPredicted,
    })));
    
    setIsLoadingPrediction(false);
  }, [input, modelStatus.loaded]);

  useEffect(() => {
    makePrediction();
  }, [makePrediction]);

  const handleInputChange = (key: keyof ModelInput, value: number) => {
    setInput(prev => ({ ...prev, [key]: value }));
  };

  const resetInputs = () => {
    setInput(defaultModelInput);
  };

  const inputFields = [
    { key: "dateSeq", label: "Time Sequence", min: 1, max: 60, step: 1 },
    { key: "cover", label: "Vegetation Cover (%)", min: 0, max: 100, step: 1 },
    { key: "preyDensity", label: "Current Prey Density (log)", min: 0, max: 3, step: 0.1 },
    { key: "predatorDensity", label: "Current Predator Density (log)", min: 0, max: 2, step: 0.1 },
    { key: "preyLag1", label: "Prey Density (t-1)", min: 0, max: 3, step: 0.1 },
    { key: "predatorLag1", label: "Predator Density (t-1)", min: 0, max: 2, step: 0.1 },
  ];

  return (
    <div className="rounded-2xl border border-border/50 bg-card/80 backdrop-blur-sm p-6 shadow-soft">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <h2 className="font-display text-xl font-semibold text-foreground flex items-center gap-2">
            <Brain className="h-5 w-5 text-primary" />
            Real-time ANN Predictions
          </h2>
          <div className="flex items-center gap-2">
            <span className={cn(
              "h-2 w-2 rounded-full",
              modelStatus.loaded ? "bg-green-500" : modelStatus.loading ? "bg-yellow-500 animate-pulse" : "bg-red-500"
            )} />
            <span className="text-xs text-muted-foreground">
              {modelStatus.loading ? "Loading..." : 
               modelStatus.loaded ? "Model Ready" : 
               modelStatus.error ? "Error" : "Not Loaded"}
            </span>
          </div>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={resetInputs}
          className="text-muted-foreground hover:text-foreground"
        >
          <RefreshCw className="mr-1 h-4 w-4" />
          Reset
        </Button>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Input Controls */}
        <div className="space-y-4">
          <h3 className="text-sm font-medium text-muted-foreground mb-4">Input Parameters</h3>
          {inputFields.map((field) => (
            <div key={field.key} className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">{field.label}</span>
                <span className="font-medium text-foreground">
                  {input[field.key as keyof ModelInput].toFixed(field.step < 1 ? 2 : 0)}
                </span>
              </div>
              <Slider
                value={[input[field.key as keyof ModelInput]]}
                min={field.min}
                max={field.max}
                step={field.step}
                onValueChange={(vals) => handleInputChange(field.key as keyof ModelInput, vals[0])}
                className="cursor-pointer"
              />
            </div>
          ))}
        </div>

        {/* Prediction Chart */}
        <div className="lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-muted-foreground">
              Predicted Population Trajectory (20 steps)
            </h3>
            {isLoadingPrediction && (
              <Loader2 className="h-4 w-4 animate-spin text-primary" />
            )}
          </div>
          
          {/* Current Prediction Display */}
          {currentPrediction && (
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div className="rounded-lg bg-prey/10 border border-prey/20 p-3 text-center">
                <p className="text-xs text-muted-foreground">🐟 Predicted Killifish</p>
                <p className="text-2xl font-bold text-prey">
                  {currentPrediction.prey.toFixed(4)}
                </p>
                <p className="text-xs text-muted-foreground">log density</p>
              </div>
              <div className="rounded-lg bg-predator/10 border border-predator/20 p-3 text-center">
                <p className="text-xs text-muted-foreground">🐠 Predicted Mosquitofish</p>
                <p className="text-2xl font-bold text-predator">
                  {currentPrediction.predator.toFixed(4)}
                </p>
                <p className="text-xs text-muted-foreground">log density</p>
              </div>
            </div>
          )}

          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={predictions} margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.5} />
                <XAxis
                  dataKey="time"
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                  label={{ value: "Time Step", position: "bottom", offset: 0, fill: "hsl(var(--muted-foreground))", fontSize: 12 }}
                />
                <YAxis
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                  label={{ value: "Log Density", angle: -90, position: "insideLeft", fill: "hsl(var(--muted-foreground))", fontSize: 12 }}
                />
                <Tooltip content={<CustomTooltip />} />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="preyPredicted"
                  name="🐟 Killifish (Predicted)"
                  stroke="hsl(var(--prey))"
                  strokeWidth={3}
                  dot={false}
                  activeDot={{ r: 6, fill: "hsl(var(--prey))", stroke: "hsl(var(--background))", strokeWidth: 2 }}
                />
                <Line
                  type="monotone"
                  dataKey="predatorPredicted"
                  name="🐠 Mosquitofish (Predicted)"
                  stroke="hsl(var(--predator))"
                  strokeWidth={3}
                  dot={false}
                  activeDot={{ r: 6, fill: "hsl(var(--predator))", stroke: "hsl(var(--background))", strokeWidth: 2 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Model Info */}
      <div className="mt-6 rounded-lg bg-primary/5 border border-primary/20 p-4">
        <p className="text-xs text-muted-foreground leading-relaxed">
          <span className="font-semibold text-foreground">🧠 Neural Network:</span>{" "}
          3-layer ANN (64→32→2 neurons) trained on Wacissa River ecological data. 
          Adjust input parameters to see real-time predictions from the TensorFlow.js model running in your browser!
        </p>
      </div>
    </div>
  );
}
