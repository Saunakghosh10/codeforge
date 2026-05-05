import { ArrowUpRight } from "lucide-react";

import { languages } from "@/data/landing";
import { SectionHeading } from "@/components/landing/section-heading";

export function LanguageGrid() {
  return (
    <section id="journeys" className="border-y border-white/10 bg-white/[0.02] px-5 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Language journeys"
          title="Six paths, one product language."
          description="Each journey gets its own identity while still feeling like part of the same platform, which will matter once dashboards and authenticated flows come online."
        />

        <div className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {languages.map((language) => (
            <a
              key={language.name}
              href="#cta"
              className="group rounded-[1.75rem] border border-white/10 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.08),transparent_42%),linear-gradient(180deg,rgba(255,255,255,0.04),rgba(255,255,255,0.02))] p-7 transition duration-300 hover:-translate-y-1 hover:border-white/18"
            >
              <div className="flex items-center justify-between gap-4">
                <div className={`ring-1 ${language.iconClass} flex h-14 w-14 items-center justify-center rounded-2xl font-mono text-lg font-semibold`}>
                  {language.icon}
                </div>
                <div className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs uppercase tracking-[0.2em] text-white/50">
                  {language.badge}
                </div>
              </div>

              <div className="mt-6 flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-2xl font-semibold tracking-[-0.03em] text-white">
                    {language.name}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-white/62">
                    {language.description}
                  </p>
                </div>
                <ArrowUpRight className="mt-1 h-5 w-5 text-white/35 transition duration-200 group-hover:text-white" />
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {language.tags.map((tag) => (
                  <span
                    key={`${language.name}-${tag}`}
                    className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs text-white/52"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-6">
                <div className="flex items-center justify-between text-sm text-white/40">
                  <span>Progress demo</span>
                  <span>0%</span>
                </div>
                <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/8">
                  <div className="h-full w-0 rounded-full bg-[linear-gradient(90deg,#ff4fa2,#ff8cc1)]" />
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
