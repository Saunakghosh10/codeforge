import { ArrowRight, CheckCircle2, Play } from "lucide-react";

import { languagePills } from "@/data/landing";
import { ButtonLink } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="relative overflow-hidden px-5 pb-20 pt-18 sm:px-6 lg:px-8 lg:pb-24 lg:pt-24">
      <div className="absolute inset-x-0 top-[-14rem] h-[36rem] bg-[radial-gradient(circle_at_top,_rgba(255,79,162,0.26),_transparent_60%)]" />
      <div className="absolute left-1/2 top-20 h-72 w-72 -translate-x-1/2 rounded-full bg-[#ff4fa2]/12 blur-[140px]" />
      <div className="absolute inset-0 opacity-[0.14] [background-image:linear-gradient(rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.08)_1px,transparent_1px)] [background-size:72px_72px]" />

      <div className="relative mx-auto grid max-w-7xl gap-16 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-[#ff4fa2]/25 bg-[#ff4fa2]/10 px-4 py-2 text-xs font-medium uppercase tracking-[0.22em] text-[#ff77b6]">
            <span className="h-2 w-2 rounded-full bg-[#ff4fa2]" />
            Dark-mode-first code learning platform
          </div>

          <h1 className="mt-8 max-w-4xl font-[family:var(--font-heading)] text-5xl font-semibold leading-[0.95] tracking-[-0.06em] text-white sm:text-6xl lg:text-8xl">
            Write your first{" "}
            <span className="bg-[linear-gradient(135deg,#ffffff_0%,#ff4fa2_60%,#ff9bcb_100%)] bg-clip-text text-transparent">
              10,000 lines
            </span>{" "}
            with an AI mentor that actually teaches.
          </h1>

          <p className="mt-8 max-w-2xl text-lg leading-8 text-white/66 sm:text-xl">
            CodeForge teaches C++, Python, JavaScript, TypeScript, Go, and Rust
            through guided exercises, fast feedback loops, and an interface that
            feels closer to a premium dev tool than a lecture platform.
          </p>

          <div className="mt-10 flex flex-wrap gap-3">
            <ButtonLink href="/sign-up" size="lg">
              Get started free
              <ArrowRight className="h-4 w-4" />
            </ButtonLink>
            <ButtonLink href="#preview" variant="secondary" size="lg">
              <Play className="h-4 w-4 fill-current" />
              See the workflow
            </ButtonLink>
          </div>

          <p className="mt-5 text-sm text-white/42">
            Already have an account?{" "}
            <ButtonLink
              href="/sign-in"
              variant="ghost"
              className="h-auto border-none px-0 py-0 text-sm font-medium text-[#ff77b6] hover:text-white"
            >
              Sign in
            </ButtonLink>
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-4 text-sm text-white/45">
            <span className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-300" />
              No credit card required
            </span>
            <span className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-300" />
              Chapter 1 free forever
            </span>
          </div>

          <div className="mt-12 flex flex-wrap gap-3">
            {languagePills.map((language) => (
              <div
                key={language.name}
                className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-white/70 backdrop-blur"
              >
                <span className={`h-2.5 w-2.5 rounded-full ${language.color}`} />
                {language.name}
              </div>
            ))}
          </div>
        </div>

        <div className="relative">
          <div className="absolute -left-8 top-10 hidden h-40 w-40 rounded-full bg-sky-400/10 blur-3xl lg:block" />
          <div className="absolute -right-4 bottom-0 hidden h-48 w-48 rounded-full bg-[#ff4fa2]/14 blur-3xl lg:block" />

          <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[linear-gradient(180deg,rgba(24,24,36,0.96),rgba(10,10,16,0.96))] p-5 shadow-[0_40px_100px_rgba(0,0,0,0.45)]">
            <div className="flex items-center justify-between border-b border-white/8 pb-4">
              <div className="flex gap-2">
                <span className="h-3 w-3 rounded-full bg-[#ff6b6b]" />
                <span className="h-3 w-3 rounded-full bg-[#ffd166]" />
                <span className="h-3 w-3 rounded-full bg-[#06d6a0]" />
              </div>
              <div className="rounded-full border border-[#ff4fa2]/20 bg-[#ff4fa2]/10 px-3 py-1 text-[11px] uppercase tracking-[0.2em] text-[#ff77b6]">
                Live learning loop
              </div>
            </div>

            <div className="grid gap-4 pt-5 sm:grid-cols-[1fr_0.9fr]">
              <div className="rounded-[1.5rem] border border-white/8 bg-[#0d0d16] p-5">
                <p className="text-xs uppercase tracking-[0.25em] text-[#ff77b6]">
                  TypeScript Journey
                </p>
                <h3 className="mt-3 text-2xl font-semibold text-white">
                  Functions and return types
                </h3>
                <p className="mt-4 text-sm leading-7 text-white/60">
                  Write a `formatScore` helper that returns a typed string for the
                  user&apos;s dashboard card. Pass all tests without mutating the input.
                </p>
                <div className="mt-6 rounded-2xl border border-white/8 bg-white/[0.03] p-4 font-mono text-sm leading-7 text-white/72">
                  <div>
                    <span className="text-[#ff77b6]">type</span>{" "}
                    <span className="text-sky-300">Player</span> = {"{"} name:
                    string; score: number {"}"}
                  </div>
                  <div className="mt-3">
                    <span className="text-[#ff77b6]">export function</span>{" "}
                    formatScore(player: Player) {"{"}
                  </div>
                  <div className="pl-5 text-white/45">
                    {"// return `Ava scored 120 XP`"}
                  </div>
                  <div>{"}"}</div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="rounded-[1.5rem] border border-white/8 bg-white/[0.03] p-4">
                  <p className="text-xs uppercase tracking-[0.25em] text-white/40">
                    AI mentor
                  </p>
                  <div className="mt-4 space-y-3 text-sm leading-7">
                    <div className="rounded-2xl border border-white/8 bg-[#0d0d16] px-4 py-3 text-white/75">
                      You already typed the parameter correctly. Focus on the
                      string shape the test expects.
                    </div>
                    <div className="rounded-2xl border border-[#ff4fa2]/20 bg-[#ff4fa2]/10 px-4 py-3 text-white">
                      Hint: use a template literal and keep the function pure.
                    </div>
                  </div>
                </div>

                <div className="rounded-[1.5rem] border border-white/8 bg-white/[0.03] p-4">
                  <div className="flex items-center justify-between text-sm text-white/55">
                    <span>Lesson progress</span>
                    <span>7 / 10</span>
                  </div>
                  <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/8">
                    <div className="h-full w-[70%] rounded-full bg-[linear-gradient(90deg,#ff4fa2,#ff8cc1)]" />
                  </div>
                  <div className="mt-5 grid grid-cols-2 gap-3 text-sm">
                    <div className="rounded-2xl border border-white/8 bg-[#0d0d16] p-4">
                      <p className="text-white/45">Streak</p>
                      <p className="mt-2 text-2xl font-semibold text-white">14 days</p>
                    </div>
                    <div className="rounded-2xl border border-white/8 bg-[#0d0d16] p-4">
                      <p className="text-white/45">XP this week</p>
                      <p className="mt-2 text-2xl font-semibold text-white">1,240</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
