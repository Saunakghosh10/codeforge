"use client";

import { Bookmark, Copy, Plus, Save, Sparkles, Wand2 } from "lucide-react";
import { useMemo, useState } from "react";

import {
  playgroundFilters,
  playgroundMessages,
  playgroundSnippets,
} from "@/data/playground";
import { cn } from "@/lib/utils";

export function PlaygroundShell() {
  const [activeFilter, setActiveFilter] =
    useState<(typeof playgroundFilters)[number]>("All");
  const [activeSnippetId, setActiveSnippetId] = useState<string>(
    playgroundSnippets[0].id,
  );
  const [runState, setRunState] = useState<"ready" | "running" | "done">("ready");

  const visibleSnippets = useMemo(() => {
    if (activeFilter === "All") return playgroundSnippets;
    return playgroundSnippets.filter(
      (snippet) => snippet.code.toLowerCase() === activeFilter.toLowerCase(),
    );
  }, [activeFilter]);

  const activeSnippet =
    visibleSnippets.find((snippet) => snippet.id === activeSnippetId) ??
    visibleSnippets[0] ??
    playgroundSnippets[0];

  const outputLabel =
    runState === "running" ? "Compiling..." : runState === "done" ? "Done (0.38s)" : "Ready";

  const outputBody =
    runState === "running"
      ? "$ cargo run\nCompiling playground v0.1.0..."
      : runState === "done"
        ? activeSnippet.output
        : "Press Run to execute your code";

  const handleFilter = (filter: (typeof playgroundFilters)[number]) => {
    setActiveFilter(filter);
    const next =
      filter === "All"
        ? playgroundSnippets[0]
        : playgroundSnippets.find(
            (snippet) => snippet.code.toLowerCase() === filter.toLowerCase(),
          );
    if (next) setActiveSnippetId(next.id);
  };

  const handleRun = () => {
    setRunState("running");
    window.setTimeout(() => setRunState("done"), 900);
  };

  return (
    <main className="flex h-[calc(100vh-4rem)] min-h-[42rem] overflow-hidden pt-16">
      <aside className="hidden w-60 shrink-0 border-r border-white/10 bg-[#0f0f1a] lg:flex lg:flex-col">
        <div className="flex items-center justify-between border-b border-white/10 px-4 py-4">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/45">
            Snippets
          </p>
          <button
            type="button"
            className="flex h-7 w-7 items-center justify-center rounded-lg border border-[#ff4fa2]/20 bg-[#ff4fa2]/10 text-[#ff77b6] transition hover:bg-[#ff4fa2] hover:text-white"
          >
            <Plus className="h-4 w-4" />
          </button>
        </div>

        <div className="flex flex-wrap gap-2 border-b border-white/10 px-3 py-3">
          {playgroundFilters.map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => handleFilter(filter)}
              className={cn(
                "rounded-full border px-3 py-1 text-xs font-semibold transition",
                activeFilter === filter
                  ? "border-[#ff4fa2]/25 bg-[#ff4fa2]/10 text-[#ff77b6]"
                  : "border-white/10 bg-transparent text-white/35 hover:text-white/55",
              )}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="flex-1 overflow-y-auto p-2">
          {visibleSnippets.map((snippet) => (
            <button
              key={snippet.id}
              type="button"
              onClick={() => {
                setActiveSnippetId(snippet.id);
                setRunState("ready");
              }}
              className={cn(
                "mb-1 w-full rounded-xl border p-3 text-left transition",
                activeSnippet.id === snippet.id
                  ? "border-[#ff4fa2]/25 bg-white/[0.04]"
                  : "border-transparent hover:border-white/10 hover:bg-white/[0.03]",
              )}
            >
              <div className="flex items-center gap-2">
                <span
                  className={cn(
                    "flex h-5 w-5 items-center justify-center rounded-md font-mono text-[10px] font-semibold",
                    snippet.tone,
                  )}
                >
                  {snippet.code}
                </span>
                <span className="min-w-0 flex-1 truncate text-sm text-white">
                  {snippet.title}
                </span>
              </div>
              <p className="mt-1 text-xs text-white/30">{snippet.date}</p>
              <p className="mt-1 truncate font-mono text-[11px] text-white/28">
                {snippet.preview}
              </p>
            </button>
          ))}

          <div className="mt-3 rounded-xl border border-white/10 bg-white/[0.02] p-3 opacity-60">
            <p className="text-sm text-white/35">+ 6 more snippets</p>
            <p className="mt-1 text-xs text-white/25">Premium</p>
          </div>
        </div>

        <div className="border-t border-white/10 p-3">
          <div className="rounded-xl border border-[#ff4fa2]/15 bg-[#ff4fa2]/6 p-3 text-xs text-white/50">
            <p className="font-semibold text-[#ff77b6]">Free plan: 4/10 snippets</p>
            <p className="mt-1">Upgrade for unlimited saves and snippet sharing.</p>
          </div>
        </div>
      </aside>

      <section className="flex min-w-0 flex-1 flex-col">
        <div className="flex flex-wrap items-center gap-3 border-b border-white/10 bg-[#161625] px-4 py-3">
          <input
            value={activeSnippet.title}
            readOnly
            className="min-w-0 flex-1 bg-transparent text-base font-semibold text-white outline-none"
          />
          <select
            value={activeSnippet.language}
            onChange={() => undefined}
            className="rounded-xl border border-white/10 bg-[#161625] px-3 py-2 text-sm text-white outline-none"
          >
            <option value={activeSnippet.language}>{activeSnippet.code}</option>
          </select>
          <span className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs text-white/40">
            {activeSnippet.runtime}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2 border-b border-white/10 px-3 py-2">
          <button
            type="button"
            onClick={handleRun}
            className="inline-flex h-9 items-center justify-center rounded-xl border border-[#ff4fa2] bg-[#ff4fa2] px-4 text-sm font-semibold text-white transition hover:bg-[#ff2d93]"
          >
            Run
          </button>
          <button
            type="button"
            className="inline-flex h-9 items-center justify-center gap-2 rounded-xl border border-emerald-300/20 bg-emerald-300/10 px-4 text-sm font-medium text-emerald-300"
          >
            <Save className="h-4 w-4" />
            Save
          </button>
          <button
            type="button"
            className="inline-flex h-9 items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-4 text-sm text-white/55"
          >
            <Wand2 className="h-4 w-4" />
            Format
          </button>
          <button
            type="button"
            className="inline-flex h-9 items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-4 text-sm text-white/55"
          >
            <Copy className="h-4 w-4" />
            Copy
          </button>
          <div className="ml-auto hidden items-center gap-2 text-xs text-white/30 sm:flex">
            <span>Font: 13px</span>
            <span>/</span>
            <span>{activeSnippet.code}</span>
          </div>
        </div>

        <div className="grid min-h-0 flex-1 grid-rows-[1fr_190px]">
          <div className="overflow-auto bg-[#08080e] px-5 py-4 font-mono text-[13px] leading-8 text-white/80">
            {activeSnippet.lines.map((line, index) => (
              <div key={`${activeSnippet.id}-${index}`} className="flex items-start">
                <span className="w-10 shrink-0 pr-4 text-right text-xs text-white/25">
                  {index + 1}
                </span>
                <span>{line}</span>
              </div>
            ))}
          </div>

          <div className="border-t border-white/10 bg-[#08080e]">
            <div className="flex items-center justify-between border-b border-white/10 bg-[#161625] px-4 py-2">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/45">
                Output
              </p>
              <p
                className={cn(
                  "text-xs",
                  runState === "running" && "text-amber-300",
                  runState === "done" && "text-emerald-300",
                  runState === "ready" && "text-white/30",
                )}
              >
                {outputLabel}
              </p>
            </div>
            <div className="px-4 py-3 font-mono text-sm leading-7">
              {runState === "done" ? (
                <p className="text-emerald-300">{outputBody}</p>
              ) : (
                <p className={runState === "running" ? "text-white/55" : "text-white/30"}>
                  {outputBody}
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      <aside className="hidden w-80 shrink-0 border-l border-white/10 bg-[#0f0f1a] xl:flex xl:flex-col">
        <div className="flex items-center justify-between border-b border-white/10 bg-[#161625] px-4 py-3">
          <div className="flex items-center gap-2 text-sm font-semibold text-white">
            <span className="h-2 w-2 rounded-full bg-emerald-300" />
            AI Assistant
          </div>
          <span className="text-xs text-white/30">claude-sonnet</span>
        </div>

        <div className="flex-1 space-y-3 overflow-y-auto p-3">
          {playgroundMessages.map((message, index) => (
            <div
              key={`${message.role}-${index}`}
              className={cn(
                "rounded-2xl px-4 py-3 text-sm leading-7",
                message.role === "assistant"
                  ? "border border-white/10 bg-white/[0.03] text-white/65"
                  : "ml-auto max-w-[92%] border border-[#ff4fa2]/20 bg-[#ff4fa2]/10 text-white",
              )}
            >
              {message.text}
            </div>
          ))}
        </div>

        <div className="border-t border-white/10 p-3">
          <div className="mb-3 rounded-xl border border-[#ff4fa2]/15 bg-[#ff4fa2]/6 p-3">
            <p className="text-sm font-semibold text-white">Upgrade for richer AI help</p>
            <p className="mt-1 text-xs text-white/45">
              Premium unlocks unlimited playground saves, sharing, and deeper AI sessions.
            </p>
          </div>
          <div className="flex items-end gap-2">
            <textarea
              rows={1}
              placeholder="Ask about your code..."
              className="min-h-10 flex-1 resize-none rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2 text-sm text-white outline-none placeholder:text-white/25"
            />
            <button
              type="button"
              className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#ff4fa2] text-white transition hover:bg-[#ff2d93]"
            >
              <Sparkles className="h-4 w-4" />
            </button>
          </div>
        </div>
      </aside>

      <div className="fixed bottom-4 right-4 z-30 xl:hidden">
        <button
          type="button"
          className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-[#ff4fa2]/20 bg-[#ff4fa2] px-5 text-sm font-semibold text-white shadow-[0_18px_60px_rgba(255,79,162,0.3)]"
        >
          <Sparkles className="h-4 w-4" />
          AI Assistant
        </button>
      </div>

      <div className="fixed right-4 top-20 z-30 hidden lg:block xl:hidden">
        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-white/60"
          title="Bookmarks"
        >
          <Bookmark className="h-4 w-4" />
        </button>
      </div>
    </main>
  );
}
