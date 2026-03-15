import React from "react";

// Provides a list of games with toggles so users can choose which lines appear on the chart.

const games = [
  "Escape from Tarkov",
  "Hunt: Showdown",
  "Gray Zone Warfare",
  "Arena Breakout: Infinite",
  "ARC Raiders",
  "Marathon",
];

const gameColors: Record<string, string> = {
  "Escape from Tarkov": "#f59e0b",
  "Hunt: Showdown": "#10b981",
  "Gray Zone Warfare": "#ef4444",
  "Arena Breakout: Infinite": "#8b5cf6",
  "ARC Raiders": "#3b82f6",
  Marathon: "#ec4899",
};

interface GameSelectorProps {
  selectedGames: string[];
  onToggleGame: (gameName: string) => void;
  onSelectAll: () => void;
  onClearAll: () => void;
}

const GameSelector: React.FC<GameSelectorProps> = ({
  selectedGames,
  onToggleGame,
  onSelectAll,
  onClearAll,
}) => {
  return (
    <aside className="flex h-full flex-col rounded-xl bg-zinc-800 p-4 shadow-lg ring-1 ring-zinc-700">
      <h2 className="mb-2 text-sm font-semibold tracking-tight text-slate-50">
        Games
      </h2>
      <p className="mb-4 text-xs text-slate-400">
        Toggle which extraction shooters are visible in the drop-off chart.
      </p>

      <div className="mb-3 flex gap-2 text-[11px]">
        <button
          type="button"
          className="flex-1 rounded-full border border-zinc-600 bg-zinc-900/70 px-2 py-1 text-zinc-200 hover:border-zinc-400"
          onClick={onSelectAll}
        >
          Select all
        </button>
        <button
          type="button"
          className="flex-1 rounded-full border border-zinc-700 bg-zinc-900/70 px-2 py-1 text-zinc-300 hover:border-zinc-400"
          onClick={onClearAll}
        >
          Clear all
        </button>
      </div>

      <ul className="flex flex-1 flex-col gap-2 overflow-y-auto text-sm">
        {games.map((game) => {
          const checked = selectedGames.includes(game);
          const color = gameColors[game];

          return (
            <li
              key={game}
              className={`flex items-center justify-between rounded-lg px-3 py-2 text-slate-200 ring-1 ring-transparent transition hover:bg-zinc-900/80 hover:ring-zinc-600 ${
                checked ? "bg-zinc-900/80" : "bg-zinc-900/40"
              }`}
              style={
                checked
                  ? { borderLeft: `3px solid ${color}` }
                  : { borderLeft: "3px solid transparent" }
              }
            >
              <label className="flex flex-1 items-center gap-2 text-xs font-medium">
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: color }}
                />
                <span className="truncate">{game}</span>
              </label>
              <input
                type="checkbox"
                className="h-4 w-4 cursor-pointer accent-slate-100"
                checked={checked}
                onChange={() => onToggleGame(game)}
              />
            </li>
          );
        })}
      </ul>

      <p className="mt-3 text-[10px] uppercase tracking-[0.18em] text-slate-500">
        Click checkboxes to show or hide lines
      </p>
      {selectedGames.length === 1 && (
        <p className="mt-1 text-[10px] text-amber-300/80">
          Select more games to compare.
        </p>
      )}
    </aside>
  );
};

export default GameSelector;

