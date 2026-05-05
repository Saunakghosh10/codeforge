"use client";

import Link from "next/link";
import { Check, ChevronDown, X } from "lucide-react";
import { useState } from "react";

import {
  pricingCards,
  pricingComparisonSections,
  pricingFaqs,
  pricingHero,
  pricingTiers,
} from "@/data/pricing";
import { ButtonLink } from "@/components/ui/button";
import { cn } from "@/lib/utils";

function ComparisonValue({ value }: { value: string }) {
  if (value === "yes") {
    return <span className="text-base text-emerald-300">✓</span>;
  }

  if (value === "—") {
    return <span className="text-sm text-white/25">—</span>;
  }

  return <span className="font-mono text-[13px] font-medium text-white">{value}</span>;
}

export function PricingPageContent() {
  const [annual, setAnnual] = useState(true);
  const [openFaq, setOpenFaq] = useState(0);

  const premiumTier = annual ? pricingTiers.annual : pricingTiers.monthly;

  return (
    <main className="px-5 pb-20 pt-28 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1100px]">
        <section className="mb-14 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#ff4fa2]/25 bg-[#ff4fa2]/10 px-4 py-2 text-sm font-medium text-[#ff77b6]">
            <span>⚡</span>
            {pricingHero.badge}
          </div>
          <h1 className="mt-6 font-[family:var(--font-heading)] text-[clamp(2.2rem,5vw,4rem)] font-semibold leading-[1.02] tracking-[-0.06em] text-white">
            <span className="block">Invest in your skills.</span>
            <span className="block">
              Not in a <span className="text-[#ff4fa2]">subscription treadmill.</span>
            </span>
          </h1>
          <p className="mx-auto mt-5 max-w-[560px] text-base leading-8 text-white/58 sm:text-lg">
            {pricingHero.subtitle}
          </p>

          <div className="mt-10 flex items-center justify-center gap-3 text-sm text-white/55">
            <span>Monthly</span>
            <button
              type="button"
              aria-pressed={annual}
              onClick={() => setAnnual((current) => !current)}
              className={cn(
                "relative h-[26px] w-12 rounded-full transition",
                annual ? "bg-[#ff4fa2]" : "bg-[#232335]",
              )}
            >
              <span
                className={cn(
                  "absolute top-[3px] h-5 w-5 rounded-full bg-white shadow-[0_1px_4px_rgba(0,0,0,0.35)] transition",
                  annual ? "left-[25px]" : "left-[3px]",
                )}
              />
            </button>
            <span>Annual</span>
            <span className="rounded-full border border-emerald-300/20 bg-emerald-300/10 px-3 py-1 text-xs font-bold text-emerald-300">
              Save 45%
            </span>
          </div>
        </section>

        <section className="grid gap-5 lg:grid-cols-3">
          {pricingCards.map((card) => {
            const isPremium = card.name === "Premium";
            const amount = isPremium ? premiumTier.premiumPrice : card.price;
            const billed = isPremium ? premiumTier.premiumBilling : card.billed;

            return (
              <article
                key={card.name}
                className={cn(
                  "relative rounded-[2rem] border p-8 transition",
                  card.featured
                    ? "border-[#ff4fa2]/55 bg-[linear-gradient(180deg,rgba(255,79,162,0.08),rgba(19,19,31,1)_24%)] shadow-[0_30px_90px_rgba(255,79,162,0.18)]"
                    : "border-white/10 bg-white/[0.03]",
                )}
              >
                {card.featured ? (
                  <div className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#ff4fa2] px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-white">
                    Most Popular
                  </div>
                ) : null}

                <p
                  className={cn(
                    "text-xs font-bold uppercase tracking-[0.18em] text-white/28",
                    card.featured && "text-[#ff77b6]",
                  )}
                >
                  {card.name}
                </p>

                <div className="mt-4 flex items-end gap-1.5">
                  <span className="text-[52px] font-semibold leading-none tracking-[-0.06em] text-white">
                    {amount}
                  </span>
                  <span className="pb-1 text-[15px] text-white/55">{card.period}</span>
                </div>

                <p
                  className={cn(
                    "mt-2 min-h-[18px] text-xs",
                    billed ? "text-white/45" : "text-transparent",
                    card.name === "Lifetime" && "text-emerald-300",
                  )}
                >
                  {billed || "placeholder"}
                </p>

                <p className="mt-3 text-sm leading-7 text-white/58">{card.description}</p>

                <ButtonLink
                  href={card.href}
                  variant={card.featured ? "primary" : "secondary"}
                  className="mt-7 w-full"
                >
                  {card.cta}
                </ButtonLink>

                <div className="my-6 h-px bg-white/10" />

                <ul className="space-y-3">
                  {card.features.map((feature) => (
                    <li
                      key={`${card.name}-${feature.label}`}
                      className="flex items-start gap-3 text-sm leading-7"
                    >
                      <span
                        className={cn(
                          "mt-1 flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full border text-[10px]",
                          feature.included
                            ? "border-emerald-300/20 bg-emerald-300/12 text-emerald-300"
                            : "border-white/10 bg-white/[0.04] text-white/30",
                        )}
                      >
                        {feature.included ? (
                          <Check className="h-3 w-3" />
                        ) : (
                          <X className="h-3 w-3" />
                        )}
                      </span>
                      <span
                        className={cn(
                          feature.muted ? "text-white/28" : "text-white/62",
                          feature.emphasis && "font-semibold text-white",
                        )}
                      >
                        {feature.label}
                      </span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </section>

        <section className="mt-16">
          <h2 className="text-center text-2xl font-semibold tracking-[-0.04em] text-white">
            Full feature comparison
          </h2>

          <div className="mt-6 overflow-x-auto rounded-[2rem] border border-white/10 bg-white/[0.03]">
            <div className="min-w-[760px]">
              <div className="grid grid-cols-[1fr_140px_140px_140px] border-b border-white/10 bg-[#161625]">
                <div className="px-5 py-4 text-sm font-semibold text-white">Feature</div>
                <div className="px-5 py-4 text-center text-[13px] font-bold text-white">Free</div>
                <div className="relative bg-[#ff4fa2]/[0.03] px-5 py-4 text-center text-[13px] font-bold text-[#ff77b6]">
                  Premium
                  <span className="absolute inset-x-0 bottom-0 h-0.5 bg-[#ff4fa2]" />
                </div>
                <div className="px-5 py-4 text-center text-[13px] font-bold text-white">
                  Lifetime
                </div>
              </div>

              {pricingComparisonSections.map((section) => (
                <div key={section.title}>
                  <div className="border-t border-white/10 bg-[#161625] px-5 py-2.5 text-[11px] font-bold uppercase tracking-[0.14em] text-white/28 first:border-t-0">
                    {section.title}
                  </div>
                  {section.rows.map((row) => (
                    <div
                      key={`${section.title}-${row.label}`}
                      className="grid grid-cols-[1fr_140px_140px_140px] border-t border-white/10"
                    >
                      <div className="flex items-center px-5 py-3.5 text-[13px] text-white">
                        {row.label}
                      </div>
                      <div className="flex items-center justify-center px-5 py-3.5 text-[13px] text-white/60">
                        <ComparisonValue value={row.free} />
                      </div>
                      <div className="flex items-center justify-center bg-[#ff4fa2]/[0.03] px-5 py-3.5 text-[13px] text-white/60">
                        <ComparisonValue value={row.premium} />
                      </div>
                      <div className="flex items-center justify-center px-5 py-3.5 text-[13px] text-white/60">
                        <ComparisonValue value={row.lifetime} />
                      </div>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto mt-16 max-w-[720px]">
          <h2 className="text-center text-3xl font-semibold tracking-[-0.05em] text-white">
            Pricing questions
          </h2>

          <div className="mt-7 space-y-3">
            {pricingFaqs.map((item, index) => {
              const open = openFaq === index;

              return (
                <div
                  key={item.question}
                  className={cn(
                    "overflow-hidden rounded-[1.4rem] border border-white/10 bg-white/[0.03]",
                    open && "border-white/15",
                  )}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq((current) => (current === index ? -1 : index))}
                    className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left text-[15px] font-medium text-white transition hover:bg-white/[0.03]"
                  >
                    <span>{item.question}</span>
                    <ChevronDown
                      className={cn(
                        "h-4 w-4 shrink-0 text-white/35 transition",
                        open && "rotate-180",
                      )}
                    />
                  </button>
                  <div
                    className={cn(
                      "grid transition-[grid-template-rows] duration-300",
                      open ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                    )}
                  >
                    <div className="overflow-hidden">
                      <p className="px-5 pb-5 text-sm leading-7 text-white/58">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="mt-16 rounded-[2rem] border border-white/10 bg-white/[0.03] px-6 py-14 text-center sm:px-10">
          <h2 className="font-[family:var(--font-heading)] text-4xl font-semibold tracking-[-0.05em] text-white">
            Start learning for free today.
          </h2>
          <p className="mt-4 text-base text-white/58">No credit card. No trial period. Just code.</p>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <ButtonLink href="/sign-up" size="lg">
              Start for free
            </ButtonLink>
            <ButtonLink href="/" variant="secondary" size="lg">
              See how it works
            </ButtonLink>
          </div>

          <p className="mt-5 text-sm text-white/32">
            Student?{" "}
            <Link href="/sign-up" className="text-[#ff77b6] transition hover:text-[#ff9bc9]">
              Get 30% off
            </Link>{" "}
            with your .edu email
          </p>
        </section>
      </div>
    </main>
  );
}
