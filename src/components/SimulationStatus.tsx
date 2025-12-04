import { cn } from "@/lib/utils";
import { Activity, Pause, Play } from "lucide-react";

interface SimulationStatusProps {
  isRunning: boolean;
  currentTime: number;
  maxTime: number;
}

export function SimulationStatus({
  isRunning,
  currentTime,
  maxTime,
}: SimulationStatusProps) {
  return (
    <div className="flex items-center gap-3 rounded-full bg-card border border-border/50 px-4 py-2">
      <div
        className={cn(
          "flex items-center gap-2 text-sm font-medium",
          isRunning ? "text-primary" : "text-muted-foreground"
        )}
      >
        <div className="relative">
          <Activity className="h-4 w-4" />
          {isRunning && (
            <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-primary animate-pulse" />
          )}
        </div>
        <span>Simulation</span>
      </div>

      <div className="h-4 w-px bg-border" />

      <div className="flex items-center gap-2">
        <div className="h-1.5 w-24 overflow-hidden rounded-full bg-muted">
          <div
            className="h-full rounded-full bg-primary transition-all duration-300"
            style={{ width: `${(currentTime / maxTime) * 100}%` }}
          />
        </div>
        <span className="text-xs text-muted-foreground tabular-nums">
          t={currentTime.toFixed(0)}
        </span>
      </div>
    </div>
  );
}
