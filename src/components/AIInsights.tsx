import React, { useState, useRef, useEffect } from "react";
import { gameStats } from "../data/games";

// Hosts the Claude-powered insights panel where users can chat about trends and anomalies in the data.

type ChatRole = "user" | "assistant";

interface ChatMessage {
  role: ChatRole;
  content: string;
}

interface AIInsightsProps {
  selectedGames: string[];
}

const suggestionPrompts = [
  "Which game had the steepest drop-off after launch?",
  "How does Marathon's launch compare to ARC Raiders?",
  "Which game has the best long-term retention?",
];

const AIInsights: React.FC<AIInsightsProps> = ({ selectedGames }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const lastMessageRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (lastMessageRef.current) {
      lastMessageRef.current.scrollIntoView({ behavior: "smooth", block: "end" });
    }
  }, [messages, isLoading]);

  const visibleData = gameStats.filter((point) =>
    selectedGames.includes(point.game)
  );

  const handleSend = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || isLoading) return;

    const userMessage: ChatMessage = { role: "user", content: trimmed };
    const nextMessages = [...messages, userMessage];
    setMessages(nextMessages);
    setInput("");
    setIsLoading(true);

    try {
      const systemPrompt = `
You are an expert analyst of Steam player count data for extraction shooter games.
You have access to the following dataset (already filtered to the games the user is currently viewing):
${JSON.stringify(visibleData)}

Answer questions about player trends, drop-off rates, retention, and how games compare to each other.
Be concise, specific, and reference actual numbers from the data when answering.
The current date is March 2026.
`;

      // In a real app, create a .env file at the project root with:
      // VITE_ANTHROPIC_API_KEY=my_key_here
      // and Vite will expose it as import.meta.env.VITE_ANTHROPIC_API_KEY, which we use below.
      const response = await fetch("/api/anthropic/v1/messages", {
        method: "POST",
        headers: {
            "x-api-key": import.meta.env.VITE_ANTHROPIC_API_KEY,
            "anthropic-version": "2023-06-01",
            "anthropic-dangerous-direct-browser-access": "true",
            "content-type": "application/json",
        },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          system: systemPrompt,
          // The API is stateless, so we send the full conversation each time
          // instead of just the latest message. That way Claude can "see" context.
          messages: nextMessages.map((msg) => ({
            role: msg.role,
            content: msg.content,
          })),
        }),
      });

      const data = await response.json();

      const aiText: string =
        Array.isArray(data.content) && data.content[0]?.text
          ? data.content[0].text
          : data.content?.toString?.() ?? "I couldn't parse a response.";

      setMessages((prev) => [...prev, { role: "assistant", content: aiText }]);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "Something went wrong — check your API key in .env and try again.",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit: React.FormEventHandler<HTMLFormElement> = (event) => {
    event.preventDefault();
    void handleSend(input);
  };

  const handleSuggestionClick = (prompt: string) => {
    void handleSend(prompt);
  };

  return (
    <section className="flex h-full flex-col rounded-xl bg-zinc-800 p-4 shadow-lg ring-1 ring-violet-700/60">
      <header className="mb-3 flex items-center justify-between gap-2">
        <div>
          <h2 className="text-sm font-semibold tracking-tight text-slate-50">
            AI Insights
          </h2>
          <p className="text-xs text-slate-400">
            Ask Claude about player trends, launch trajectories, and drop-off
            patterns.
          </p>
        </div>
        <span className="rounded-full bg-violet-600/20 px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-violet-300">
          Claude · Live
        </span>
      </header>

      <div className="mb-2 flex flex-wrap gap-2 text-[11px]">
        {suggestionPrompts.map((prompt) => (
          <button
            key={prompt}
            type="button"
            className="rounded-full border border-violet-700/70 bg-slate-950/60 px-3 py-1 text-left text-[11px] text-slate-200 hover:border-violet-400 hover:text-slate-50"
            onClick={() => handleSuggestionClick(prompt)}
          >
            {prompt}
          </button>
        ))}
      </div>

      <div
        ref={scrollRef}
        className="mb-3 flex-1 overflow-y-auto rounded-lg border border-violet-700/70 bg-zinc-900/80 p-3 text-xs text-slate-200"
      >
        {messages.length === 0 && !isLoading && (
          <p className="text-slate-500">
            Ask a question about how these selected games are performing. For
            example: &quot;Which one is retaining players the best 6 months
            after launch?&quot;
          </p>
        )}

        {messages.map((msg, index) => (
          <div
            key={index}
            ref={index === messages.length - 1 ? lastMessageRef : null}
            className={`mb-3 flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-[80%] rounded-lg px-3 py-2 text-xs leading-relaxed ${
                msg.role === "user"
                  ? "bg-blue-600/80 text-slate-50"
                  : "bg-zinc-700/90 text-slate-100 border border-zinc-500/60"
              }`}
            >
              <div className="mb-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-300">
                {msg.role === "user" ? "You" : "AI"}
              </div>
              <div className="whitespace-pre-wrap">{msg.content}</div>
            </div>
          </div>
        ))}

        {isLoading && (
          <div className="flex justify-start">
            <div className="inline-flex items-center gap-2 rounded-lg border border-violet-800/60 bg-slate-900/80 px-3 py-2 text-[11px] text-slate-300">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-violet-400" />
              <span>AI is thinking about these trends…</span>
            </div>
          </div>
        )}
      </div>

      <form onSubmit={handleSubmit} className="mt-auto flex items-center gap-2">
        <input
          className="flex-1 rounded-lg border border-violet-700/70 bg-slate-950/80 px-3 py-2 text-xs text-slate-100 placeholder:text-slate-500 focus:border-violet-400 focus:outline-none"
          placeholder="Ask about drop-off, retention, or how launches compare…"
          value={input}
          onChange={(event) => setInput(event.target.value)}
          disabled={isLoading}
        />
        <button
          type="submit"
          disabled={isLoading}
          className="rounded-lg bg-violet-600/80 px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-50 shadow-lg shadow-violet-900/50 transition hover:bg-violet-500/90 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isLoading ? "Sending…" : "Send"}
        </button>
      </form>
      <div className="mt-1 flex justify-end">
        <span className="text-[10px] text-zinc-500">Powered by Claude</span>
      </div>
    </section>
  );
};

export default AIInsights;

