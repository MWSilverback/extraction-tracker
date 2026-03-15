import React, { useState } from "react";
import DropOffChart from "./components/DropOffChart";
import GameSelector from "./components/GameSelector";
import AIInsights from "./components/AIInsights";

// Composes the main Extraction Tracker layout with header, sidebar filters, chart area, and AI insights panel.

const ALL_GAMES = [
  "Escape from Tarkov",
  "Hunt: Showdown",
  "Gray Zone Warfare",
  "Arena Breakout: Infinite",
  "ARC Raiders",
  "Marathon",
];

const App: React.FC = () => {
  // useState returns a pair: [currentStateValue, functionToUpdateThatState].
  // Calling the setter (setSelectedGames) tells React to schedule a re-render with the new state value.
  const [selectedGames, setSelectedGames] = useState<string[]>(ALL_GAMES);

  return (
    <div className="flex min-h-screen flex-col bg-zinc-900 text-zinc-100">
      {/* Top navigation/header */}
      <header className="border-b border-zinc-800 bg-zinc-900/90 px-6 py-4">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4">
          <div>
            <h1 className="text-xl font-semibold tracking-tight text-zinc-50">
              Extraction Tracker
            </h1>
            <p className="text-xs text-zinc-400">
              Steam player trends for extraction shooters.
            </p>
          </div>
          <div className="flex items-center gap-3 text-[10px] uppercase tracking-[0.18em] text-zinc-500">
            <span className="rounded-full bg-emerald-500/15 px-2 py-1 text-emerald-300 ring-1 ring-emerald-500/40">
              Live data
            </span>
          </div>
        </div>
      </header>

      {/* Main content area */}
      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-4 px-4 py-4 sm:px-6 md:flex-row">
        {/* Sidebar game selector */}
        <aside className="w-full md:w-60 md:flex-shrink-0 md:pr-2 space-y-3">
          <GameSelector
            selectedGames={selectedGames}
            onToggleGame={(gameName) => {
              setSelectedGames((prev) =>
                prev.includes(gameName)
                  ? prev.filter((g) => g !== gameName)
                  : [...prev, gameName]
              );
            }}
            onSelectAll={() => setSelectedGames(ALL_GAMES)}
            onClearAll={() => setSelectedGames([])}
          />
          <section className="hidden rounded-xl bg-zinc-800 p-3 text-xs text-zinc-300 ring-1 ring-zinc-700 md:block">
            <h2 className="mb-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-zinc-400">
              About the data
            </h2>
            <p className="text-[11px] leading-relaxed text-zinc-300">
              Player counts are approximated from public SteamCharts and SteamDB data.
              Values are normalized to days since launch so you can fairly compare how
              each game&apos;s population rises and falls over the same time window.
            </p>
          </section>
        </aside>

        {/* Central chart + AI insights column */}
        <div className="flex min-h-[70vh] flex-1 flex-col gap-4">
          <section className="rounded-xl bg-zinc-800 p-4 ring-1 ring-zinc-700">
            <DropOffChart selectedGames={selectedGames} />
          </section>
          <section className="rounded-xl bg-zinc-800 p-4 ring-1 ring-zinc-700">
            <AIInsights selectedGames={selectedGames} />
          </section>
        </div>
      </main>
    </div>
  );
};

export default App;

