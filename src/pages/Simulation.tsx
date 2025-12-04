import { useState, useMemo, useEffect } from "react";
import { PopulationChart } from "@/components/PopulationChart";
import { ParameterSlider } from "@/components/ParameterSlider";
import { PopulationCard } from "@/components/PopulationCard";
import { EcosystemBackground } from "@/components/EcosystemBackground";
import { SimulationStatus } from "@/components/SimulationStatus";
import { Header } from "@/components/Header";
import {
  LotkaVolterraParams,
  defaultParams,
  simulateLotkaVolterra,
  parameterDescriptions,
} from "@/lib/lotkaVolterra";
import { Button } from "@/components/ui/button";
import { RotateCcw, Info } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

const Simulation = () => {
  const [params, setParams] = useState<LotkaVolterraParams>(defaultParams);
  const [previousPeaks, setPreviousPeaks] = useState({ prey: 40, predator: 9 });

  // Simulate population dynamics
  const simulationData = useMemo(() => {
    return simulateLotkaVolterra(params, 50, 0.1);
  }, [params]);

  // Get current (latest) populations
  const latestData = simulationData[simulationData.length - 1] || {
    prey: 40,
    predator: 9,
    time: 0,
  };

  // Get peak populations for display
  const peakPrey = Math.max(...simulationData.map((d) => d.prey));
  const peakPredator = Math.max(...simulationData.map((d) => d.predator));

  // Update previous peaks for animation
  useEffect(() => {
    const timeout = setTimeout(() => {
      setPreviousPeaks({ prey: peakPrey, predator: peakPredator });
    }, 100);
    return () => clearTimeout(timeout);
  }, [peakPrey, peakPredator]);

  const handleParamChange = (key: keyof LotkaVolterraParams, value: number) => {
    setParams((prev) => ({ ...prev, [key]: value }));
  };

  const resetParams = () => {
    setParams(defaultParams);
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-background">
      <EcosystemBackground preyCount={peakPrey} predatorCount={peakPredator} />

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <Header />

        {/* Page Title */}
        <div className="mb-8 animate-fade-in-up">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="font-display text-3xl font-bold text-foreground sm:text-4xl">
                🌊 Population Dynamics
              </h1>
              <p className="mt-2 text-muted-foreground">
                Interactive Lotka–Volterra simulation of Killifish–Mosquitofish dynamics
              </p>
            </div>
            <div className="flex items-center gap-3">
              <SimulationStatus
                isRunning={true}
                currentTime={latestData.time}
                maxTime={50}
              />
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button variant="ghost" size="icon" className="h-9 w-9">
                    <Info className="h-4 w-4" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent side="bottom" className="max-w-xs">
                  <p className="text-sm">
                    This model simulates the predator-prey dynamics between Mosquitofish (Gambusia holbrooki) 
                    and Killifish (Heterandria formosa) based on real ecological data from Florida waterways.
                  </p>
                </TooltipContent>
              </Tooltip>
            </div>
          </div>
        </div>

        {/* Population Cards */}
        <div className="mb-8 grid gap-4 sm:grid-cols-2 animate-fade-in-up animation-delay-100">
          <PopulationCard
            title="Killifish Population"
            subtitle="Heterandria formosa"
            icon="🐟"
            population={peakPrey}
            previousPopulation={previousPeaks.prey}
            variant="prey"
          />
          <PopulationCard
            title="Mosquitofish Population"
            subtitle="Gambusia holbrooki"
            icon="🐠"
            population={peakPredator}
            previousPopulation={previousPeaks.predator}
            variant="predator"
          />
        </div>

        {/* Main Content Grid */}
        <div className="grid gap-8 lg:grid-cols-3">
          {/* Chart Section */}
          <div className="lg:col-span-2 animate-fade-in-up animation-delay-200">
            <div className="rounded-2xl border border-border/50 bg-card/80 backdrop-blur-sm p-6 shadow-soft">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="font-display text-xl font-semibold text-foreground">
                  Population Over Time
                </h2>
                <div className="flex items-center gap-4 text-sm">
                  <div className="flex items-center gap-2">
                    <span className="h-3 w-3 rounded-full bg-prey" />
                    <span className="text-muted-foreground">🐟 Killifish</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="h-3 w-3 rounded-full bg-predator" />
                    <span className="text-muted-foreground">🐠 Mosquitofish</span>
                  </div>
                </div>
              </div>
              <PopulationChart data={simulationData} />
            </div>
          </div>

          {/* Controls Section */}
          <div className="animate-fade-in-up animation-delay-300">
            <div className="rounded-2xl border border-border/50 bg-card/80 backdrop-blur-sm p-6 shadow-soft">
              <div className="mb-6 flex items-center justify-between">
                <h2 className="font-display text-xl font-semibold text-foreground">
                  Parameters
                </h2>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={resetParams}
                  className="text-muted-foreground hover:text-foreground"
                >
                  <RotateCcw className="mr-1 h-4 w-4" />
                  Reset
                </Button>
              </div>

              <div className="space-y-4">
                {(
                  Object.keys(parameterDescriptions) as Array<
                    keyof typeof parameterDescriptions
                  >
                ).map((key, index) => {
                  const desc = parameterDescriptions[key];
                  return (
                    <div
                      key={key}
                      className="animate-fade-in-up"
                      style={{ animationDelay: `${300 + index * 100}ms` }}
                    >
                      <ParameterSlider
                        label={desc.name}
                        description={desc.description}
                        icon={desc.icon}
                        value={params[key]}
                        min={desc.min}
                        max={desc.max}
                        step={desc.step}
                        onChange={(value) => handleParamChange(key, value)}
                      />
                    </div>
                  );
                })}
              </div>

              {/* Educational Note */}
              <div className="mt-6 rounded-lg bg-primary/5 border border-primary/20 p-4">
                <p className="text-xs text-muted-foreground leading-relaxed">
                  <span className="font-semibold text-foreground">🔬 Ecological Insight:</span>{" "}
                  Increase Killifish growth (α) to see population oscillations accelerate.
                  Lower Mosquitofish death (γ) to observe predator dominance in the ecosystem!
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Lotka-Volterra Model Info */}
        <div className="mt-8 animate-fade-in-up animation-delay-400">
          <div className="rounded-2xl border border-border/50 bg-card/80 backdrop-blur-sm p-6 shadow-soft">
            <h2 className="font-display text-xl font-semibold text-foreground mb-4">
              📐 The Lotka-Volterra Model
            </h2>
            <div className="grid gap-6 md:grid-cols-2">
              <div>
                <h3 className="font-semibold text-foreground mb-2">Prey Equation (Killifish)</h3>
                <div className="rounded-lg bg-prey/10 border border-prey/20 p-4 font-mono text-sm">
                  dN/dt = αN - βNP
                </div>
                <p className="mt-2 text-sm text-muted-foreground">
                  Where N = prey population, P = predator population, α = prey growth rate, β = predation rate
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-2">Predator Equation (Mosquitofish)</h3>
                <div className="rounded-lg bg-predator/10 border border-predator/20 p-4 font-mono text-sm">
                  dP/dt = δNP - γP
                </div>
                <p className="mt-2 text-sm text-muted-foreground">
                  Where δ = predator reproduction rate, γ = predator death rate
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-12 text-center animate-fade-in-up animation-delay-400">
          <p className="text-sm text-muted-foreground">
            Built with the{" "}
            <span className="font-semibold text-foreground">
              Lotka–Volterra
            </span>{" "}
            model • Data from Wacissa River, Florida
          </p>
        </footer>
      </div>
    </div>
  );
};

export default Simulation;
