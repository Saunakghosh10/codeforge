import Link from "next/link";
import { Activity, Award, MapPin, Settings, Share2 } from "lucide-react";

import {
  badges,
  levelProgress,
  profileHeatmapLevels,
  profileHero,
  profileLanguageProgress,
  profileStats,
  recentExercises,
} from "@/data/profile";
import { cn } from "@/lib/utils";

export function ProfilePageContent() {
  return (
    <main className="mx-auto max-w-[1100px] px-5 pb-16 pt-24 sm:px-6 lg:px-7">
      <section className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.03] p-8 sm:p-9">
        <div className="absolute inset-x-0 top-0 h-1 bg-[linear-gradient(90deg,#ff4fa2,#7c3aed)]" />

        <div className="flex flex-wrap items-start gap-6">
          <div className="relative shrink-0">
            <div className="flex h-24 w-24 items-center justify-center rounded-full border-3 border-[#ff4fa2]/35 bg-[#ff4fa2]/12 text-3xl font-semibold text-[#ff77b6]">
              {profileHero.initials}
            </div>
            <div className="absolute -bottom-1 -right-1 flex h-8 w-8 items-center justify-center rounded-full border-2 border-white/10 bg-[#161625] text-xs font-semibold text-[#ff77b6]">
              {profileHero.level}
            </div>
          </div>

          <div className="min-w-0 flex-1">
            <h1 className="font-[family:var(--font-heading)] text-3xl font-semibold tracking-[-0.05em] text-white">
              {profileHero.fullName}
            </h1>
            <p className="mt-1 font-mono text-sm text-white/45">{profileHero.handle}</p>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-white/58">
              {profileHero.bio}
            </p>
            <div className="mt-4 flex flex-wrap gap-5 text-sm text-white/35">
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-4 w-4 text-white/30" />
                {profileHero.location}
              </span>
              <span>{profileHero.joined}</span>
              <span>{profileHero.activeLanguages}</span>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/settings"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-5 text-sm font-medium text-white/70 transition hover:border-white/20 hover:text-white"
            >
              <Settings className="h-4 w-4" />
              Settings
            </Link>
            <Link
              href="#"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-white/12 bg-white/[0.03] px-5 text-sm font-medium text-white/70 transition hover:border-white/20 hover:text-white"
            >
              <Share2 className="h-4 w-4" />
              Share Profile
            </Link>
          </div>
        </div>
      </section>

      <section className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        {profileStats.map((stat) => (
          <article
            key={stat.label}
            className="rounded-[1.5rem] border border-white/10 bg-white/[0.03] p-5 text-center"
          >
            <p className={cn("text-3xl font-semibold tracking-[-0.05em]", stat.tone)}>
              {stat.value}
            </p>
            <p className="mt-2 text-xs text-white/30">{stat.label}</p>
          </article>
        ))}
      </section>

      <section className="mt-5 grid gap-5 xl:grid-cols-[1fr_340px]">
        <div>
          <article className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-6">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-base font-semibold text-white">
                <span>Language Progress</span>
              </div>
              <Link href="/dashboard" className="text-sm text-[#ff77b6]">
                View journeys
              </Link>
            </div>

            <div className="mt-5 space-y-4">
              {profileLanguageProgress.map((item) => (
                <div
                  key={item.name}
                  className={cn("flex items-center gap-4", item.muted && "opacity-45")}
                >
                  <span
                    className={cn(
                      "flex h-9 w-9 items-center justify-center rounded-lg font-mono text-[10px] font-semibold",
                      item.tone,
                    )}
                  >
                    {item.code}
                  </span>
                  <div className="flex-1">
                    <div className="mb-1 flex items-center justify-between gap-3">
                      <span className="text-sm font-semibold text-white">{item.name}</span>
                      <span className={cn("font-mono text-xs", item.pctTone)}>
                        {item.percent}
                      </span>
                    </div>
                    <div className="h-1.5 overflow-hidden rounded-full bg-white/8">
                      <div
                        className={cn("h-full rounded-full", item.bar)}
                        style={{ width: `${item.progress}%` }}
                      />
                    </div>
                    <p className="mt-1 text-xs text-white/30">{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </article>

          <article className="mt-4 rounded-[2rem] border border-white/10 bg-white/[0.03] p-6">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-base font-semibold text-white">
                <Activity className="h-4 w-4 text-[#ff77b6]" />
                Activity
              </div>
              <span className="text-xs text-white/30">34 exercises in 6 months</span>
            </div>
            <div className="mt-5 grid grid-cols-13 gap-1 sm:grid-cols-26">
              {profileHeatmapLevels.slice(0, 182).map((level, index) => (
                <div
                  key={index}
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

          <article className="mt-4 rounded-[2rem] border border-white/10 bg-white/[0.03] p-6">
            <div className="flex items-center gap-2 text-base font-semibold text-white">
              <span>Recent Exercises</span>
            </div>
            <div className="mt-5 space-y-2">
              {recentExercises.map((exercise) => (
                <Link
                  key={`${exercise.code}-${exercise.title}`}
                  href={exercise.href}
                  className="flex items-center gap-3 rounded-[1rem] border border-white/10 bg-white/[0.03] px-4 py-3 transition hover:border-white/20"
                >
                  <span
                    className={cn(
                      "flex h-7 w-7 items-center justify-center rounded-lg font-mono text-[10px] font-semibold",
                      exercise.tone,
                    )}
                  >
                    {exercise.code}
                  </span>
                  <span className="flex-1 text-sm font-semibold text-white">
                    {exercise.title}
                  </span>
                  <span className="rounded-full border border-emerald-300/20 bg-emerald-300/10 px-2 py-1 text-[10px] font-medium text-emerald-300">
                    Passed
                  </span>
                  <span className="text-xs text-white/30">{exercise.date}</span>
                </Link>
              ))}
            </div>
          </article>
        </div>

        <aside>
          <article className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-6">
            <div className="flex items-center gap-2 text-base font-semibold text-white">
              <Award className="h-4 w-4 text-amber-300" />
              Badges
            </div>
            <div className="mt-5 grid grid-cols-4 gap-3">
              {badges.map((badge) => (
                <div
                  key={badge.name}
                  className={cn(
                    "rounded-[1rem] border border-white/10 bg-white/[0.03] p-3 text-center transition hover:-translate-y-0.5 hover:border-white/20",
                    badge.locked && "opacity-35 grayscale",
                  )}
                >
                  <span className="block text-3xl">{badge.emoji}</span>
                  <p className="mt-2 text-[11px] font-semibold text-white">{badge.name}</p>
                  <p className="mt-1 text-[10px] text-white/30">{badge.description}</p>
                </div>
              ))}
            </div>
          </article>

          <article className="mt-4 rounded-[2rem] border border-white/10 bg-white/[0.03] p-6">
            <div className="flex items-center gap-2 text-base font-semibold text-white">
              <span>Level Progress</span>
            </div>
            <div className="mt-5 flex items-center gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-3 border-[#ff4fa2]/30 bg-[#ff4fa2]/12 text-2xl font-semibold text-[#ff77b6]">
                {levelProgress.currentLevel}
              </div>
              <div className="flex-1">
                <p className="text-base font-semibold text-white">{levelProgress.title}</p>
                <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/8">
                  <div
                    className="h-full rounded-full bg-[#ff4fa2]"
                    style={{ width: `${levelProgress.progress}%` }}
                  />
                </div>
                <p className="mt-2 text-xs text-white/30">
                  {levelProgress.currentXp} / {levelProgress.nextXp} XP to Level 9
                </p>
              </div>
            </div>
            <div className="mt-4 rounded-[1rem] bg-white/[0.03] p-4 text-sm text-white/55">
              260 more XP to reach{" "}
              <span className="font-semibold text-white">{levelProgress.nextTitle}</span>.
              Complete 5 exercises today!
            </div>
          </article>
        </aside>
      </section>
    </main>
  );
}
