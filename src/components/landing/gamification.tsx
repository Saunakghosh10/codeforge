import { badges, leaderboard } from "@/data/landing";
import { SectionHeading } from "@/components/landing/section-heading";

export function Gamification() {
  return (
    <section className="px-5 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Motivation systems"
          title="Streaks, badges, and leaderboards that support consistency instead of distracting from it."
          description="This section pulls the strongest engagement elements from the PRD into a more polished, app-like presentation."
          align="center"
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          <article className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-7">
            <p className="text-xs uppercase tracking-[0.28em] text-white/45">
              Badges and streaks
            </p>
            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {badges.map((badge) => {
                const Icon = badge.icon;

                return (
                  <div
                    key={badge.label}
                    className="rounded-2xl border border-white/8 bg-[#0d0d16] p-4 text-center"
                  >
                    <Icon className="mx-auto h-6 w-6 text-[#ff77b6]" />
                    <p className="mt-3 text-sm text-white/65">{badge.label}</p>
                  </div>
                );
              })}
            </div>

            <div className="mt-6 rounded-[1.5rem] border border-white/8 bg-[#0d0d16] p-5">
              <div className="flex items-center gap-4">
                <div className="text-4xl">14</div>
                <div>
                  <p className="text-sm uppercase tracking-[0.2em] text-white/40">
                    Day streak
                  </p>
                  <p className="mt-2 text-sm leading-7 text-white/65">
                    Seven more days unlocks a 300 XP bonus and one streak freeze.
                  </p>
                </div>
              </div>
            </div>
          </article>

          <article className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-7">
            <p className="text-xs uppercase tracking-[0.28em] text-white/45">
              Weekly leaderboard
            </p>
            <div className="mt-6 space-y-3">
              {leaderboard.map((entry) => (
                <div
                  key={`${entry.rank}-${entry.name}`}
                  className={`flex items-center gap-4 rounded-[1.25rem] border px-4 py-3 ${
                    entry.highlight
                      ? "border-[#ff4fa2]/20 bg-[#ff4fa2]/10"
                      : "border-white/8 bg-[#0d0d16]"
                  }`}
                >
                  <div className="w-6 font-mono text-sm text-white/42">
                    {entry.rank}
                  </div>
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-full text-sm font-semibold ${entry.tone}`}
                  >
                    {entry.initials}
                  </div>
                  <div className="flex-1">
                    <p className={entry.highlight ? "text-[#ff77b6]" : "text-white"}>
                      {entry.name}
                    </p>
                  </div>
                  <div className="font-mono text-sm text-white/55">{entry.xp}</div>
                </div>
              ))}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
