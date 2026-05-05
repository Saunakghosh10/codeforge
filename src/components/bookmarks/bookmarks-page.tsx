"use client";

import Link from "next/link";
import { Bookmark, Play, RotateCcw, Search, X } from "lucide-react";
import { useMemo, useState } from "react";

import { bookmarkCards, bookmarkFilters } from "@/data/bookmarks";
import { cn } from "@/lib/utils";

type FilterId = (typeof bookmarkFilters)[number]["id"];

export function BookmarksPageContent() {
  const [activeFilter, setActiveFilter] = useState<FilterId>("all");
  const [query, setQuery] = useState("");
  const [removedIds, setRemovedIds] = useState<string[]>([]);

  const visibleBookmarks = useMemo(() => {
    return bookmarkCards.filter((card) => {
      if (removedIds.includes(card.id)) return false;

      const matchesFilter =
        activeFilter === "all"
          ? true
          : card.tags.some((tag) => tag === activeFilter);

      const search = query.trim().toLowerCase();
      const matchesSearch =
        !search ||
        card.title.toLowerCase().includes(search) ||
        card.chapter.toLowerCase().includes(search) ||
        card.description.toLowerCase().includes(search);

      return matchesFilter && matchesSearch;
    });
  }, [activeFilter, query, removedIds]);

  return (
    <main className="mx-auto max-w-[960px] px-5 pb-16 pt-24 sm:px-6 lg:px-7">
      <section className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div>
            <h1 className="font-[family:var(--font-heading)] text-4xl font-semibold tracking-[-0.05em] text-white">
              Bookmarks
            </h1>
            <p className="mt-1 text-sm text-white/55">
              Exercises you saved for later
            </p>
          </div>
          <span className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs font-semibold text-white/50">
            {visibleBookmarks.length} saved
          </span>
        </div>

        <label className="flex min-w-[240px] items-center gap-2 rounded-[1rem] border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white/45">
          <Search className="h-4 w-4" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search bookmarks..."
            className="w-full bg-transparent text-sm text-white outline-none placeholder:text-white/25"
          />
        </label>
      </section>

      <div className="mt-6 flex flex-wrap gap-2">
        {bookmarkFilters.map((filter) => (
          <button
            key={filter.id}
            type="button"
            onClick={() => setActiveFilter(filter.id)}
            className={cn(
              "inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm transition",
              activeFilter === filter.id
                ? "border-[#ff4fa2]/25 bg-[#ff4fa2]/10 text-[#ff77b6]"
                : "border-white/10 text-white/50 hover:border-white/20 hover:text-white",
            )}
          >
            {"dot" in filter ? (
              <span className={cn("h-2 w-2 rounded-full", filter.dot)} />
            ) : null}
            {filter.label}
            {"count" in filter ? (
              <span className="text-xs opacity-70">({filter.count})</span>
            ) : null}
          </button>
        ))}
      </div>

      {visibleBookmarks.length === 0 ? (
        <div className="py-24 text-center">
          <Bookmark className="mx-auto h-12 w-12 text-white/20" />
          <p className="mt-4 text-lg font-medium text-white">No bookmarks found</p>
          <p className="mt-2 text-sm text-white/45">
            Try another filter or search term.
          </p>
        </div>
      ) : (
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {visibleBookmarks.map((card) => (
            <Link
              key={card.id}
              href={card.href}
              className="rounded-[1.5rem] border border-white/10 bg-white/[0.03] p-5 transition hover:-translate-y-0.5 hover:border-white/20"
            >
              <div className="flex items-center gap-3">
                <span
                  className={cn(
                    "flex h-8 w-8 items-center justify-center rounded-lg font-mono text-[10px] font-semibold",
                    card.tone,
                  )}
                >
                  {card.code}
                </span>
                <div>
                  <p className="font-mono text-[11px] text-white/30">{card.problem}</p>
                  <p className="text-xs text-white/45">{card.chapter}</p>
                </div>
              </div>

              <h2 className="mt-4 text-xl font-semibold text-white">{card.title}</h2>
              <p className="mt-3 text-sm leading-7 text-white/58">{card.description}</p>

              <div className="mt-5 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-sm">
                  <span
                    className={cn(
                      "h-2 w-2 rounded-full",
                      card.statusTone === "ok" && "bg-emerald-300",
                      card.statusTone === "warn" && "bg-amber-300",
                      card.statusTone === "muted" && "bg-white/20",
                    )}
                  />
                  <span
                    className={cn(
                      "text-sm",
                      card.statusTone === "ok" && "text-emerald-300",
                      card.statusTone === "warn" && "text-white/55",
                      card.statusTone === "muted" && "text-white/35",
                    )}
                  >
                    {card.status}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-white/55 transition hover:border-white/20 hover:text-white"
                    title={card.action}
                  >
                    {card.action === "Review" ? (
                      <RotateCcw className="h-4 w-4" />
                    ) : (
                      <Play className="h-4 w-4 fill-current" />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={(event) => {
                      event.preventDefault();
                      event.stopPropagation();
                      setRemovedIds((current) => [...current, card.id]);
                    }}
                    className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-white/40 transition hover:border-red-400/30 hover:text-red-300"
                    title="Remove bookmark"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </main>
  );
}
