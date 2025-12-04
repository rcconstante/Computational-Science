import { cn } from "@/lib/utils";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";
import { useEffect, useState } from "react";

interface PopulationCardProps {
  title: string;
  subtitle?: string;
  icon: string;
  population: number;
  previousPopulation: number;
  variant: "prey" | "predator";
  className?: string;
}

export function PopulationCard({
  title,
  subtitle,
  icon,
  population,
  previousPopulation,
  variant,
  className,
}: PopulationCardProps) {
  const [animate, setAnimate] = useState(false);

  const change = population - previousPopulation;
  const percentChange =
    previousPopulation > 0 ? (change / previousPopulation) * 100 : 0;

  useEffect(() => {
    setAnimate(true);
    const timeout = setTimeout(() => setAnimate(false), 500);
    return () => clearTimeout(timeout);
  }, [population]);

  const getTrendIcon = () => {
    if (Math.abs(percentChange) < 1) return <Minus className="h-4 w-4" />;
    return percentChange > 0 ? (
      <TrendingUp className="h-4 w-4" />
    ) : (
      <TrendingDown className="h-4 w-4" />
    );
  };

  const getTrendColor = () => {
    if (Math.abs(percentChange) < 1) return "text-muted-foreground";
    return percentChange > 0 ? "text-primary" : "text-destructive";
  };

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-xl border border-border/50 bg-card p-5 transition-all duration-300",
        animate && "scale-[1.02]",
        className
      )}
    >
      {/* Gradient accent */}
      <div
        className={cn(
          "absolute inset-x-0 top-0 h-1",
          variant === "prey" ? "gradient-amber" : "bg-predator"
        )}
      />

      {/* Pulse ring on change */}
      {animate && (
        <div
          className={cn(
            "absolute inset-0 rounded-xl animate-pulse-ring",
            variant === "prey"
              ? "border-2 border-prey/50"
              : "border-2 border-predator/50"
          )}
        />
      )}

      <div className="flex items-start justify-between">
        <div>
          <div className="mb-1 flex items-center gap-2">
            <span className="text-2xl">{icon}</span>
            <div className="flex flex-col">
              <span className="text-sm font-medium text-muted-foreground">
                {title}
              </span>
              {subtitle && (
                <span className="text-xs italic text-muted-foreground/70">
                  {subtitle}
                </span>
              )}
            </div>
          </div>
          <div
            className={cn(
              "text-3xl font-display font-bold transition-all duration-300",
              animate && "scale-110",
              variant === "prey" ? "text-prey" : "text-predator"
            )}
          >
            {Math.round(population)}
          </div>
        </div>

        <div
          className={cn(
            "flex items-center gap-1 rounded-full px-2 py-1 text-xs font-medium",
            percentChange > 0
              ? "bg-primary/10 text-primary"
              : percentChange < 0
              ? "bg-destructive/10 text-destructive"
              : "bg-muted text-muted-foreground"
          )}
        >
          {getTrendIcon()}
          <span>{Math.abs(percentChange).toFixed(1)}%</span>
        </div>
      </div>

      {/* Mini sparkline visual - water wave effect */}
      <div className="mt-3 flex items-end gap-0.5 h-8">
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className={cn(
              "flex-1 rounded-t transition-all duration-300",
              variant === "prey" ? "bg-prey/30" : "bg-predator/30"
            )}
            style={{
              height: `${20 + Math.sin(i * 0.8 + population * 0.1) * 60}%`,
            }}
          />
        ))}
      </div>
    </div>
  );
}
