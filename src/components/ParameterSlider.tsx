import { Slider } from "@/components/ui/slider";
import { cn } from "@/lib/utils";
import { useState } from "react";

interface ParameterSliderProps {
  label: string;
  description: string;
  icon: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (value: number) => void;
  className?: string;
}

export function ParameterSlider({
  label,
  description,
  icon,
  value,
  min,
  max,
  step,
  onChange,
  className,
}: ParameterSliderProps) {
  const [isActive, setIsActive] = useState(false);

  return (
    <div
      className={cn(
        "group rounded-xl bg-card p-4 transition-all duration-300",
        "border border-border/50 hover:border-primary/30",
        isActive && "shadow-glow-primary border-primary/50",
        className
      )}
    >
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span
            className={cn(
              "text-xl transition-transform duration-300",
              isActive && "scale-125"
            )}
          >
            {icon}
          </span>
          <span className="text-sm font-medium text-foreground">{label}</span>
        </div>
        <div
          className={cn(
            "min-w-[3rem] rounded-md bg-primary/10 px-2 py-1 text-center text-sm font-semibold text-primary transition-all duration-300",
            isActive && "bg-primary text-primary-foreground scale-105"
          )}
        >
          {value.toFixed(2)}
        </div>
      </div>

      <p className="mb-3 text-xs text-muted-foreground">{description}</p>

      <Slider
        value={[value]}
        min={min}
        max={max}
        step={step}
        onValueChange={(vals) => onChange(vals[0])}
        onPointerDown={() => setIsActive(true)}
        onPointerUp={() => setIsActive(false)}
        onPointerLeave={() => setIsActive(false)}
        className="cursor-pointer"
      />

      <div className="mt-1 flex justify-between text-xs text-muted-foreground">
        <span>{min}</span>
        <span>{max}</span>
      </div>
    </div>
  );
}
