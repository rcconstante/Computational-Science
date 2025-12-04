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
import { PopulationData } from "@/lib/lotkaVolterra";

interface PopulationChartProps {
  data: PopulationData[];
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="rounded-lg border border-border bg-card p-3 shadow-soft">
        <p className="mb-2 text-sm font-medium text-foreground">Time: {label}</p>
        <div className="space-y-1">
          <p className="flex items-center gap-2 text-sm">
            <span className="inline-block h-2 w-2 rounded-full bg-prey" />
            <span className="text-muted-foreground">🐟 Killifish:</span>
            <span className="font-semibold text-foreground">
              {payload[0]?.value?.toFixed(1)}
            </span>
          </p>
          <p className="flex items-center gap-2 text-sm">
            <span className="inline-block h-2 w-2 rounded-full bg-predator" />
            <span className="text-muted-foreground">🐠 Mosquitofish:</span>
            <span className="font-semibold text-foreground">
              {payload[1]?.value?.toFixed(1)}
            </span>
          </p>
        </div>
      </div>
    );
  }
  return null;
};

export function PopulationChart({ data }: PopulationChartProps) {
  return (
    <div className="h-[400px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart
          data={data}
          margin={{ top: 20, right: 30, left: 20, bottom: 20 }}
        >
          <CartesianGrid
            strokeDasharray="3 3"
            stroke="hsl(var(--border))"
            opacity={0.5}
          />
          <XAxis
            dataKey="time"
            stroke="hsl(var(--muted-foreground))"
            fontSize={12}
            tickLine={false}
            axisLine={false}
            label={{
              value: "Time",
              position: "bottom",
              offset: 0,
              fill: "hsl(var(--muted-foreground))",
              fontSize: 12,
            }}
          />
          <YAxis
            stroke="hsl(var(--muted-foreground))"
            fontSize={12}
            tickLine={false}
            axisLine={false}
            label={{
              value: "Population",
              angle: -90,
              position: "insideLeft",
              fill: "hsl(var(--muted-foreground))",
              fontSize: 12,
            }}
          />
          <Tooltip content={<CustomTooltip />} />
          <Legend
            wrapperStyle={{
              paddingTop: "20px",
            }}
            formatter={(value) => (
              <span className="text-sm text-foreground capitalize">{value}</span>
            )}
          />
          <Line
            type="monotone"
            dataKey="prey"
            stroke="hsl(var(--prey))"
            strokeWidth={3}
            dot={false}
            activeDot={{
              r: 6,
              fill: "hsl(var(--prey))",
              stroke: "hsl(var(--background))",
              strokeWidth: 2,
            }}
            animationDuration={800}
            animationEasing="ease-out"
          />
          <Line
            type="monotone"
            dataKey="predator"
            stroke="hsl(var(--predator))"
            strokeWidth={3}
            dot={false}
            activeDot={{
              r: 6,
              fill: "hsl(var(--predator))",
              stroke: "hsl(var(--background))",
              strokeWidth: 2,
            }}
            animationDuration={800}
            animationEasing="ease-out"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
