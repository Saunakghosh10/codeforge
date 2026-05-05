# CodeForge — Product Requirements Document
### A Multi-Language Code Learning Platform with AI-Powered Guided Exercises

**Version:** 1.0  
**Date:** March 24, 2026  
**Status:** Draft  
**Author:** saunakofficial10

---

## Table of Contents

1. [Executive Summary](#1-executive-summary)
2. [Product Vision & Goals](#2-product-vision--goals)
3. [Target Audience](#3-target-audience)
4. [Competitive Landscape](#4-competitive-landscape)
5. [Core Features & Requirements](#5-core-features--requirements)
6. [Language Coverage](#6-language-coverage)
7. [UI/UX Design System](#7-uiux-design-system)
8. [Information Architecture & Pages](#8-information-architecture--pages)
9. [AI Integration](#9-ai-integration)
10. [Gamification & Progress System](#10-gamification--progress-system)
11. [Pricing & Monetization](#11-pricing--monetization)
12. [Tech Stack](#12-tech-stack)
13. [Database Schema (Conceptual)](#13-database-schema-conceptual)
14. [Non-Functional Requirements](#14-non-functional-requirements)
15. [Milestones & Roadmap](#15-milestones--roadmap)
16. [Success Metrics](#16-success-metrics)
17. [Open Questions](#17-open-questions)

---

## 1. Executive Summary

**CodeForge** is a dark-mode-first, AI-powered, multi-language code learning platform that teaches C++, Python, JavaScript, TypeScript, Go, and Rust through hundreds of guided, progressive exercises — not passive video lectures. Inspired by RareCode.ai's practice-first philosophy, CodeForge expands the concept to six high-demand languages while layering in dramatically better UX, richer gamification, real-time AI mentorship, and a tiered freemium model.

The core thesis: **the fastest way to learn a programming language is to write hundreds of lines of it, not watch someone else do it.** Every design decision serves this thesis.

---

## 2. Product Vision & Goals

### Vision Statement
> "Write your first 10,000 lines of code — across every language that matters — with an AI mentor that never sleeps."

### Primary Goals
- **Goal 1 — Breadth:** Support the 6 most in-demand systems/web/scripting languages (C++, Python, JavaScript, TypeScript, Go, Rust) under one roof.
- **Goal 2 — Depth:** Offer 100–200 guided exercises per language, covering beginner to advanced topics, organized into structured "Journeys."
- **Goal 3 — AI-First:** Every exercise is paired with a contextual AI assistant that can explain, hint, debug, and review — without giving away the answer.
- **Goal 4 — UX Excellence:** A polished, dark-mode ShadCN-powered interface that feels like a premium dev tool, not an e-learning website.
- **Goal 5 — Engagement:** Streaks, XP, badges, leaderboards, and daily challenges to keep learners coming back.

### Anti-Goals (What We Are NOT)
- We are not a video lecture platform (no hours of passive video).
- We are not a competitive coding/interview-prep site (no LeetCode-style random algorithm grinding).
- We are not a certification farm (no empty certificates as the primary motivator).

---

## 3. Target Audience

### Primary Persona — "The Motivated Switcher"
- Developer who knows one language (e.g., Python) and wants to become productive in another (e.g., Go or Rust) quickly.
- Age: 22–35. Works in tech or studying CS.
- Frustration: Tutorials teach syntax but don't make them *write* code. They read for hours and forget everything.
- Goal: Write 500+ lines of the new language and feel genuinely confident within 4–6 weeks.

### Secondary Persona — "The CS Student"
- University student (freshman–junior) who needs to practice fundamentals beyond class assignments.
- Uses the platform to supplement coursework, particularly for C++ and Python.
- Budget-sensitive; likely on the free tier.

### Tertiary Persona — "The Career Transitioner"
- Boot camp grad or self-taught developer wanting to add TypeScript or Go to their resume.
- Willing to pay if the platform demonstrably accelerates their learning.

---

## 4. Competitive Landscape

| Platform | Strength | Weakness | Our Edge |
|---|---|---|---|
| **RareCode.ai** | Excellent Rust exercise format, AI chat | Only Rust, basic UI | 6 languages, superior UX, gamification |
| **Codecademy** | Polished beginner UX, large library | Passive, expensive, not practice-first | More writing, less reading; AI mentor |
| **LeetCode** | Massive problem bank, interview focus | No guided learning, overwhelming for beginners | Structured journeys, contextual AI hints |
| **Exercism** | Human mentorship, 70+ languages | Slow feedback, no AI, dated UI | Instant AI feedback + optional human review |
| **freeCodeCamp** | Free, community-driven | No AI, no dark mode, web-only focus | Multi-language, AI-powered, premium dark UX |
| **AlgoCademy** | AI tutoring | Single-topic (algorithms) | Full language learning, not just DSA |

**Key differentiator:** CodeForge is the only platform that combines (a) structured, progressive language journeys, (b) instant in-editor AI mentorship, (c) multi-language support, and (d) a premium dark-mode UX — all in one product.

---

## 5. Core Features & Requirements

### 5.1 Language Journeys (Core Loop)

Each language has a "Journey" — a curated sequence of **mini-lessons + exercises** organized into **Chapters**.

```
Language (e.g., Go)
  └── Chapter 1: Go Basics
        ├── Exercise 1: Hello World
        ├── Exercise 2: Variables & Types
        ├── Exercise 3: Functions
        └── ...15 exercises
  └── Chapter 2: Control Flow
  └── Chapter 3: Arrays & Slices
  └── Chapter 4: Structs & Interfaces
  └── ...10 chapters total
```

**Exercise anatomy:**
- **Left panel:** Short lesson text (< 200 words) + code example. Instructions.
- **Center panel:** In-browser code editor (Monaco-based) with syntax highlighting per language.
- **Right panel:** AI Chat assistant — context-aware, problem-specific.
- **Bottom bar:** Run ▶ | Test ✓ | History 📋 | Reset 🔄
- **Tabs above editor:** Editor | Console Output | Tests

**Exercise completion flow:**
1. User reads the short lesson.
2. User writes code in the editor.
3. User clicks **Run** → Console Output tab shows stdout.
4. User clicks **Test** → auto-runs test cases. If all pass → "Success!" modal.
5. "Success!" modal shows: **Get AI Feedback in Chat** | **Review Code** | **Next Problem**.

### 5.2 In-Browser Code Execution

- Each language has a sandboxed executor (Docker containers per submission).
- Execution timeout: 5 seconds.
- Supported runtimes:
  - **C++:** GCC 14 (g++ -std=c++23)
  - **Python:** CPython 3.13
  - **JavaScript:** Node.js 22 LTS
  - **TypeScript:** ts-node / Bun
  - **Go:** Go 1.23
  - **Rust:** Rust 1.80 (stable)

### 5.3 AI Chat Assistant (Per-Problem)

- **Context:** The AI knows the problem description, the starter code, the user's current code, and the test results.
- **Capabilities:**
  - Explain what the problem is asking.
  - Give a hint without giving away the solution.
  - Debug a specific error message.
  - Review submitted code and suggest improvements (after tests pass).
  - Answer language-specific concept questions.
- **Restrictions:** The AI will not directly write the solution on first attempt. After 3 failed attempts, it can offer more direct guidance.
- **Model:** Claude claude-sonnet-4-20250514 via Anthropic API.

### 5.4 Journey Progress Tracking

- Visual progress bar per chapter and per language.
- Dashboard showing completion percentage across all 6 languages.
- "Resume" — clicking a language card takes you directly to the last incomplete exercise.
- Streak counter (consecutive days with at least 1 exercise completed).

### 5.5 Playground

- A free-form code editor per language with no exercise constraints.
- Supports Run + AI Chat.
- Users can save snippets (up to 10 for free, unlimited for premium).

### 5.6 Bookmarks

- Bookmark any exercise for later review.
- Bookmarks page shows language filter + status filter.

### 5.7 Daily Challenges

- One new challenge per language per day (rotates from the exercise bank + community-contributed).
- Completing the daily challenge gives bonus XP and streak protection.
- Displayed on the home dashboard as "Today's Challenge."

### 5.8 History & Submissions

- Every code submission is saved with timestamp.
- Users can browse past submissions and compare diffs.
- "Restore this version" button.

### 5.9 Notes

- Per-exercise sticky notes panel (collapsible).
- Markdown-supported.
- Synced across devices.

### 5.10 Timer

- Optional Pomodoro-style timer per exercise session (25 min work / 5 min break).
- Collapsible in the left panel.

---

## 6. Language Coverage

### 6.1 C++ Journey (150 exercises across 10 chapters)

| Chapter | Topics |
|---|---|
| 1. Basics | Hello World, variables, data types, cin/cout |
| 2. Control Flow | if/else, switch, loops |
| 3. Functions | params, return types, overloading, recursion |
| 4. Arrays & Strings | arrays, std::string, string manipulation |
| 5. Pointers & References | raw pointers, references, memory |
| 6. OOP Fundamentals | classes, constructors, access modifiers |
| 7. OOP Advanced | inheritance, polymorphism, virtual |
| 8. STL | vector, map, set, algorithms |
| 9. Modern C++ | lambdas, auto, range-for, smart pointers |
| 10. Templates & Error Handling | templates, exceptions, RAII |

### 6.2 Python Journey (150 exercises across 10 chapters)

| Chapter | Topics |
|---|---|
| 1. Basics | print, variables, types, input |
| 2. Control Flow | if/elif/else, for, while |
| 3. Functions | def, args, kwargs, return, scope |
| 4. Lists & Tuples | indexing, slicing, comprehensions |
| 5. Dicts & Sets | CRUD, dict comprehensions, set ops |
| 6. Strings | formatting, methods, f-strings |
| 7. OOP | classes, __init__, inheritance, dunder methods |
| 8. File I/O & Exceptions | open, read/write, try/except |
| 9. Modules & Libraries | import, os, json, datetime, math |
| 10. Functional & Advanced | map, filter, lambda, decorators, generators |

### 6.3 JavaScript Journey (150 exercises across 10 chapters)

| Chapter | Topics |
|---|---|
| 1. Basics | console.log, let/const/var, types |
| 2. Control Flow | if/else, switch, loops |
| 3. Functions | function declaration, arrow functions, closures |
| 4. Arrays | CRUD, map/filter/reduce, spread |
| 5. Objects | literals, destructuring, optional chaining |
| 6. DOM Manipulation | querySelector, events (Node-simulated) |
| 7. Async JS | callbacks, promises, async/await |
| 8. ES6+ Features | modules, template literals, classes |
| 9. Error Handling | try/catch, custom errors |
| 10. Functional Patterns | composition, currying, immutability |

### 6.4 TypeScript Journey (120 exercises across 8 chapters)

| Chapter | Topics |
|---|---|
| 1. TS Basics | types, interfaces, type inference |
| 2. Functions | typed params, return types, optional params |
| 3. Classes & OOP | access modifiers, generics |
| 4. Advanced Types | union, intersection, mapped, conditional |
| 5. Generics | generic functions, constraints |
| 6. Enums & Decorators | const enum, decorator patterns |
| 7. Modules | import/export, namespaces |
| 8. Real-world Patterns | type-safe APIs, utility types (Partial, Record, etc.) |

### 6.5 Go Journey (150 exercises across 10 chapters)

| Chapter | Topics |
|---|---|
| 1. Basics | fmt.Println, variables, zero values |
| 2. Control Flow | if/else, for, switch |
| 3. Functions | multiple returns, named returns, variadic |
| 4. Arrays & Slices | make, append, slice tricks |
| 5. Maps & Structs | CRUD, struct embedding |
| 6. Pointers | & and *, pointer receivers |
| 7. Interfaces | duck typing, empty interface |
| 8. Goroutines | go keyword, WaitGroup |
| 9. Channels | buffered/unbuffered, select |
| 10. Error Handling | error interface, custom errors, panic/recover |

### 6.6 Rust Journey (150 exercises across 10 chapters)

| Chapter | Topics |
|---|---|
| 1. Basics | println!, variables, mutability |
| 2. Control Flow | if, loop, while, for, match |
| 3. Functions | fn, return, expressions |
| 4. Ownership | move, copy, borrow, references |
| 5. Structs & Enums | struct, impl, enum, Option |
| 6. Pattern Matching | match, if let, while let |
| 7. Collections | Vec, HashMap, String vs &str |
| 8. Traits | trait definition, impl, derive |
| 9. Error Handling | Result, ?, custom errors |
| 10. Closures & Iterators | Fn traits, map/filter/collect, lazy chains |

---

## 7. UI/UX Design System

### 7.1 Design Philosophy

- **Dark mode only** (v1). A single, carefully tuned dark palette — no light/dark toggle complexity at launch.
- **Developer aesthetic** — feels like VS Code or Linear, not like an edtech website.
- **Component library:** shadcn/ui (Radix UI primitives + Tailwind CSS). All interactive components (buttons, dialogs, tabs, progress bars, badges, tooltips) from shadcn.
- **Typography:** Geist Sans for UI text, Geist Mono for all code.
- **Animations:** Subtle, purposeful. Framer Motion for page transitions and success modals. No gratuitous animation.
- **Accessibility:** WCAG 2.1 AA compliant. Full keyboard navigation, screen reader support.

### 7.2 Color Palette

```
Background Base:     #0A0A0F  (near-black, cool tint)
Background Surface:  #111118  (cards, panels)
Background Elevated: #1A1A24  (modals, dropdowns)
Border:              #2A2A38
Muted Text:          #6B6B80
Primary Text:        #E8E8F0
Accent Pink:         #E91E8C  (CTAs, active states, brand)
Accent Pink Hover:   #C4177A
Success Green:       #22C55E
Warning Amber:       #F59E0B
Error Red:           #EF4444
Info Blue:           #3B82F6
```

### 7.3 Language Brand Colors (for cards & badges)

```
C++:        #00599C (official C++ blue)
Python:     #3776AB (Python blue) / #FFD43B (Python yellow)
JavaScript: #F7DF1E (JS yellow) on dark
TypeScript: #3178C6 (TS blue)
Go:         #00ACD7 (Go cyan)
Rust:       #CE422B (Rust orange-red)
```

### 7.4 shadcn Components Used

- `Button` (default, outline, ghost, destructive variants)
- `Card`, `CardHeader`, `CardContent`, `CardFooter`
- `Progress` (for journey progress bars)
- `Badge` (for chapter labels, difficulty tags, status)
- `Tabs`, `TabsList`, `TabsTrigger`, `TabsContent` (Editor / Console / Tests)
- `Dialog` (Success modal, settings, upgrade prompt)
- `Sheet` (mobile sidebar drawer)
- `Tooltip` (hover hints on buttons)
- `Avatar` (user profile icon)
- `Separator`
- `ScrollArea` (for long exercise lists)
- `Collapsible` (Timer, Notes panels)
- `HoverCard` (language info on hover)
- `Command` (global search palette, Cmd+K)
- `Skeleton` (loading states)
- `Toast` (notifications: "Code saved", "Streak updated", etc.)

### 7.5 Layout Specifications

**Exercise Page (3-column layout):**
```
[Left Panel 320px] | [Editor + Output Center ~flex-1] | [AI Chat 380px]
```

- Left panel: Journey label, Exercise title, Lesson text, Instructions, Timer (collapsible), Notes (collapsible).
- Center: Tabs (Editor / Console Output / Tests) + toolbar (Run / Test / History / Reset) + Monaco Editor.
- Right: AI Chat with message history, input box, "Ask about this problem" placeholder.

**Mobile (< 768px):**
- Lesson and editor stack vertically.
- AI Chat accessible via floating button → slide-up Sheet.

**Journey Page:**
- Full-width content area with max-w-4xl centered.
- Sticky top progress banner.
- Chapter cards as accordion or vertical list.

**Dashboard (Home):**
- 6 language cards in a responsive grid (3 cols desktop, 2 cols tablet, 1 col mobile).
- Stats bar: total XP, streak, exercises completed.
- "Today's Challenges" strip.

---

## 8. Information Architecture & Pages

### 8.1 Public Pages (Unauthenticated)

```
/                   → Landing page
/about              → About CodeForge
/pricing            → Pricing page
/playground         → Playground (read-only prompt to sign up on run)
/blog               → (Future) blog/changelog
```

### 8.2 Authenticated Pages

```
/dashboard          → Home: language cards, streak, XP, daily challenges
/language/:lang     → Journey page for a language (chapter list)
/problems/:id       → Exercise page (3-column editor view)
/playground         → Full playground (saved snippets for premium)
/bookmarks          → Bookmarked exercises
/profile            → User profile, stats, badges earned
/settings           → Account, preferences, theme (v2), billing
/leaderboard        → XP leaderboard (global + friends)
```

### 8.3 Landing Page Structure

**Above the fold:**
- Big hero headline: "Write your first **10,000 lines** of code."
- Subheadline: "The only platform where you learn 6 languages through hundreds of guided exercises — not lectures."
- CTA Button: "Start Learning for Free →"
- Supported languages row (6 language icons with name + exercise count).

**Social proof strip:**
- "Join 12,000+ developers already writing code."
- Avatars + star rating.

**Feature sections (alternating left/right):**
1. Practice-First Learning (animated exercise demo).
2. AI Mentor That Knows Your Code (chat demo screenshot).
3. 6 Languages, One Platform (language switcher UI).
4. Track Your Progress (XP + progress visualization).
5. Gamified & Fun (badges, streaks, leaderboard preview).

**Pricing section.**
**FAQ section.**
**Footer.**

---

## 9. AI Integration

### 9.1 AI Chat System Prompt (Per Exercise)

When the user opens the AI panel on an exercise, the system prompt sent to Claude includes:

```
You are an expert coding mentor on CodeForge. The student is working on the following exercise:

LANGUAGE: {language}
CHAPTER: {chapter_title}
EXERCISE: {exercise_title}
EXERCISE DESCRIPTION: {description}
STARTER CODE: {starter_code}
STUDENT'S CURRENT CODE: {current_code}
TEST RESULTS: {test_results}

Your role:
- Help the student understand the problem and the concept.
- Give HINTS, not solutions, unless the student has failed 3+ times.
- If asked to explain an error, do so clearly with the relevant Rust/Go/C++ concept.
- After tests pass, offer to review their code for style and best practices.
- Be concise, warm, and developer-friendly.
- Do NOT write the full solution unless explicitly requested after 3 failures.
```

### 9.2 AI Feedback on Completion

After all tests pass, if the user clicks "Get AI Feedback in Chat":
- Claude reviews the submitted code.
- Highlights one thing done well.
- Suggests one improvement (naming, performance, idiomatic style).
- Optional: links to a relevant concept for deeper reading.

### 9.3 AI Usage Limits

| Tier | AI Chat Messages/Day |
|---|---|
| Free | 20 |
| Premium | Unlimited |

---

## 10. Gamification & Progress System

### 10.1 XP System

| Action | XP Earned |
|---|---|
| Complete exercise (first time) | 50 XP |
| Complete daily challenge | 100 XP |
| Complete an entire chapter | 200 XP (bonus) |
| Complete an entire language journey | 1000 XP (bonus) |
| 7-day streak | 300 XP |
| 30-day streak | 1500 XP |

### 10.2 Streak System

- A streak increments if the user completes at least 1 exercise each calendar day (UTC).
- Streak freeze: Premium users get 2 streak freezes/month (auto-applied on missed days).
- Streak displayed prominently on dashboard and navbar.

### 10.3 Badges

| Badge | Condition |
|---|---|
| 🦀 Crabmaster | Complete Rust journey |
| 🐍 Pythonista | Complete Python journey |
| ⚙️ Gear Head | Complete C++ journey |
| 🟨 JS Wizard | Complete JavaScript journey |
| 🔷 TS Architect | Complete TypeScript journey |
| 🐹 Gopher | Complete Go journey |
| 🔥 On Fire | 7-day streak |
| 💎 Diamond Coder | Complete all 6 journeys |
| ⚡ Speed Runner | Complete an exercise in < 5 minutes |
| 🌟 Perfectionist | Pass all tests on first attempt (10 times) |

### 10.4 Leaderboard

- Global weekly XP leaderboard.
- Filter by: All Time / This Week / By Language.
- Top 3 highlighted with gold/silver/bronze styling.
- "Your rank" always shown even if not in top 10.

### 10.5 Level System

XP thresholds define user level (1–50). Displayed as a small badge next to username.

```
Level 1:      0 XP
Level 5:    500 XP
Level 10:  2,500 XP
Level 20: 10,000 XP
Level 50: 100,000 XP
```

---

## 11. Pricing & Monetization

### 11.1 Tiers

**Free Tier (Forever Free)**
- Access to Chapter 1 of all 6 languages (all first chapters, no paywall on basics).
- 20 AI chat messages/day.
- Playground access (no save).
- Leaderboard view (no ranking).
- No daily challenges.

**Premium — $14.99/month** (or **$99/year = ~$8.25/month**)
- Full access to all 6 language journeys (all chapters + all exercises).
- Unlimited AI chat.
- Daily challenges with bonus XP.
- Streak freezes (2/month).
- Saved playground snippets (unlimited).
- Leaderboard ranking.
- Download code history as PDF/ZIP.
- Priority support.

**One-Time Lifetime — $249** (limited availability)
- Everything in Premium, forever.
- Early access to new languages.
- Exclusive "Founder" badge.

### 11.2 Student Discount

- 30% off Premium with valid .edu email.
- $10.49/month or $69/year.

### 11.3 Revenue Projections (Year 1 Target)

- 15,000 free users → 8% conversion = 1,200 premium users.
- Monthly revenue: 1,200 × $14.99 = ~$17,988/month.
- Annual target: $200,000 ARR.

---

## 12. Tech Stack

### 12.1 Frontend

| Technology | Purpose |
|---|---|
| **Next.js 15** (App Router) | React framework, SSR, routing |
| **TypeScript** | Type safety across the codebase |
| **Tailwind CSS v4** | Utility-first styling |
| **shadcn/ui** | UI component library (Radix + Tailwind) |
| **Monaco Editor** | In-browser code editor (same as VS Code) |
| **Framer Motion** | Animations (page transitions, success modal) |
| **Zustand** | Client-side state (editor state, AI chat) |
| **React Query (TanStack)** | Server state management, caching |
| **next-auth** | Authentication (GitHub OAuth + email/password) |

### 12.2 Backend

| Technology | Purpose |
|---|---|
| **Next.js API Routes / Route Handlers** | API layer |
| **Prisma ORM** | Database ORM |
| **PostgreSQL** (Supabase or Railway) | Primary database |
| **Redis** (Upstash) | Session cache, rate limiting, streak data |
| **Anthropic Claude API** | AI chat (claude-sonnet-4-20250514) |

### 12.3 Code Execution

| Technology | Purpose |
|---|---|
| **Docker containers** | Isolated sandboxed execution per submission |
| **Judge0 CE** (self-hosted) OR **Piston API** | Code execution service supporting all 6 languages |
| **BullMQ + Redis** | Job queue for code execution requests |

### 12.4 Infrastructure

| Technology | Purpose |
|---|---|
| **Vercel** | Frontend hosting + edge functions |
| **Railway / Render** | Backend services (Judge0, BullMQ workers) |
| **Supabase** | PostgreSQL + Storage |
| **Upstash Redis** | Serverless Redis |
| **Stripe** | Payment processing |
| **Resend** | Transactional emails |
| **Posthog** | Product analytics |

---

## 13. Database Schema (Conceptual)

```
Users
  - id, email, name, avatar_url
  - tier (free | premium | lifetime)
  - xp, level, streak_current, streak_longest
  - streak_freeze_count
  - created_at, updated_at

Languages
  - id, slug (cpp | python | js | ts | go | rust)
  - name, description, color, icon_url
  - exercise_count

Chapters
  - id, language_id, order_index
  - title, description
  - is_premium (bool)

Exercises
  - id, chapter_id, order_index
  - title, lesson_html, instructions_html
  - starter_code, solution_code (hashed/encrypted)
  - difficulty (beginner | intermediate | advanced)
  - is_daily_challenge

TestCases
  - id, exercise_id
  - name, expected_output, hidden (bool)

UserProgress
  - user_id, exercise_id
  - status (not_started | in_progress | completed)
  - attempts_count, passed_at
  - last_code (latest submitted code)

Submissions
  - id, user_id, exercise_id
  - code, language_version
  - test_results_json
  - submitted_at

Bookmarks
  - user_id, exercise_id, created_at

DailyChallenges
  - date, exercise_id, language_id

UserBadges
  - user_id, badge_id, earned_at

PlaygroundSnippets
  - id, user_id, language_id
  - title, code, created_at, updated_at
```

---

## 14. Non-Functional Requirements

### 14.1 Performance
- **Page load (LCP):** < 1.5s on 4G connection.
- **Code execution response:** < 3s for 95th percentile submissions.
- **AI first-token response:** < 1.5s (streaming enabled).
- **Time to Interactive (TTI):** < 2s on dashboard.

### 14.2 Reliability
- **Uptime target:** 99.5% monthly (excludes planned maintenance).
- **Code execution:** Isolated per user; one container crash must not affect others.
- **Execution timeout:** Hard kill at 10s to prevent infinite loop abuse.

### 14.3 Security
- All code runs in isolated Docker sandboxes with no network access, no filesystem write access beyond /tmp, and CPU/memory limits (256MB RAM, 0.5 CPU).
- API keys (Anthropic, Stripe) stored in environment variables, never exposed to client.
- HTTPS only. CSRF protection on all state-changing endpoints.
- SQL injection prevention via Prisma parameterized queries.
- Rate limiting on: code execution (10 runs/min per user), AI chat (20 messages/day free), auth endpoints (5 attempts/15 min).

### 14.4 Accessibility
- All interactive elements keyboard-navigable.
- ARIA labels on icon-only buttons.
- Color contrast ratio ≥ 4.5:1 for all text.
- Focus indicators visible at all times.

### 14.5 Responsive Design
- Fully functional on mobile (≥ 375px width).
- On mobile, the exercise page collapses into a tab-based layout: Lesson | Editor | AI Chat.
- Monaco Editor replaced with CodeMirror on mobile for better touch support.

---

## 15. Milestones & Roadmap

### Phase 1 — MVP (Months 1–3)
**Goal:** Launch with Python + JavaScript, first 3 chapters each, basic AI chat.

- [ ] Design system + ShadCN setup
- [ ] Landing page
- [ ] Auth (GitHub OAuth + email)
- [ ] Database schema + Prisma setup
- [ ] Exercise page (editor + Monaco + tabs)
- [ ] Code execution service (Judge0 / Piston)
- [ ] AI chat integration (Anthropic API)
- [ ] Python Journey — Chapters 1–3 (45 exercises)
- [ ] JavaScript Journey — Chapters 1–3 (45 exercises)
- [ ] Progress tracking (basic)
- [ ] Stripe billing integration
- [ ] Deploy to Vercel + Railway

### Phase 2 — Language Expansion (Months 4–6)
**Goal:** Add Go + Rust. Complete Python + JS journeys. Add gamification.

- [ ] Python + JS remaining chapters (7 chapters each)
- [ ] Go Journey — all 10 chapters
- [ ] Rust Journey — all 10 chapters
- [ ] XP + streak system
- [ ] Badges
- [ ] Leaderboard
- [ ] Bookmarks
- [ ] Daily challenges

### Phase 3 — Full Platform (Months 7–9)
**Goal:** Add C++ + TypeScript. Refine UX. Growth features.

- [ ] C++ Journey — all 10 chapters
- [ ] TypeScript Journey — all 8 chapters
- [ ] Playground with snippet saving (premium)
- [ ] Mobile optimization
- [ ] Submission history + diff view
- [ ] Referral program
- [ ] Blog / SEO content

### Phase 4 — Community & Polish (Months 10–12)
**Goal:** Community features, optimization, monetization refinement.

- [ ] User profiles (public)
- [ ] Community solutions (after exercise completion, see others' solutions)
- [ ] Human mentor review (Exercism-style, optional layer)
- [ ] Advanced analytics dashboard (user insights)
- [ ] Performance optimization pass
- [ ] A/B test pricing page
- [ ] Android / iOS PWA

---

## 16. Success Metrics

### North Star Metric
**Weekly Active Learners (WAL):** Users who complete at least 3 exercises in a 7-day window.

### Supporting Metrics

| Metric | Month 3 Target | Month 12 Target |
|---|---|---|
| Registered Users | 2,000 | 20,000 |
| Weekly Active Learners | 400 | 5,000 |
| Free → Premium Conversion | 3% | 8% |
| Avg. Exercises / Active User / Week | 5 | 10 |
| Monthly Revenue (MRR) | $500 | $15,000 |
| 7-day Retention | 25% | 45% |
| 30-day Retention | 12% | 30% |
| NPS | N/A | ≥ 45 |

---

## 17. Open Questions

1. **Code Execution Service:** Build a self-hosted Judge0 instance or use Piston API? Piston is simpler but self-hosted Judge0 gives more control over resource limits.

2. **Mobile Editor:** Keep Monaco on mobile (heavier but consistent) or switch to CodeMirror 6 for touch? Decision depends on mobile user percentage from initial beta.

3. **Community Solutions:** Should users be able to see other people's solutions immediately after passing, or only after a delay? Risk of copy-paste vs. learning value.

4. **Language Priority:** Should C++ be in Phase 1 given its complexity for test case design, or is it safer to push to Phase 3?

5. **Pricing:** Is $14.99/month competitive? RareCode is $39.99 one-time for 6 months. Codecademy is $17.99/month. AlgoCademy is $20/month. Could launch at $9.99/month with early bird pricing.

6. **AI Model Costs:** At 20 messages/day × 1,000 free users = 20,000 messages/day. At ~$0.003/message (Claude Sonnet 3.7 Haiku-tier), that's ~$60/day = $1,800/month in AI costs for free tier alone. Need to validate this is sustainable or tighten free limits.

7. **Human Mentorship (Exercism model):** Include as a premium feature (async human code review within 48h) to differentiate further?

8. **Offline Mode:** Should the playground work offline via service workers? Useful for users with spotty connections (relevant given the Indian developer market).

---

*Document prepared by: saunakofficial10 | March 24, 2026*  
*This PRD is a living document and will be updated as decisions are made.*