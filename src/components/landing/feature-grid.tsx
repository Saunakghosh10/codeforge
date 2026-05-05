import { features } from "@/data/landing";
import { SectionHeading } from "@/components/landing/section-heading";

export function FeatureGrid() {
  return (
    <section id="features" className="border-y border-white/10 bg-white/[0.02] px-5 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Core product pillars"
          title="Everything on the page points back to the same thesis: you learn faster by writing code."
          description="The PRD makes that philosophy clear, so the landing page now reinforces it section by section with sharper hierarchy and a cleaner system."
        />

        <div className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <article
                key={feature.title}
                className="group rounded-[1.75rem] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.05),rgba(255,255,255,0.02))] p-7 transition duration-300 hover:-translate-y-1 hover:border-white/18"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#ff4fa2]/20 bg-[#ff4fa2]/10 text-[#ff77b6] transition duration-300 group-hover:scale-105">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-6 text-xl font-semibold tracking-[-0.03em] text-white">
                  {feature.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-white/62">
                  {feature.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
