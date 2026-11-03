"use client";

import Link from "next/link";
import { Check, CheckCheck, Flame, Trophy, Zap } from "lucide-react";
import { useState } from "react";

import {
  dailyChallenges,
  dashboardStats,
  heatmapLevels,
  journeyCards,
  journeyFilters,
  leaderboardRows,
} from "@/data/dashboard";
import { exercises } from "@/data/exercises";
import { JourneyMap } from "./journey-map";
import { cn } from "@/lib/utils";

function StatIcon({ icon }: { icon: string }) {
  if (icon === "flame") return <Flame className="h-4 w-4 text-amber-300" />;
  if (icon === "zap") return <Zap className="h-4 w-4 text-[#ff77b6]" />;
  if (icon === "check") return <CheckCheck className="h-4 w-4 text-emerald-300" />;
  return <Trophy className="h-4 w-4 text-sky-300" />;
}

export function DashboardHome() {
  const [selectedLanguage, setSelectedLanguage] = useState("Rust");
  return (
    <main className="mx-auto max-w-[1280px] px-5 pb-16 pt-24 sm:px-6 lg:px-7">
      <section className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="font-[family:var(--font-heading)] text-4xl font-semibold tracking-[-0.05em] text-white">
            Good evening, Saunak
          </h1>
          <p className="mt-2 text-base text-white/55">
            You&apos;re on a 14-day streak. Keep it going today.
          </p>
        </div>
        <Link
          href="/exercise"
          className="inline-flex h-12 items-center justify-center rounded-full border border-[#ff4fa2] bg-[#ff4fa2] px-6 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#ff2d93]"
        >
          Daily Challenges
        </Link>
      </section>

      <section className="mt-9 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {dashboardStats.map((stat) => (
          <article
            key={stat.label}
            className="rounded-[1.5rem] border border-white/10 bg-white/[0.03] p-6"
          >
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-white/50">
              <StatIcon icon={stat.icon} />
              {stat.label}
            </p>
            <p className={cn("mt-3 text-4xl font-semibold tracking-[-0.05em]", stat.tone)}>
              {stat.value}
            </p>
            <p className="mt-2 text-sm text-white/38">{stat.subtext}</p>
          </article>
        ))}
      </section>

      <section className="mt-9 rounded-[1.75rem] border border-white/10 bg-white/[0.03] p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-base font-semibold text-white">
            <span>Daily Challenges</span>
            <span className="rounded-full border border-emerald-300/20 bg-emerald-300/10 px-3 py-1 text-xs uppercase tracking-[0.18em] text-emerald-300">
              2 / 6 done
            </span>
          </div>
          <div className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 font-mono text-sm text-white/55">
            Resets in 08:42:17
          </div>
        </div>

        <div className="mt-5 grid gap-3 md:grid-cols-3 xl:grid-cols-6">
          {dailyChallenges.map((challenge) => (
            <Link
              key={`${challenge.code}-${challenge.title}`}
              href={challenge.href}
              className={cn(
                "rounded-[1.25rem] border p-4 transition hover:-translate-y-0.5 hover:border-white/20",
                challenge.done
                  ? "border-emerald-300/20 bg-emerald-300/[0.04]"
                  : "border-white/10 bg-white/[0.03]",
              )}
            >
              <div className="flex items-start justify-between gap-3">
                <div
                  className={cn(
                    "flex h-9 w-9 items-center justify-center rounded-xl font-mono text-xs font-semibold",
                    challenge.tone,
                  )}
                >
                  {challenge.code}
                </div>
                {challenge.done ? <Check className="h-4 w-4 text-emerald-300" /> : null}
              </div>
              <p className="mt-4 text-sm font-semibold leading-6 text-white">
                {challenge.title}
              </p>
              <p className="mt-1 text-xs text-white/38">{challenge.difficulty}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-9">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-xl font-semibold tracking-[-0.03em] text-white">
            Your Journeys
          </h2>
          <div className="flex flex-wrap gap-2">
            {["Rust", "Go", "Python", "C++", "JavaScript", "TypeScript"].map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => setSelectedLanguage(filter)}
                className={cn(
                  "rounded-full border px-4 py-2 text-sm transition",
                  selectedLanguage === filter
                    ? "border-[#ff4fa2] bg-[#ff4fa2]/10 text-[#ff77b6]"
                    : "border-white/10 bg-white/[0.03] text-white/50 hover:border-white/20 hover:text-white"
                )}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 rounded-[2rem] border border-white/10 bg-white/[0.02]">
          <JourneyMap 
            exercises={Object.values(exercises).filter(ex => 
              ex.meta.journeyLabel.toLowerCase().includes(selectedLanguage.toLowerCase())
            )} 
          />
        </div>

        <div className="mt-9 grid gap-4 lg:grid-cols-2 xl:grid-cols-3">
          {journeyCards.map((journey) => (
            <Link
              key={journey.language}
              href={journey.href}
              className={cn(
                "relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-white/[0.03] p-6 transition hover:-translate-y-0.5 hover:border-white/20",
                journey.muted && "opacity-75",
              )}
            >
              <div className={cn("absolute inset-x-0 top-0 h-1", journey.progressColor)} />
              <div className="flex items-start justify-between gap-4">
                <div
                  className={cn(
                    "flex h-11 w-11 items-center justify-center rounded-2xl font-mono text-sm font-semibold",
                    journey.tone,
                  )}
                >
                  {journey.code}
                </div>
                <div className="text-right">
                  {journey.locked ? (
                    <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs uppercase tracking-[0.18em] text-white/40">
                      Premium
                    </span>
                  ) : (
                    <>
                      <p className="font-mono text-sm font-semibold text-white">{journey.percent}</p>
                      <p className="mt-1 text-xs text-white/35">{journey.chapters}</p>
                    </>
                  )}
                </div>
              </div>

              <h3 className="mt-5 text-xl font-semibold text-white">{journey.language}</h3>
              <p className="mt-1 text-sm text-white/55">{journey.exercises}</p>
              <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-white/8">
                <div
                  className={cn("h-full rounded-full", journey.progressColor)}
                  style={{ width: `${journey.progress}%` }}
                />
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {journey.chips.map((chip) => (
                  <span
                    key={`${journey.language}-${chip.label}`}
                    className={cn(
                      "rounded-full border px-3 py-1 text-xs",
                      chip.state === "done" &&
                        "border-emerald-300/20 bg-emerald-300/10 text-emerald-300",
                      chip.state === "current" &&
                        "border-[#ff4fa2]/20 bg-[#ff4fa2]/10 text-[#ff77b6]",
                      chip.state === "default" &&
                        "border-white/10 bg-white/[0.03] text-white/40",
                    )}
                  >
                    {chip.state === "done" ? "✓ " : chip.state === "current" ? "→ " : ""}
                    {chip.label}
                  </span>
                ))}
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-5 text-sm">
                <span className="text-white/45">{journey.resume}</span>
                <span className="font-medium text-[#ff77b6]">{journey.status} →</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-9 grid gap-4 xl:grid-cols-[1fr_340px]">
        <article className="rounded-[1.75rem] border border-white/10 bg-white/[0.03] p-6">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-base font-semibold text-white">Activity - Last 6 Months</h2>
            <span className="text-sm text-white/35">34 exercises</span>
          </div>
          <div className="mt-5 grid grid-cols-13 gap-1 sm:grid-cols-26">
            {heatmapLevels.slice(0, 182).map((level, index) => (
              <div
                key={index}
                title={level ? `${level} exercise${level > 1 ? "s" : ""}` : "No activity"}
                className={cn(
                  "aspect-square rounded-[3px] bg-white/6",
                  level === 1 && "bg-[#ff4fa2]/20",
                  level === 2 && "bg-[#ff4fa2]/40",
                  level === 3 && "bg-[#ff4fa2]/65",
                  level === 4 && "bg-[#ff4fa2]",
                )}
              />
            ))}
          </div>
          <div className="mt-4 flex justify-between text-xs text-white/30">
            <span>Oct</span>
            <span>Nov</span>
            <span>Dec</span>
            <span>Jan</span>
            <span>Feb</span>
            <span>Mar</span>
          </div>
        </article>

        <article className="rounded-[1.75rem] border border-white/10 bg-white/[0.03] p-6">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-base font-semibold text-white">Weekly Leaderboard</h2>
            <Link href="/leaderboard" className="text-sm text-[#ff77b6]">
              View all
            </Link>
          </div>
          <div className="mt-5 space-y-2">
            {leaderboardRows.map((row) => (
              <div
                key={row.rank}
                className="flex items-center gap-3 rounded-[1rem] border border-white/8 bg-white/[0.03] px-4 py-3"
              >
                <span
                  className={cn(
                    "w-5 font-mono text-xs font-semibold",
                    row.rank === "1" && "text-amber-300",
                    row.rank === "2" && "text-slate-300",
                    row.rank === "3" && "text-orange-300",
                    !["1", "2", "3"].includes(row.rank) && "text-white/40",
                  )}
                >
                  {row.rank}
                </span>
                <span
                  className={cn(
                    "flex h-7 w-7 items-center justify-center rounded-full text-[10px] font-semibold",
                    row.tone,
                  )}
                >
                  {row.initials}
                </span>
                <span className="flex-1 text-sm text-white">{row.name}</span>
                <span className="font-mono text-xs text-white/45">{row.xp}</span>
              </div>
            ))}
          </div>
          <div className="my-3 h-px bg-white/10" />
          <div className="flex items-center gap-3 rounded-[1rem] border border-[#ff4fa2]/20 bg-[#ff4fa2]/10 px-4 py-3">
            <span className="w-5 font-mono text-xs font-semibold text-[#ff77b6]">12</span>
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#ff4fa2]/15 text-[10px] font-semibold text-[#ff77b6]">
              SK
            </span>
            <span className="flex-1 text-sm text-[#ff77b6]">you</span>
            <span className="font-mono text-xs text-[#ff77b6]">1,240</span>
          </div>
        </article>
      </section>
    </main>
  );
}
