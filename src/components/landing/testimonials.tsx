import { testimonials } from "@/data/landing";
import { SectionHeading } from "@/components/landing/section-heading";

export function Testimonials() {
  return (
    <section className="border-y border-white/10 bg-white/[0.02] px-5 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Social proof"
          title="Developers who want less theory and more reps."
          align="center"
        />

        <div className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {testimonials.map((testimonial) => (
            <article
              key={testimonial.name}
              className="rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-7"
            >
              <p className="text-sm tracking-[0.3em] text-amber-300">★★★★★</p>
              <p className="mt-5 text-base leading-8 text-white/70">
                “{testimonial.quote}”
              </p>
              <div className="mt-8 flex items-center gap-4">
                <div
                  className={`flex h-11 w-11 items-center justify-center rounded-full text-sm font-semibold ${testimonial.tone}`}
                >
                  {testimonial.initials}
                </div>
                <div>
                  <p className="font-medium text-white">{testimonial.name}</p>
                  <p className="text-sm text-white/45">{testimonial.role}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
