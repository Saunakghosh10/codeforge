export const pricingHero = {
  badge: "Simple, honest pricing",
  title: "Invest in your skills.\nNot in a subscription treadmill.",
  subtitle:
    "Start free with full Chapter 1 access across all 6 languages. Upgrade when you want to go deeper. Cancel anytime.",
} as const;

export const pricingTiers = {
  annual: {
    premiumPrice: "$8.25",
    premiumBilling: "Billed $99/year · Save 45%",
  },
  monthly: {
    premiumPrice: "$14.99",
    premiumBilling: "Billed monthly · Cancel anytime",
  },
} as const;

export const pricingCards = [
  {
    name: "Free",
    price: "$0",
    period: "/ forever",
    billed: "",
    description:
      "Everything you need to try CodeForge. Chapter 1 of all 6 languages, no time limit, no card required.",
    cta: "Get started free",
    href: "/sign-up",
    featured: false,
    features: [
      { included: true, label: "Chapter 1 of all 6 languages", emphasis: false, muted: false },
      { included: true, label: "20 AI chat messages per day", emphasis: false, muted: false },
      { included: true, label: "Playground (no save)", emphasis: false, muted: false },
      { included: true, label: "Progress tracking", emphasis: false, muted: false },
      { included: true, label: "Public profile", emphasis: false, muted: false },
      { included: false, label: "Daily challenges", emphasis: false, muted: true },
      { included: false, label: "Leaderboard ranking", emphasis: false, muted: true },
      { included: false, label: "Streak freezes", emphasis: false, muted: true },
      { included: false, label: "Saved snippets", emphasis: false, muted: true },
    ],
  },
  {
    name: "Premium",
    price: "$8.25",
    period: "/ month",
    billed: "Billed $99/year · Save 45%",
    description:
      "Full access to every exercise, unlimited AI, and all the features that keep you consistent.",
    cta: "Start Premium",
    href: "/sign-up",
    featured: true,
    features: [
      { included: true, label: "All 6 languages · all chapters", emphasis: true, muted: false },
      { included: true, label: "Unlimited AI chat", emphasis: false, muted: false },
      { included: true, label: "Daily challenges (+100 XP each)", emphasis: false, muted: false },
      { included: true, label: "Leaderboard ranking", emphasis: false, muted: false },
      { included: true, label: "2 streak freezes per month", emphasis: false, muted: false },
      { included: true, label: "Unlimited playground saves", emphasis: false, muted: false },
      { included: true, label: "Submission history download", emphasis: false, muted: false },
      { included: true, label: "Priority support", emphasis: false, muted: false },
    ],
  },
  {
    name: "Lifetime",
    price: "$249",
    period: "one-time",
    billed: "Pay once. Own it forever.",
    description:
      "All future languages included. Never pay again. For developers who are serious about learning.",
    cta: "Get Lifetime Access",
    href: "/sign-up",
    featured: false,
    features: [
      { included: true, label: "Everything in Premium", emphasis: true, muted: false },
      { included: true, label: "All future languages (Java, Zig...)", emphasis: false, muted: false },
      { included: true, label: "Early access to new features", emphasis: false, muted: false },
      { included: true, label: "Exclusive Founder badge", emphasis: false, muted: false },
      { included: true, label: "Private Slack community", emphasis: false, muted: false },
      { included: true, label: "Human code review (beta)", emphasis: false, muted: false },
      { included: true, label: "No subscription, ever", emphasis: false, muted: false },
    ],
  },
] as const;

export const pricingComparisonSections = [
  {
    title: "Content Access",
    rows: [
      { label: "Languages available", free: "All 6", premium: "All 6", lifetime: "All 6+", premiumFeatured: true },
      { label: "Chapters per language", free: "Ch.1 only", premium: "All 10", lifetime: "All 10", premiumFeatured: true },
      { label: "Total exercises", free: "~90", premium: "870+", lifetime: "870++", premiumFeatured: true },
      { label: "Future languages", free: "—", premium: "—", lifetime: "yes", premiumFeatured: true },
    ],
  },
  {
    title: "AI & Tools",
    rows: [
      { label: "AI chat per day", free: "20 msgs", premium: "Unlimited", lifetime: "Unlimited", premiumFeatured: true },
      { label: "Playground", free: "yes", premium: "yes", lifetime: "yes", premiumFeatured: true },
      { label: "Save playground snippets", free: "4 max", premium: "Unlimited", lifetime: "Unlimited", premiumFeatured: true },
      { label: "Submission history", free: "yes", premium: "yes", lifetime: "yes", premiumFeatured: true },
    ],
  },
  {
    title: "Gamification",
    rows: [
      { label: "XP & levels", free: "yes", premium: "yes", lifetime: "yes", premiumFeatured: true },
      { label: "Daily challenges", free: "—", premium: "yes", lifetime: "yes", premiumFeatured: true },
      { label: "Leaderboard ranking", free: "—", premium: "yes", lifetime: "yes", premiumFeatured: true },
      { label: "Streak freezes", free: "—", premium: "2/month", lifetime: "2/month", premiumFeatured: true },
    ],
  },
  {
    title: "Exclusive",
    rows: [
      { label: "Founder badge", free: "—", premium: "—", lifetime: "yes", premiumFeatured: true },
      { label: "Private Slack community", free: "—", premium: "—", lifetime: "yes", premiumFeatured: true },
      { label: "Human code review", free: "—", premium: "—", lifetime: "Beta access", premiumFeatured: true },
    ],
  },
] as const;

export const pricingFaqs = [
  {
    question: "Is the free plan really free forever?",
    answer:
      "Yes. Chapter 1 of every language stays free with no time limit. No credit card, no trial period, no bait-and-switch. You get full Chapter 1 exercises, AI chat (20 messages/day), and the playground indefinitely.",
  },
  {
    question: "Can I cancel Premium at any time?",
    answer:
      "Absolutely. Cancel from Settings anytime — your access continues until the end of your billing cycle. No questions, no dark patterns. Your progress and code history are never deleted.",
  },
  {
    question: "What is the student discount?",
    answer:
      "Students get 30% off Premium with a verified .edu email address. That's $10.49/month or $69/year. Applies automatically at checkout.",
  },
  {
    question: "What happens if I miss a day on Premium?",
    answer:
      "You get 2 streak freezes per month on Premium. They apply automatically when you miss a day — protecting your streak without any action on your part. On the free plan, missed days break your streak.",
  },
  {
    question: "Does Lifetime include new languages?",
    answer:
      "Yes. Lifetime plan holders get early access to every new language added to CodeForge at no extra cost. Java, Zig, Kotlin — all included the moment they launch.",
  },
  {
    question: "Is there a team or company plan?",
    answer:
      "We're working on it. For teams of 5+, email us at teams@codeforge.dev and we'll set up a custom arrangement while the formal plan is in development.",
  },
] as const;
