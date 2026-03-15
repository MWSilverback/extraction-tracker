import React from "react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ReferenceLine,
} from "recharts";
import { gameStats, GameStatsPoint } from "../data/games";

// Renders the main time-series chart area where player count drop-off trends will be visualized.

const gameColors: Record<string, string> = {
  "Escape from Tarkov": "#f59e0b",
  "Hunt: Showdown": "#10b981",
  "Gray Zone Warfare": "#ef4444",
  "Arena Breakout: Infinite": "#8b5cf6",
  "ARC Raiders": "#3b82f6",
  Marathon: "#ec4899",
};

interface DropOffChartProps {
  selectedGames: string[];
}

// "Grouping by game" means taking the flat list of all data points and splitting it
// into one array per game title (e.g., all Tarkov points together, all Hunt points together).
// Recharts can then render a separate <Line> for each group, each with its own color and label.
const groupByGame = (points: GameStatsPoint[]): Record<string, GameStatsPoint[]> =>
  points.reduce(
    (acc, point) => {
      if (!acc[point.game]) {
        acc[point.game] = [];
      }
      acc[point.game].push(point);
      return acc;
    },
    {} as Record<string, GameStatsPoint[]>
  );

const DropOffChart: React.FC<DropOffChartProps> = ({ selectedGames }) => {
  // We filter at the chart level so the parent only needs to manage "which games are selected"
  // and this component handles the visualization-specific concern of which lines to render.
  const visiblePoints = gameStats.filter((point) =>
    selectedGames.includes(point.game)
  );
  const byGame = groupByGame(visiblePoints);

  const formatYAxis = (value: number) => {
    if (value >= 1_000_000) {
      return `${Math.round(value / 100_000) / 10}M`;
    }
    if (value >= 1_000) {
      return `${Math.round(value / 100) / 10}K`;
    }
    return value.toString();
  };
  return (
    <div className="flex flex-col gap-3">
      <header className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold tracking-tight text-slate-50">
            Peak Players Since Launch
          </h2>
          <p className="text-xs text-slate-400">
            Days since launch vs. peak concurrent players, one line per game.
          </p>
        </div>
      </header>

      <div className="h-[280px] w-full rounded-lg border border-zinc-700 bg-zinc-900/80 md:h-[400px]">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart margin={{ top: 16, right: 24, left: 8, bottom: 12 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.2)" />
            <XAxis
              dataKey="daysSinceLaunch"
              type="number"
              tick={{ fill: "#9ca3af", fontSize: 11 }}
              axisLine={{ stroke: "#4b5563" }}
              tickLine={{ stroke: "#4b5563" }}
            />
            <YAxis
              tick={{ fill: "#9ca3af", fontSize: 11 }}
              tickFormatter={formatYAxis}
              axisLine={{ stroke: "#4b5563" }}
              tickLine={{ stroke: "#4b5563" }}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "#020617",
                borderColor: "#4c1d95",
                borderRadius: 8,
                padding: 10,
              }}
              labelStyle={{ color: "#e5e7eb", fontSize: 11 }}
              itemStyle={{ fontSize: 11 }}
              formatter={(value: number, name: string) => [
                value.toLocaleString(),
                `${name} peak players`,
              ]}
              labelFormatter={(label: unknown) =>
                `Day ${String(label)} since launch`
              }
            />
            <Legend
              wrapperStyle={{ paddingTop: 8 }}
              formatter={(value: string) => (
                <span style={{ color: "#e5e7eb", fontSize: 11 }}>{value}</span>
              )}
            />

            <ReferenceLine
              x={30}
              stroke="#4b5563"
              strokeDasharray="3 3"
              label={{
                value: "30 days",
                position: "top",
                fill: "#9ca3af",
                fontSize: 10,
              }}
            />
            <ReferenceLine
              x={90}
              stroke="#4b5563"
              strokeDasharray="3 3"
              label={{
                value: "90 days",
                position: "top",
                fill: "#9ca3af",
                fontSize: 10,
              }}
            />

            {Object.entries(byGame).map(([game, data]) => (
              <Line
                key={game}
                data={data}
                type="monotone"
                dataKey="peakPlayers"
                name={game}
                stroke={gameColors[game] ?? "#22d3ee"}
                strokeWidth={2}
                dot={{ r: 3 }}
                activeDot={{ r: 5 }}
              />
            ))}
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default DropOffChart;

