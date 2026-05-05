export const dashboardStats = [
  { label: "Current streak", icon: "flame", value: "14 days", subtext: "Best: 22 days", tone: "text-amber-300" },
  { label: "Total XP", icon: "zap", value: "1,240", subtext: "Level 8 - 260 XP to Level 9", tone: "text-[#ff77b6]" },
  { label: "Exercises done", icon: "check", value: "34", subtext: "Across 3 languages", tone: "text-emerald-300" },
  { label: "Global rank", icon: "trophy", value: "#12", subtext: "This week", tone: "text-sky-300" },
] as const;

export const dailyChallenges = [
  { href: "/exercise", code: "Rs", title: "Match Arms", difficulty: "Intermediate", done: true, tone: "bg-rose-300/15 text-rose-200" },
  { href: "/exercise", code: "Go", title: "Goroutine Counter", difficulty: "Intermediate", done: true, tone: "bg-cyan-300/12 text-cyan-200" },
  { href: "/exercise", code: "Py", title: "List Comprehension", difficulty: "Beginner", done: false, tone: "bg-amber-300/12 text-amber-100" },
  { href: "/exercise", code: "JS", title: "Promise Chain", difficulty: "Intermediate", done: false, tone: "bg-yellow-300/12 text-yellow-100" },
  { href: "/exercise", code: "TS", title: "Generic Constraint", difficulty: "Advanced", done: false, tone: "bg-blue-300/12 text-blue-100" },
  { href: "/exercise", code: "C++", title: "Smart Pointer", difficulty: "Advanced", done: false, tone: "bg-sky-300/12 text-sky-100" },
] as const;

export const journeyFilters = ["All", "In Progress", "Not Started"] as const;

export const journeyCards = [
  {
    href: "/journey",
    language: "Rust",
    code: "Rs",
    percent: "13%",
    chapters: "2 / 15 ch.",
    exercises: "2 of 150 exercises completed",
    progress: 13,
    status: "Resume",
    resume: "Last: Print Number",
    chips: [
      { label: "Basics", state: "done" },
      { label: "Control Flow", state: "current" },
      { label: "Functions", state: "default" },
      { label: "Ownership", state: "default" },
    ],
    tone: "bg-rose-300/15 text-rose-200",
    progressColor: "bg-rose-300",
    muted: false,
    locked: false,
  },
  {
    href: "/journey",
    language: "Go",
    code: "Go",
    percent: "7%",
    chapters: "1 / 10 ch.",
    exercises: "11 of 150 exercises completed",
    progress: 7,
    status: "Resume",
    resume: "Last: FizzBuzz",
    chips: [
      { label: "Basics", state: "done" },
      { label: "Control Flow", state: "current" },
      { label: "Functions", state: "default" },
      { label: "Slices", state: "default" },
    ],
    tone: "bg-cyan-300/12 text-cyan-200",
    progressColor: "bg-cyan-300",
    muted: false,
    locked: false,
  },
  {
    href: "/journey",
    language: "Python",
    code: "Py",
    percent: "14%",
    chapters: "2 / 10 ch.",
    exercises: "21 of 150 exercises completed",
    progress: 14,
    status: "Resume",
    resume: "Last: Default Args",
    chips: [
      { label: "Basics", state: "done" },
      { label: "Control Flow", state: "done" },
      { label: "Functions", state: "current" },
      { label: "Lists", state: "default" },
    ],
    tone: "bg-amber-300/12 text-amber-100",
    progressColor: "bg-amber-300",
    muted: false,
    locked: false,
  },
  {
    href: "/journey",
    language: "JavaScript",
    code: "JS",
    percent: "0%",
    chapters: "Not started",
    exercises: "0 of 150 exercises completed",
    progress: 0,
    status: "Start",
    resume: "150 exercises across 10 chapters",
    chips: [
      { label: "Basics", state: "default" },
      { label: "Arrays", state: "default" },
      { label: "Async", state: "default" },
      { label: "+7 more", state: "default" },
    ],
    tone: "bg-yellow-300/12 text-yellow-100",
    progressColor: "bg-yellow-300",
    muted: true,
    locked: false,
  },
  {
    href: "/pricing",
    language: "TypeScript",
    code: "TS",
    percent: "Premium",
    chapters: "Locked",
    exercises: "0 of 120 exercises completed",
    progress: 0,
    status: "Upgrade",
    resume: "Unlock with Premium",
    chips: [
      { label: "Types", state: "default" },
      { label: "Generics", state: "default" },
      { label: "Advanced Types", state: "default" },
      { label: "+5 more", state: "default" },
    ],
    tone: "bg-blue-300/12 text-blue-100",
    progressColor: "bg-blue-300",
    locked: true,
    muted: true,
  },
  {
    href: "/pricing",
    language: "C++",
    code: "C++",
    percent: "Premium",
    chapters: "Locked",
    exercises: "0 of 150 exercises completed",
    progress: 0,
    status: "Upgrade",
    resume: "Unlock with Premium",
    chips: [
      { label: "Basics", state: "default" },
      { label: "OOP", state: "default" },
      { label: "STL", state: "default" },
      { label: "+7 more", state: "default" },
    ],
    tone: "bg-sky-300/12 text-sky-100",
    progressColor: "bg-sky-300",
    locked: true,
    muted: true,
  },
] as const;

export const heatmapLevels = [
  0, 0, 0, 1, 0, 2, 0, 0, 1, 0, 0, 0, 2, 1, 0, 0, 3, 0, 1, 0, 0, 2, 4, 3, 0, 1,
  0, 0, 2, 0, 1, 0, 0, 0, 3, 0, 0, 1, 0, 2, 0, 0, 1, 0, 0, 0, 2, 1, 3, 0, 0, 4,
  0, 0, 1, 0, 0, 2, 0, 1, 0, 0, 0, 3, 0, 0, 2, 0, 1, 0, 4, 3, 0, 0, 2, 0, 1, 0,
  0, 2, 0, 0, 1, 0, 3, 0, 0, 2, 0, 1, 0, 0, 4, 3, 0, 2, 0, 1, 0, 0, 2, 0, 1, 0,
  0, 0, 3, 0, 2, 0, 1, 0, 0, 3, 4, 0, 2, 0, 1, 0, 0, 3, 0, 2, 0, 1, 4, 0, 0, 2,
  3, 0, 1, 0, 2, 0, 0, 4, 3, 0, 1, 0, 2, 0, 0, 3, 4, 0, 2, 1, 0, 0, 3, 0, 4, 4,
] as const;

export const leaderboardRows = [
  { rank: "1", initials: "AK", name: "alex_k", xp: "4,820", tone: "bg-amber-300/15 text-amber-300" },
  { rank: "2", initials: "MR", name: "mira_r", xp: "3,990", tone: "bg-slate-300/15 text-slate-300" },
  { rank: "3", initials: "JD", name: "js_dev99", xp: "3,450", tone: "bg-orange-300/15 text-orange-300" },
  { rank: "4", initials: "TK", name: "t_kim", xp: "2,810", tone: "bg-sky-300/12 text-sky-300" },
  { rank: "5", initials: "PR", name: "priya_r", xp: "2,340", tone: "bg-violet-300/12 text-violet-300" },
] as const;

export const dashboardNavItems = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/playground", label: "Playground" },
  { href: "/leaderboard", label: "Leaderboard" },
] as const;

export const dashboardDrawerItems = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/playground", label: "Playground" },
  { href: "/leaderboard", label: "Leaderboard" },
  { href: "/bookmarks", label: "Bookmarks" },
  { href: "/journey", label: "Rust Journey" },
  { href: "/exercise", label: "Current Exercise" },
] as const;

export const dashboardProfileItems = [
  { href: "/profile", label: "Profile & Stats", danger: false },
  { href: "/settings", label: "Settings", danger: false },
  { href: "/sign-in", label: "Sign out", danger: true },
] as const;
