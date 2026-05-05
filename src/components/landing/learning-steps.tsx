import { steps } from "@/data/landing";
import { SectionHeading } from "@/components/landing/section-heading";

export function LearningSteps() {
  return (
    <section className="px-5 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Core loop"
          title="A simple flow that keeps users moving instead of stalling."
          description="The platform lives or dies on momentum. These steps make the product loop legible to new visitors in seconds."
        />

        <div className="mt-14 grid overflow-hidden rounded-[2rem] border border-white/10 lg:grid-cols-4">
          {steps.map((step, index) => (
            <article
              key={step.step}
              className="border-white/10 bg-white/[0.03] p-8 lg:border-r last:border-r-0"
            >
              <p className="font-mono text-5xl font-semibold tracking-[-0.05em] text-[#ff4fa2]/30">
                {step.step}
              </p>
              <h3 className="mt-5 text-xl font-semibold text-white">{step.title}</h3>
              <p className="mt-3 text-sm leading-7 text-white/60">{step.description}</p>
              {index !== steps.length - 1 ? (
                <div className="mt-8 hidden h-px w-full bg-[linear-gradient(90deg,rgba(255,79,162,0.35),transparent)] lg:block" />
              ) : null}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
