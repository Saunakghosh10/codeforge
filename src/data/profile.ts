export const profileHero = {
  fullName: "Saunak Official",
  handle: "@saunakofficial10",
  initials: "SK",
  level: "8",
  bio: "Full-stack dev learning systems programming. Currently grinding Rust and Go. Building CodeForge as a side project.",
  location: "Haldia, West Bengal",
  joined: "Joined March 2026",
  activeLanguages: "3 languages active",
} as const;

export const profileStats = [
  { value: "1,240", label: "Total XP", tone: "text-[#ff77b6]" },
  { value: "34", label: "Exercises Done", tone: "text-emerald-300" },
  { value: "14", label: "Day Streak", tone: "text-amber-300" },
  { value: "#12", label: "Global Rank", tone: "text-sky-300" },
  { value: "3", label: "Badges Earned", tone: "text-white" },
] as const;

export const profileLanguageProgress = [
  {
    code: "Rs",
    name: "Rust",
    percent: "13%",
    progress: 13,
    detail: "2 of 150 exercises - Chapter 1",
    tone: "bg-rose-300/15 text-rose-200",
    bar: "bg-rose-300",
    pctTone: "text-rose-200",
    muted: false,
  },
  {
    code: "Go",
    name: "Go",
    percent: "7%",
    progress: 7,
    detail: "11 of 150 exercises - Chapter 2",
    tone: "bg-cyan-300/12 text-cyan-200",
    bar: "bg-cyan-300",
    pctTone: "text-cyan-200",
    muted: false,
  },
  {
    code: "Py",
    name: "Python",
    percent: "14%",
    progress: 14,
    detail: "21 of 150 exercises - Chapter 3",
    tone: "bg-amber-300/12 text-amber-100",
    bar: "bg-amber-300",
    pctTone: "text-amber-100",
    muted: false,
  },
  {
    code: "JS",
    name: "JavaScript",
    percent: "0%",
    progress: 0,
    detail: "Not started",
    tone: "bg-yellow-300/12 text-yellow-100",
    bar: "bg-yellow-300",
    pctTone: "text-yellow-100",
    muted: true,
  },
] as const;

export const profileHeatmapLevels = [
  0, 0, 0, 1, 0, 2, 0, 0, 1, 0, 0, 0, 2, 1, 0, 0, 3, 0, 1, 0, 0, 2, 4, 3, 0, 1,
  0, 0, 2, 0, 1, 0, 0, 0, 3, 0, 0, 1, 0, 2, 0, 0, 1, 0, 0, 0, 2, 1, 3, 0, 0, 4,
  0, 0, 1, 0, 0, 2, 0, 1, 0, 0, 0, 3, 0, 0, 2, 0, 1, 0, 4, 3, 0, 0, 2, 0, 1, 0,
  0, 2, 0, 0, 1, 0, 3, 0, 0, 2, 0, 1, 0, 0, 4, 3, 0, 2, 0, 1, 0, 0, 2, 0, 1, 0,
  0, 0, 3, 0, 2, 0, 1, 0, 0, 3, 4, 0, 2, 0, 1, 0, 0, 3, 0, 2, 0, 1, 4, 0, 0, 2,
  3, 0, 1, 0, 2, 0, 0, 4, 3, 0, 1, 0, 2, 0, 0, 3, 4, 0, 2, 1, 0, 0, 3, 0, 4, 4,
] as const;

export const recentExercises = [
  { href: "/exercise", code: "Rs", title: "Print Number", date: "Today", tone: "bg-rose-300/15 text-rose-200" },
  { href: "/exercise", code: "Go", title: "Goroutine Counter", date: "Today", tone: "bg-cyan-300/12 text-cyan-200" },
  { href: "/exercise", code: "Py", title: "Default Arguments", date: "Yesterday", tone: "bg-amber-300/12 text-amber-100" },
  { href: "/exercise", code: "Rs", title: "Hello RareCode", date: "Mar 23", tone: "bg-rose-300/15 text-rose-200" },
  { href: "/exercise", code: "Go", title: "FizzBuzz", date: "Mar 22", tone: "bg-cyan-300/12 text-cyan-200" },
] as const;

export const badges = [
  { emoji: "🔥", name: "On Fire", description: "7-day streak", locked: false },
  { emoji: "🐹", name: "Gopher", description: "Complete Go Ch.1", locked: false },
  { emoji: "🐍", name: "Pythonista", description: "Complete Py Ch.1", locked: false },
  { emoji: "🦀", name: "Crabmaster", description: "Complete Rust", locked: true },
  { emoji: "⚙", name: "Gear Head", description: "Complete C++", locked: true },
  { emoji: "💎", name: "Diamond", description: "All 6 journeys", locked: true },
  { emoji: "⚡", name: "Speed Runner", description: "Under 5 min", locked: true },
  { emoji: "⭐", name: "Perfectionist", description: "10 first-tries", locked: true },
] as const;

export const levelProgress = {
  currentLevel: "8",
  title: "Level 8 - Code Apprentice",
  currentXp: "1,240",
  nextXp: "1,500",
  progress: 74,
  nextTitle: "Level 9 - Code Journeyman",
  helper: "260 more XP to reach Level 9 - Code Journeyman. Complete 5 exercises today!",
} as const;
