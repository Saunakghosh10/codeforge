import {
  Binary,
  BookMarked,
  BrainCircuit,
  Code2,
  Flame,
  Gauge,
  Gem,
  Infinity,
  Languages,
  Medal,
  Orbit,
  Puzzle,
  Sparkles,
  Trophy,
} from "lucide-react";

export const navLinks = [
  { href: "#preview", label: "Preview" },
  { href: "#features", label: "Features" },
  { href: "#journeys", label: "Journeys" },
  { href: "/pricing", label: "Pricing" },
  { href: "#faq", label: "FAQ" },
] as const;

export const stats = [
  { value: "6", suffix: " languages", label: "Structured learning paths" },
  { value: "870", suffix: "+ problems", label: "Guided exercises planned" },
  { value: "24", suffix: "/7", label: "AI mentorship loop" },
  { value: "10,000", suffix: " lines", label: "North star learning goal" },
] as const;

export const languagePills = [
  { name: "C++", color: "bg-sky-400" },
  { name: "Python", color: "bg-amber-300" },
  { name: "JavaScript", color: "bg-yellow-300" },
  { name: "TypeScript", color: "bg-blue-400" },
  { name: "Go", color: "bg-cyan-300" },
  { name: "Rust", color: "bg-rose-300" },
] as const;

export const features = [
  {
    icon: BrainCircuit,
    title: "AI mentor inside every exercise",
    description:
      "Hints, debugging help, concept explanations, and post-solution reviews that stay contextual to the exact problem.",
  },
  {
    icon: Code2,
    title: "Practice-first, never lecture-first",
    description:
      "Short lessons, then code immediately. Every chapter is built around writing, testing, fixing, and learning by doing.",
  },
  {
    icon: Languages,
    title: "Six serious languages, one system",
    description:
      "C++, Python, JavaScript, TypeScript, Go, and Rust live in one product with a shared learning model and unified progress.",
  },
  {
    icon: Trophy,
    title: "Gamification that reinforces habit",
    description:
      "XP, streaks, challenges, badges, and leaderboards give the platform a heartbeat without turning it into a gimmick.",
  },
  {
    icon: BookMarked,
    title: "Save, revisit, compare, repeat",
    description:
      "Bookmarks, history, notes, and snippet saving make the product useful after the first pass through an exercise.",
  },
  {
    icon: Orbit,
    title: "Built to expand beyond the landing page",
    description:
      "The structure supports future journeys, dashboards, billing, playgrounds, and authenticated app surfaces cleanly.",
  },
] as const;

export const steps = [
  {
    step: "01",
    title: "Read the lesson",
    description: "A tight explanation sets up one idea at a time with a small code example and concrete objective.",
  },
  {
    step: "02",
    title: "Write real code",
    description: "The in-browser editor is the center of the experience, not a side quest after passive content.",
  },
  {
    step: "03",
    title: "Run and test",
    description: "Immediate output and checks create a quick feedback loop that helps the concept actually stick.",
  },
  {
    step: "04",
    title: "Level up with AI",
    description: "Ask for hints, debugging help, or a review once you pass. The assistant teaches without taking over.",
  },
] as const;

export const languages = [
  {
    name: "C++",
    badge: "150 exercises",
    icon: "C++",
    description: "Master memory, STL, and modern systems fundamentals through hands-on exercises.",
    tags: ["Pointers", "OOP", "STL", "RAII", "+6 more"],
    iconClass: "bg-sky-400/20 text-sky-200 ring-sky-300/30",
  },
  {
    name: "Python",
    badge: "150 exercises",
    icon: "Py",
    description: "Build fluency in syntax, data structures, scripting, and practical problem solving fast.",
    tags: ["Lists", "Dicts", "Classes", "Files", "+6 more"],
    iconClass: "bg-amber-300/20 text-amber-100 ring-amber-200/30",
  },
  {
    name: "JavaScript",
    badge: "150 exercises",
    icon: "JS",
    description: "Learn the language deeply before frameworks with exercises around functions, arrays, and async flow.",
    tags: ["Closures", "Objects", "Async", "ESNext", "+6 more"],
    iconClass: "bg-yellow-300/20 text-yellow-100 ring-yellow-200/30",
  },
  {
    name: "TypeScript",
    badge: "120 exercises",
    icon: "TS",
    description: "Move from basic types to generics and advanced patterns with production-minded examples.",
    tags: ["Types", "Generics", "Utilities", "APIs", "+4 more"],
    iconClass: "bg-blue-400/20 text-blue-100 ring-blue-200/30",
  },
  {
    name: "Go",
    badge: "150 exercises",
    icon: "Go",
    description: "Get productive with idiomatic Go, from zero values and interfaces to concurrency primitives.",
    tags: ["Slices", "Structs", "Interfaces", "Goroutines", "+6 more"],
    iconClass: "bg-cyan-300/20 text-cyan-100 ring-cyan-200/30",
  },
  {
    name: "Rust",
    badge: "150 exercises",
    icon: "Rs",
    description: "Tackle ownership, traits, iterators, and error handling with a guided progression that feels humane.",
    tags: ["Ownership", "Enums", "Traits", "Errors", "+6 more"],
    iconClass: "bg-rose-300/20 text-rose-100 ring-rose-200/30",
  },
] as const;

export const badges = [
  { icon: Binary, label: "Bitsmith" },
  { icon: Flame, label: "On Fire" },
  { icon: Medal, label: "Finisher" },
  { icon: Gem, label: "Diamond" },
  { icon: Puzzle, label: "Debugger" },
  { icon: Gauge, label: "Speed Run" },
  { icon: Sparkles, label: "Clean Pass" },
  { icon: Infinity, label: "Deep Work" },
] as const;

export const leaderboard = [
  { rank: "1", name: "alex_k", xp: "4,820 XP", initials: "AK", tone: "text-amber-300 bg-amber-300/15", highlight: false },
  { rank: "2", name: "mira_r", xp: "3,990 XP", initials: "MR", tone: "text-slate-300 bg-slate-300/15", highlight: false },
  { rank: "3", name: "js_dev99", xp: "3,450 XP", initials: "JS", tone: "text-orange-300 bg-orange-300/15", highlight: false },
  { rank: "12", name: "you", xp: "1,240 XP", initials: "YO", tone: "text-[#ff4fa2] bg-[#ff4fa2]/15", highlight: true },
] as const;

export const testimonials = [
  {
    quote:
      "CodeForge is the first product that made me feel like I was actually learning by shipping tiny wins instead of reading forever.",
    name: "Rahul K.",
    role: "Backend developer, Bangalore",
    initials: "RK",
    tone: "bg-sky-400/20 text-sky-100",
  },
  {
    quote:
      "I needed to pick up Go quickly for work. Three chapters in, I already felt more productive than after a week of tutorials.",
    name: "Sarah M.",
    role: "Platform engineer, Berlin",
    initials: "SM",
    tone: "bg-cyan-300/20 text-cyan-100",
  },
  {
    quote:
      "The Rust journey makes ownership much less abstract because you fight through it in code and get nudged at the right moments.",
    name: "Jake P.",
    role: "CS student, Toronto",
    initials: "JP",
    tone: "bg-rose-300/20 text-rose-100",
  },
] as const;

export const pricingTiers = {
  monthly: {
    premiumPrice: "$14.99",
    premiumPeriod: "/ month",
    premiumDescription: "Billed monthly. Cancel anytime. Full access to every language and platform feature.",
  },
  annual: {
    premiumPrice: "$8.25",
    premiumPeriod: "/ month",
    premiumDescription: "Billed $99 yearly. Save 45% versus monthly while keeping full access to the platform.",
  },
} as const;

export const pricingCards = [
  {
    name: "Free",
    price: "$0",
    period: "/ forever",
    description: "Full Chapter 1 access across all six languages, no card required.",
    cta: "Get started free",
    featured: false,
    features: [
      { included: true, label: "Chapter 1 of all 6 languages" },
      { included: true, label: "20 AI messages per day" },
      { included: true, label: "Playground without saves" },
      { included: true, label: "Progress tracking" },
      { included: false, label: "Daily challenges" },
      { included: false, label: "Leaderboard ranking" },
    ],
  },
  {
    name: "Premium",
    price: "$14.99",
    period: "/ month",
    description: "Everything on the platform, tuned for learners who want consistent momentum.",
    cta: "Start Premium",
    featured: true,
    features: [
      { included: true, label: "All 6 languages and every chapter" },
      { included: true, label: "Unlimited AI chat" },
      { included: true, label: "Daily challenges with bonus XP" },
      { included: true, label: "Leaderboard ranking" },
      { included: true, label: "2 streak freezes per month" },
      { included: true, label: "Saved playground snippets" },
    ],
  },
  {
    name: "Lifetime",
    price: "$249",
    period: "one-time",
    description: "One purchase, all future languages, and founder-style perks.",
    cta: "Get lifetime access",
    featured: false,
    features: [
      { included: true, label: "Everything in Premium" },
      { included: true, label: "All future languages" },
      { included: true, label: "Early feature access" },
      { included: true, label: "Exclusive founder badge" },
      { included: true, label: "No subscription, ever" },
      { included: true, label: "Private community access" },
    ],
  },
] as const;

export const faqs = [
  {
    question: "How is this different from LeetCode?",
    answer:
      "LeetCode is optimized for interview problem drilling. CodeForge is designed to teach a language from zero through structured journeys, short lessons, and contextual AI guidance.",
  },
  {
    question: "Do I need prior programming experience?",
    answer:
      "No. Each journey starts with fundamentals, and the product is also useful for developers switching languages who want a faster path to practical fluency.",
  },
  {
    question: "How does code execution stay safe?",
    answer:
      "The PRD assumes isolated per-language sandboxes with strict limits, short timeouts, and no network access, so user code runs inside controlled environments.",
  },
  {
    question: "Will the AI just solve the exercise for me?",
    answer:
      "The assistant is meant to teach. It nudges first, explains concepts, and becomes more direct only after repeated struggle, so the user still does the learning work.",
  },
  {
    question: "Can I cancel my subscription anytime?",
    answer:
      "Yes. The pricing model is simple, cancel-anytime, and intentionally avoids dark patterns.",
  },
  {
    question: "Will more languages be added later?",
    answer:
      "Yes. The roadmap in the PRD calls out expansion over time, and the app structure here leaves room for those new journeys cleanly.",
  },
] as const;

export const footerColumns = [
  {
    title: "Journeys",
    links: ["C++", "Python", "JavaScript", "TypeScript", "Go", "Rust"],
  },
  {
    title: "Product",
    links: ["Playground", "Pricing", "Leaderboard", "Daily Challenges", "Changelog"],
  },
  {
    title: "Company",
    links: ["About", "Blog", "Careers", "Privacy Policy", "Terms"],
  },
] as const;

export const previewMessages = [
  {
    role: "user",
    text: "Why is my loop skipping the last item?",
  },
  {
    role: "assistant",
    text: "You stop at `length - 1`, so the final value never gets visited. Try checking your loop boundary before changing the logic itself.",
  },
  {
    role: "assistant",
    text: "Hint: if you want every element, compare against the full array length. Then re-run the tests and inspect the second case.",
  },
] as const;

export const sectionIntro = {
  eyebrow: "Built from the PRD",
  title: "A premium coding product feel, translated into a modern Next.js foundation.",
  description:
    "The landing page keeps the original core messaging, but the codebase is now organized for future routes, shared UI, app features, and product growth.",
};
