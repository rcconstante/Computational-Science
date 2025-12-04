import { EcosystemBackground } from "@/components/EcosystemBackground";
import { ANNPredictions } from "@/components/ANNPredictions";
import { Header } from "@/components/Header";
import { Brain, Zap, Target, TrendingUp } from "lucide-react";

const Index = () => {
  return (
    <div className="relative min-h-screen overflow-hidden bg-background">
      <EcosystemBackground preyCount={30} predatorCount={15} />

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <Header />

        {/* Hero Section */}
        <div className="mb-8 animate-fade-in-up">
          <div className="rounded-2xl border border-border/50 bg-gradient-to-br from-primary/10 via-card/80 to-accent/10 backdrop-blur-sm p-8 shadow-soft">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 rounded-xl bg-primary/20">
                <Brain className="h-8 w-8 text-primary" />
              </div>
              <div>
                <h1 className="font-display text-3xl font-bold text-foreground sm:text-4xl">
                  Real-time ANN Predictions
                </h1>
                <p className="text-muted-foreground">
                  Neural network predictions for aquatic ecosystem dynamics
                </p>
              </div>
            </div>
            <p className="text-muted-foreground max-w-3xl">
              Explore real-time predictions from our trained Artificial Neural Network model. 
              The model predicts Killifish (prey) and Mosquitofish (predator) population densities 
              based on ecological features from the Wacissa River, Florida.
            </p>
          </div>
        </div>

        {/* ANN Predictions Component */}
        <div className="mb-8 animate-fade-in-up animation-delay-200">
          <ANNPredictions />
        </div>

        {/* Model Metrics Section */}
        <div className="mb-8 animate-fade-in-up animation-delay-300">
          <h2 className="font-display text-2xl font-semibold text-foreground mb-6 flex items-center gap-2">
            <Target className="h-6 w-6 text-primary" />
            Model Performance Metrics
          </h2>
          
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {/* Model Architecture */}
            <div className="rounded-xl border border-border/50 bg-card/80 backdrop-blur-sm p-5 shadow-soft">
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2 rounded-lg bg-blue-500/10">
                  <Brain className="h-5 w-5 text-blue-500" />
                </div>
                <h3 className="font-semibold text-foreground">Architecture</h3>
              </div>
              <p className="text-2xl font-bold text-foreground mb-1">64 → 32 → 2</p>
              <p className="text-xs text-muted-foreground">
                3-layer neural network with ReLU activation
              </p>
            </div>

            {/* Input Features */}
            <div className="rounded-xl border border-border/50 bg-card/80 backdrop-blur-sm p-5 shadow-soft">
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2 rounded-lg bg-green-500/10">
                  <Zap className="h-5 w-5 text-green-500" />
                </div>
                <h3 className="font-semibold text-foreground">Input Features</h3>
              </div>
              <p className="text-2xl font-bold text-foreground mb-1">11</p>
              <p className="text-xs text-muted-foreground">
                Including time, cover, density, variance, and lag variables
              </p>
            </div>

            {/* Output Predictions */}
            <div className="rounded-xl border border-border/50 bg-card/80 backdrop-blur-sm p-5 shadow-soft">
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2 rounded-lg bg-purple-500/10">
                  <Target className="h-5 w-5 text-purple-500" />
                </div>
                <h3 className="font-semibold text-foreground">Outputs</h3>
              </div>
              <p className="text-2xl font-bold text-foreground mb-1">2</p>
              <p className="text-xs text-muted-foreground">
                🐟 Killifish & 🐠 Mosquitofish log densities
              </p>
            </div>

            {/* Training */}
            <div className="rounded-xl border border-border/50 bg-card/80 backdrop-blur-sm p-5 shadow-soft">
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2 rounded-lg bg-orange-500/10">
                  <TrendingUp className="h-5 w-5 text-orange-500" />
                </div>
                <h3 className="font-semibold text-foreground">Training</h3>
              </div>
              <p className="text-2xl font-bold text-foreground mb-1">30 epochs</p>
              <p className="text-xs text-muted-foreground">
                Adam optimizer with MSE loss
              </p>
            </div>
          </div>
        </div>

        {/* Feature Description */}
        <div className="mb-8 animate-fade-in-up animation-delay-400">
          <div className="rounded-2xl border border-border/50 bg-card/80 backdrop-blur-sm p-6 shadow-soft">
            <h2 className="font-display text-xl font-semibold text-foreground mb-4">
              📊 Model Input Features
            </h2>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {[
                { name: "DATESEQ", desc: "Time sequence index" },
                { name: "COVER1", desc: "Vegetation cover (%)" },
                { name: "VA1COVER", desc: "Variance in cover" },
                { name: "ME2LOGHETADS", desc: "Current prey density (log)" },
                { name: "VA2LOGHETADS", desc: "Variance in prey density" },
                { name: "ME4LOGGAMBO", desc: "Current predator density (log)" },
                { name: "VA4LOGGAMBO", desc: "Variance in predator density" },
                { name: "prey_lag1", desc: "Prey density at t-1" },
                { name: "pred_lag1", desc: "Predator density at t-1" },
                { name: "prey_lag2", desc: "Prey density at t-2" },
                { name: "pred_lag2", desc: "Predator density at t-2" },
              ].map((feature, index) => (
                <div
                  key={feature.name}
                  className="flex items-center gap-3 p-3 rounded-lg bg-muted/30"
                >
                  <span className="text-xs font-mono font-semibold text-primary bg-primary/10 px-2 py-1 rounded">
                    {index + 1}
                  </span>
                  <div>
                    <p className="font-mono text-sm font-medium text-foreground">
                      {feature.name}
                    </p>
                    <p className="text-xs text-muted-foreground">{feature.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* How It Works */}
        <div className="animate-fade-in-up animation-delay-500">
          <div className="rounded-2xl border border-primary/30 bg-primary/5 backdrop-blur-sm p-6 shadow-soft">
            <h2 className="font-display text-xl font-semibold text-foreground mb-4">
              🧠 How It Works
            </h2>
            <div className="grid gap-4 md:grid-cols-3">
              <div className="text-center">
                <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-primary/20 flex items-center justify-center">
                  <span className="text-xl font-bold text-primary">1</span>
                </div>
                <h3 className="font-semibold text-foreground mb-1">Input Parameters</h3>
                <p className="text-sm text-muted-foreground">
                  Adjust ecological variables using the sliders
                </p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-primary/20 flex items-center justify-center">
                  <span className="text-xl font-bold text-primary">2</span>
                </div>
                <h3 className="font-semibold text-foreground mb-1">Neural Network</h3>
                <p className="text-sm text-muted-foreground">
                  TensorFlow.js model processes inputs in real-time
                </p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-primary/20 flex items-center justify-center">
                  <span className="text-xl font-bold text-primary">3</span>
                </div>
                <h3 className="font-semibold text-foreground mb-1">Predictions</h3>
                <p className="text-sm text-muted-foreground">
                  View predicted population trajectories
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-12 text-center animate-fade-in-up animation-delay-600">
          <p className="text-sm text-muted-foreground">
            Built with{" "}
            <span className="font-semibold text-foreground">TensorFlow.js</span>{" "}
            • Data from Wacissa River, Florida
          </p>
        </footer>
      </div>
    </div>
  );
};

export default Index;
