"use client";

import { Check, X } from "lucide-react";
import { useState } from "react";

import { pricingCards, pricingTiers } from "@/data/landing";
import { SectionHeading } from "@/components/landing/section-heading";
import { ButtonLink } from "@/components/ui/button";

export function Pricing() {
  const [annual, setAnnual] = useState(true);

  const premiumTier = annual ? pricingTiers.annual : pricingTiers.monthly;

  return (
    <section id="pricing" className="px-5 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Pricing"
          title="Simple, honest pricing."
          description="Start free, go deeper when you want everything. The pricing section stays close to the original HTML but gets a more refined layout and interaction model."
          align="center"
        />

        <div className="mt-10 flex items-center justify-center gap-4 text-sm text-white/60">
          <span>Monthly</span>
          <button
            type="button"
            aria-pressed={annual}
            onClick={() => setAnnual((current) => !current)}
            className={`relative h-8 w-16 rounded-full border transition ${
              annual
                ? "border-[#ff4fa2] bg-[#ff4fa2]"
                : "border-white/12 bg-white/10"
            }`}
          >
            <span
              className={`absolute top-1 h-6 w-6 rounded-full bg-white transition ${
                annual ? "left-9" : "left-1"
              }`}
            />
          </button>
          <span>Annual</span>
          <span className="rounded-full border border-emerald-300/20 bg-emerald-300/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-emerald-300">
            Save 45%
          </span>
        </div>

        <div className="mt-14 grid gap-5 xl:grid-cols-3">
          {pricingCards.map((card) => {
            const isPremium = card.name === "Premium";
            const displayPrice = isPremium ? premiumTier.premiumPrice : card.price;
            const displayPeriod = isPremium ? premiumTier.premiumPeriod : card.period;
            const displayDescription = isPremium
              ? premiumTier.premiumDescription
              : card.description;

            return (
              <article
                key={card.name}
                className={`relative rounded-[2rem] border p-8 ${
                  card.featured
                    ? "border-[#ff4fa2]/45 bg-[linear-gradient(180deg,rgba(255,79,162,0.12),rgba(255,255,255,0.04))] shadow-[0_26px_80px_rgba(255,79,162,0.18)]"
                    : "border-white/10 bg-white/[0.03]"
                }`}
              >
                {card.featured ? (
                  <div className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#ff4fa2] px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-white">
                    Most popular
                  </div>
                ) : null}

                <p className="text-xs uppercase tracking-[0.25em] text-white/45">
                  {card.name}
                </p>
                <div className="mt-5 flex items-end gap-2">
                  <span className="text-5xl font-semibold tracking-[-0.05em] text-white">
                    {displayPrice}
                  </span>
                  <span className="pb-1 text-white/55">{displayPeriod}</span>
                </div>
                <p className="mt-4 text-sm leading-7 text-white/62">
                  {displayDescription}
                </p>

                <div className="my-7 h-px bg-white/10" />

                <ul className="space-y-4">
                  {card.features.map((feature) => (
                    <li
                      key={`${card.name}-${feature.label}`}
                      className="flex items-start gap-3 text-sm leading-7 text-white/70"
                    >
                      <span
                        className={`mt-1 flex h-5 w-5 items-center justify-center rounded-full ${
                          feature.included
                            ? "bg-emerald-300/15 text-emerald-300"
                            : "bg-white/8 text-white/35"
                        }`}
                      >
                        {feature.included ? (
                          <Check className="h-3.5 w-3.5" />
                        ) : (
                          <X className="h-3.5 w-3.5" />
                        )}
                      </span>
                      <span>{feature.label}</span>
                    </li>
                  ))}
                </ul>

                <ButtonLink
                  href="#cta"
                  variant={card.featured ? "primary" : "secondary"}
                  className="mt-8 w-full"
                >
                  {card.cta}
                </ButtonLink>
              </article>
            );
          })}
        </div>

        <p className="mt-8 text-center text-sm text-white/38">
          Student discount available with a verified academic email.
        </p>
      </div>
    </section>
  );
}
