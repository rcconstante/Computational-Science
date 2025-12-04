import { cn } from "@/lib/utils";

interface EcosystemBackgroundProps {
  preyCount: number;
  predatorCount: number;
}

export function EcosystemBackground({
  preyCount,
  predatorCount,
}: EcosystemBackgroundProps) {
  // Calculate opacity based on populations (normalized)
  const preyOpacity = Math.min(0.6, preyCount / 100);
  const predatorOpacity = Math.min(0.6, predatorCount / 30);

  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden">
      {/* Gradient background layers */}
      <div
        className="absolute inset-0 transition-opacity duration-1000"
        style={{
          background: `radial-gradient(ellipse at 20% 80%, hsl(var(--prey) / ${preyOpacity * 0.15}) 0%, transparent 50%)`,
        }}
      />
      <div
        className="absolute inset-0 transition-opacity duration-1000"
        style={{
          background: `radial-gradient(ellipse at 80% 20%, hsl(var(--predator) / ${predatorOpacity * 0.15}) 0%, transparent 50%)`,
        }}
      />

      {/* Floating aquatic icons */}
      <div className="absolute left-[10%] top-[20%] float opacity-20">
        <span className="text-4xl">🌊</span>
      </div>
      <div className="absolute right-[15%] top-[30%] float-delayed opacity-20">
        <span className="text-3xl">🪸</span>
      </div>
      <div className="absolute left-[5%] bottom-[30%] float opacity-15">
        <span className="text-5xl">🌿</span>
      </div>
      <div className="absolute right-[8%] bottom-[20%] float-delayed opacity-15">
        <span className="text-4xl">💧</span>
      </div>

      {/* Dynamic prey indicators - Killifish */}
      {preyCount > 30 && (
        <>
          <div
            className={cn(
              "absolute left-[25%] bottom-[15%] transition-all duration-500",
              preyCount > 50 ? "opacity-40" : "opacity-20"
            )}
          >
            <span className="text-2xl animate-bounce-slow">🐟</span>
          </div>
          <div
            className={cn(
              "absolute left-[35%] bottom-[25%] transition-all duration-500",
              preyCount > 60 ? "opacity-40" : "opacity-20"
            )}
          >
            <span className="text-xl animate-bounce-slow" style={{ animationDelay: "0.5s" }}>
              🐟
            </span>
          </div>
        </>
      )}

      {/* Dynamic predator indicators - Mosquitofish */}
      {predatorCount > 10 && (
        <>
          <div
            className={cn(
              "absolute right-[25%] top-[15%] transition-all duration-500",
              predatorCount > 15 ? "opacity-40" : "opacity-20"
            )}
          >
            <span className="text-2xl">🐠</span>
          </div>
          <div
            className={cn(
              "absolute right-[35%] top-[25%] transition-all duration-500",
              predatorCount > 20 ? "opacity-40" : "opacity-15"
            )}
          >
            <span className="text-xl">🐠</span>
          </div>
        </>
      )}

      {/* Wave pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `
            linear-gradient(hsl(var(--foreground)) 1px, transparent 1px),
            linear-gradient(90deg, hsl(var(--foreground)) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
        }}
      />
    </div>
  );
}
