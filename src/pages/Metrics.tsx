import { cn } from "@/lib/utils";
import { TrendingUp, Target, BarChart3 } from "lucide-react";
import { Header } from "@/components/Header";
import { EcosystemBackground } from "@/components/EcosystemBackground";

interface MetricCardProps {
  title: string;
  metrics: {
    mae: number;
    rmse: number;
    r2: number;
  };
  variant: "prey" | "predator";
  modelType: string;
}

function MetricCard({ title, metrics, variant, modelType }: MetricCardProps) {
  return (
    <div
      className={cn(
        "rounded-xl border border-border/50 bg-card/80 backdrop-blur-sm p-4 transition-all duration-300 hover:shadow-soft",
        variant === "prey" ? "hover:border-prey/30" : "hover:border-predator/30"
      )}
    >
      <div className="flex items-center gap-2 mb-3">
        <span className={cn(
          "text-lg",
          variant === "prey" ? "text-prey" : "text-predator"
        )}>
          {variant === "prey" ? "🐟" : "🐠"}
        </span>
        <div>
          <h4 className="text-sm font-semibold text-foreground">{title}</h4>
          <span className="text-xs text-muted-foreground">{modelType}</span>
        </div>
      </div>
      
      <div className="grid grid-cols-3 gap-2">
        <div className="text-center p-2 rounded-lg bg-background/50">
          <Target className="h-4 w-4 mx-auto mb-1 text-muted-foreground" />
          <p className="text-xs text-muted-foreground">MAE</p>
          <p className={cn(
            "text-sm font-bold",
            variant === "prey" ? "text-prey" : "text-predator"
          )}>
            {metrics.mae.toFixed(4)}
          </p>
        </div>
        <div className="text-center p-2 rounded-lg bg-background/50">
          <BarChart3 className="h-4 w-4 mx-auto mb-1 text-muted-foreground" />
          <p className="text-xs text-muted-foreground">RMSE</p>
          <p className={cn(
            "text-sm font-bold",
            variant === "prey" ? "text-prey" : "text-predator"
          )}>
            {metrics.rmse.toFixed(4)}
          </p>
        </div>
        <div className="text-center p-2 rounded-lg bg-background/50">
          <TrendingUp className="h-4 w-4 mx-auto mb-1 text-muted-foreground" />
          <p className="text-xs text-muted-foreground">R²</p>
          <p className={cn(
            "text-sm font-bold",
            variant === "prey" ? "text-prey" : "text-predator"
          )}>
            {(metrics.r2 * 100).toFixed(2)}%
          </p>
        </div>
      </div>
    </div>
  );
}

const Metrics = () => {
  const preyMetrics = {
    randomForest: { mae: 0.1378, rmse: 0.3295, r2: 0.9030 },
    xgboost: { mae: 0.1026, rmse: 0.2134, r2: 0.9593 },
  };

  const predatorMetrics = {
    randomForest: { mae: 0.0197, rmse: 0.0280, r2: 0.9971 },
    xgboost: { mae: 0.0230, rmse: 0.0351, r2: 0.9954 },
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-background">
      <EcosystemBackground preyCount={25} predatorCount={12} />
      
      <div className="relative z-10 mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <Header />

        {/* Page Title */}
        <div className="mb-8 animate-fade-in-up">
          <h1 className="font-display text-3xl font-bold text-foreground sm:text-4xl">
            📊 Model Analytics
          </h1>
          <p className="mt-2 text-muted-foreground">
            Performance metrics and training visualizations
          </p>
        </div>

        {/* Model Performance Metrics */}
        <div className="mb-8 animate-fade-in-up animation-delay-100">
          <div className="rounded-2xl border border-border/50 bg-card/80 backdrop-blur-sm p-6 shadow-soft">
            <div className="mb-6">
              <h2 className="font-display text-xl font-semibold text-foreground flex items-center gap-2">
                <span>📈</span> Model Performance Metrics
              </h2>
              <p className="text-sm text-muted-foreground mt-1">
                Comparison of machine learning models trained on Wacissa River ecological data
              </p>
            </div>

            <div className="space-y-6">
              {/* Prey Models */}
              <div>
                <h3 className="text-sm font-medium text-muted-foreground mb-3 flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-prey" />
                  Prey Models (Killifish - Heterandria formosa)
                </h3>
                <div className="grid gap-3 sm:grid-cols-2">
                  <MetricCard
                    title="Random Forest"
                    metrics={preyMetrics.randomForest}
                    variant="prey"
                    modelType="n_estimators=300"
                  />
                  <MetricCard
                    title="XGBoost"
                    metrics={preyMetrics.xgboost}
                    variant="prey"
                    modelType="lr=0.05, depth=4"
                  />
                </div>
              </div>

              {/* Predator Models */}
              <div>
                <h3 className="text-sm font-medium text-muted-foreground mb-3 flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-predator" />
                  Predator Models (Mosquitofish - Gambusia holbrooki)
                </h3>
                <div className="grid gap-3 sm:grid-cols-2">
                  <MetricCard
                    title="Random Forest"
                    metrics={predatorMetrics.randomForest}
                    variant="predator"
                    modelType="n_estimators=300"
                  />
                  <MetricCard
                    title="XGBoost"
                    metrics={predatorMetrics.xgboost}
                    variant="predator"
                    modelType="lr=0.05, depth=4"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Model Visualization Images */}
        <div className="mb-8 animate-fade-in-up animation-delay-200">
          <div className="rounded-2xl border border-border/50 bg-card/80 backdrop-blur-sm p-6 shadow-soft">
            <h2 className="font-display text-xl font-semibold text-foreground mb-6 flex items-center gap-2">
              <span>📉</span> Model Training Visualizations
            </h2>
            
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              <div className="rounded-xl overflow-hidden border border-border/50">
                <img 
                  src="/download.png" 
                  alt="Prey Time Series Prediction" 
                  className="w-full h-auto object-cover"
                />
                <div className="p-3 bg-background/50">
                  <p className="text-sm font-medium text-foreground">Prey Time Series</p>
                  <p className="text-xs text-muted-foreground">XGBoost prediction vs actual</p>
                </div>
              </div>
              
              <div className="rounded-xl overflow-hidden border border-border/50">
                <img 
                  src="/download (2).png" 
                  alt="Predator Time Series Prediction" 
                  className="w-full h-auto object-cover"
                />
                <div className="p-3 bg-background/50">
                  <p className="text-sm font-medium text-foreground">Predator Time Series</p>
                  <p className="text-xs text-muted-foreground">XGBoost prediction vs actual</p>
                </div>
              </div>
              
              <div className="rounded-xl overflow-hidden border border-border/50">
                <img 
                  src="/download (1).png" 
                  alt="MAE Comparison" 
                  className="w-full h-auto object-cover"
                />
                <div className="p-3 bg-background/50">
                  <p className="text-sm font-medium text-foreground">MAE Comparison</p>
                  <p className="text-xs text-muted-foreground">Error comparison across models</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Model Info */}
        <div className="animate-fade-in-up animation-delay-300">
          <div className="rounded-lg bg-primary/5 border border-primary/20 p-6">
            <h3 className="font-semibold text-foreground mb-2">🧠 About the Models</h3>
            <p className="text-sm text-muted-foreground leading-relaxed mb-4">
              These models were trained on the Wacissa River ecological dataset containing monthly densities of 
              Killifish (Heterandria formosa) and Mosquitofish (Gambusia holbrooki) over five years from three 
              Florida locations: Trout Pond (TP), Wacissa River Headwaters (WRHW), and Goose Pasture (WRGP).
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-lg bg-background/50 p-4">
                <h4 className="font-medium text-foreground mb-2">Features Used:</h4>
                <ul className="text-xs text-muted-foreground space-y-1">
                  <li>• Time sequence (DATESEQ)</li>
                  <li>• Vegetation cover (COVER1, VA1COVER)</li>
                  <li>• Current population densities</li>
                  <li>• Lagged population values (t-1, t-2)</li>
                </ul>
              </div>
              <div className="rounded-lg bg-background/50 p-4">
                <h4 className="font-medium text-foreground mb-2">Model Architectures:</h4>
                <ul className="text-xs text-muted-foreground space-y-1">
                  <li>• Random Forest: 300 estimators</li>
                  <li>• XGBoost: lr=0.05, max_depth=4</li>
                  <li>• ANN: 64→32→2 neurons (TensorFlow.js)</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-12 text-center animate-fade-in-up animation-delay-400">
          <p className="text-sm text-muted-foreground">
            Model trained with{" "}
            <span className="font-semibold text-foreground">TensorFlow</span>,{" "}
            <span className="font-semibold text-foreground">XGBoost</span>, and{" "}
            <span className="font-semibold text-foreground">scikit-learn</span>
          </p>
        </footer>
      </div>
    </div>
  );
};

export default Metrics;
