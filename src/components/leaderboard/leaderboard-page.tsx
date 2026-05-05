"use client";

import Link from "next/link";
import { Crown, Trophy, Zap } from "lucide-react";
import { useState } from "react";

import {
  currentUserLeaderboardRow,
  leaderboardPeriods,
  leaderboardTable,
  leaderboardTabs,
  personalStats,
  podium,
  topLanguages,
} from "@/data/leaderboard";
import { cn } from "@/lib/utils";

export function LeaderboardPageContent() {
  const [activeTab, setActiveTab] =
    useState<(typeof leaderboardTabs)[number]>("Global");
  const [activePeriod, setActivePeriod] =
    useState<(typeof leaderboardPeriods)[number]>("This Week");

  return (
    <main className="mx-auto max-w-[1100px] px-5 pb-16 pt-24 sm:px-6 lg:px-7">
      <section className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="font-[family:var(--font-heading)] text-4xl font-semibold tracking-[-0.05em] text-white">
            Leaderboard
          </h1>
          <p className="mt-2 text-base text-white/55">
            See how you stack up against the CodeForge community.
          </p>
        </div>

        <div className="flex flex-col items-end gap-3">
          <div className="flex rounded-[1rem] border border-white/10 bg-white/[0.03] p-1">
            {leaderboardTabs.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={cn(
                  "rounded-xl px-5 py-2 text-sm font-medium transition",
                  activeTab === tab
                    ? "border border-white/10 bg-[#13131f] text-white"
                    : "text-white/45 hover:text-white/75",
                )}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap gap-2">
            {leaderboardPeriods.map((period) => (
              <button
                key={period}
                type="button"
                onClick={() => setActivePeriod(period)}
                className={cn(
                  "rounded-xl border px-4 py-2 text-sm transition",
                  activePeriod === period
                    ? "border-[#ff4fa2]/25 bg-[#ff4fa2]/10 text-[#ff77b6]"
                    : "border-white/10 text-white/45 hover:text-white/75",
                )}
              >
                {period}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="mt-10 flex flex-wrap items-end justify-center gap-4 py-6">
        {podium.map((entry) => (
          <div key={entry.rank} className="flex flex-col items-center gap-3">
            {entry.crown ? <Crown className="h-6 w-6 text-amber-300" /> : <div className="h-6" />}
            <div
              className={cn(
                "flex items-center justify-center rounded-full border-3 font-mono font-semibold",
                entry.rank === "1" ? "h-18 w-18 text-2xl" : entry.rank === "2" ? "h-15 w-15 text-xl" : "h-14 w-14 text-lg",
                entry.avatarClass,
              )}
            >
              {entry.initials}
            </div>
            <div className="text-center">
              <p className="text-sm font-semibold text-white">{entry.name}</p>
              <p className="mt-1 font-mono text-sm">{entry.xp}</p>
            </div>
            <div className={cn("rounded-full border px-4 py-1 text-xs font-semibold", entry.badgeClass)}>
              #{entry.rank}
            </div>
            <div
              className={cn(
                "flex w-24 items-center justify-center rounded-t-xl border border-b-0 text-2xl font-semibold",
                entry.blockClass,
                entry.heightClass,
              )}
            >
              {entry.rank}
            </div>
          </div>
        ))}
      </section>

      <section className="grid gap-5 xl:grid-cols-[1fr_340px]">
        <article className="overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.03]">
          <div className="grid grid-cols-[48px_1fr_90px_90px_90px] border-b border-white/10 bg-[#161625] px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/30">
            <span>Rank</span>
            <span>User</span>
            <span>XP</span>
            <span>Streak</span>
            <span>Change</span>
          </div>

          {leaderboardTable.map((row) => (
            <div
              key={row.rank}
              className="grid cursor-pointer grid-cols-[48px_1fr_90px_90px_90px] items-center border-b border-white/10 px-5 py-4 transition last:border-b-0 hover:bg-white/[0.02]"
            >
              <span
                className={cn(
                  "font-mono text-sm font-semibold",
                  row.rank === "1" && "text-amber-300",
                  row.rank === "2" && "text-slate-300",
                  row.rank === "3" && "text-orange-300",
                  !["1", "2", "3"].includes(row.rank) && "text-white/45",
                )}
              >
                {row.rank}
              </span>
              <div className="flex items-center gap-3">
                <span
                  className={cn(
                    "flex h-9 w-9 items-center justify-center rounded-full text-sm font-semibold",
                    row.tone,
                  )}
                >
                  {row.initials}
                </span>
                <div>
                  <p className="text-sm font-semibold text-white">{row.name}</p>
                  <p className="text-xs text-white/30">{row.languages}</p>
                </div>
              </div>
              <span className="font-mono text-sm font-semibold text-[#ff77b6]">{row.xp}</span>
              <span className="font-mono text-sm font-semibold text-amber-300">
                {row.streak}
              </span>
              <span
                className={cn(
                  "inline-flex w-fit rounded-full px-2 py-1 text-xs font-medium",
                  row.deltaTone === "up" && "bg-emerald-300/10 text-emerald-300",
                  row.deltaTone === "down" && "bg-red-400/10 text-red-300",
                  row.deltaTone === "same" && "bg-white/[0.04] text-white/30",
                )}
              >
                {row.delta}
              </span>
            </div>
          ))}

          <div className="grid grid-cols-[48px_1fr_90px_90px_90px] items-center border-l-3 border-[#ff4fa2] bg-[#ff4fa2]/6 px-5 py-4">
            <span className="font-mono text-sm font-semibold text-[#ff77b6]">
              {currentUserLeaderboardRow.rank}
            </span>
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#ff4fa2]/12 text-sm font-semibold text-[#ff77b6]">
                {currentUserLeaderboardRow.initials}
              </span>
              <div>
                <p className="text-sm font-semibold text-[#ff77b6]">
                  {currentUserLeaderboardRow.name}
                </p>
                <p className="text-xs text-white/35">{currentUserLeaderboardRow.languages}</p>
              </div>
            </div>
            <span className="font-mono text-sm font-semibold text-[#ff77b6]">
              {currentUserLeaderboardRow.xp}
            </span>
            <span className="font-mono text-sm font-semibold text-amber-300">
              {currentUserLeaderboardRow.streak}
            </span>
            <span className="inline-flex w-fit rounded-full bg-emerald-300/10 px-2 py-1 text-xs font-medium text-emerald-300">
              {currentUserLeaderboardRow.delta}
            </span>
          </div>
        </article>

        <aside>
          <article className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-6">
            <div className="flex items-center gap-2 text-base font-semibold text-white">
              <Zap className="h-4 w-4 text-[#ff77b6]" />
              Your Stats This Week
            </div>
            <div className="mt-5 grid grid-cols-2 gap-3">
              {personalStats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-[1rem] bg-white/[0.03] p-4 text-center"
                >
                  <p className={cn("font-mono text-2xl font-semibold", stat.tone)}>{stat.value}</p>
                  <p className="mt-1 text-xs text-white/30">{stat.label}</p>
                </div>
              ))}
            </div>
            <div className="mt-4 rounded-[1rem] bg-white/[0.03] p-4 text-sm text-white/55">
              <span className="font-semibold text-white">Close to rank #11!</span>{" "}
              You need 140 more XP to overtake ben_k.
            </div>
          </article>

          <article className="mt-4 rounded-[2rem] border border-white/10 bg-white/[0.03] p-6">
            <div className="flex items-center gap-2 text-base font-semibold text-white">
              <Trophy className="h-4 w-4 text-amber-300" />
              Top Languages This Week
            </div>
            <div className="mt-5 space-y-4">
              {topLanguages.map((language) => (
                <div key={language.name} className="flex items-center gap-3">
                  <span
                    className={cn(
                      "flex h-8 w-8 items-center justify-center rounded-lg font-mono text-[10px] font-semibold",
                      language.tone,
                    )}
                  >
                    {language.code}
                  </span>
                  <div className="flex-1">
                    <div className="mb-1 flex items-center justify-between gap-3">
                      <span className="text-sm font-semibold text-white">{language.name}</span>
                      <span className="font-mono text-xs text-white/45">{language.value}</span>
                    </div>
                    <div className="h-1.5 overflow-hidden rounded-full bg-white/8">
                      <div
                        className={cn("h-full rounded-full", language.bar)}
                        style={{ width: `${language.progress}%` }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </article>

          <article className="mt-4 rounded-[2rem] border border-[#ff4fa2]/20 bg-[#ff4fa2]/6 p-6">
            <p className="text-base font-semibold text-[#ff77b6]">
              Climb faster with Premium
            </p>
            <p className="mt-3 text-sm leading-7 text-white/55">
              Unlock daily challenges worth 100 XP each and increase your XP
              earning potential every day.
            </p>
              <Link
                href="/pricing"
                className="mt-5 inline-flex h-11 w-full items-center justify-center rounded-full border border-[#ff4fa2] bg-[#ff4fa2] px-5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#ff2d93]"
              >
              Upgrade to Premium
            </Link>
          </article>
        </aside>
      </section>
    </main>
  );
}
