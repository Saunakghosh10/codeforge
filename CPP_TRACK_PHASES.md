# CodeForge — C++ Competitive Programming Track

**Build spec + phase prompts.** Hand each phase prompt to an implementing AI, in order.

**Goal:** turn CodeForge's C++ lane into a Google-interview-grade practice engine — ~700 problems, real `g++` compilation, real verdicts (AC/WA/TLE/MLE/RE/CE), timed mock interviews, and weak-topic analytics.

---

## 0. Read this before starting

### What exists today (verified)

| Thing | Reality |
|---|---|
| C++ exercises | **1** (`src/data/exercises/cpp/chapter1/hello-world.ts`) |
| Execution | `src/lib/execution.ts` → public Piston at `emkc.org` |
| Language sent to judge | **Hardcoded `"rust"`** in `exercise-workspace.tsx:133` and `:167` — C++ never actually compiles as C++ |
| Test model | `TestCase = { id, label, title, expected }` — **no input field**, no time/memory, no verdict |
| How tests "run" | One execution, `stdout === expected` for *every* test case. No stdin, no per-test judging |
| Persistence | None. Prisma schema exists, zero `PrismaClient` imports, no migrations, no `DATABASE_URL` |
| AI mentor | Works, but pinned to `claude-3-5-sonnet-20241022` and unvalidated input |

**Conclusion:** this is a UI prototype. The judging core has to be built, not extended. Do not try to bolt CP problems onto `ExerciseData` — Phase 1 replaces it for the CP lane.

### Decisions locked before any code

1. **Two judge modes, both required.**
   - `stdio` — read from stdin, write to stdout. Codeforces/ICPC style. This is how you get fast.
   - `function` — implement a signature (`vector<int> twoSum(vector<int>& nums, int target)`), platform generates the `main()` harness. **This is what Google actually asks.** Do not skip it.
2. **Two compile profiles.**
   - *Learn* — `-std=c++20 -O0 -g -fsanitize=address,undefined -D_GLIBCXX_DEBUG -Wall -Wextra -Wshadow`. Turns silent UB and out-of-bounds `vector` reads into readable errors. Enormous for learning; nothing else on the market does this well.
   - *Judge* — `-std=c++20 -O2 -pipe`. Timed, verdict-producing.
3. **C++20**, not 17. Google allows it; you get `<ranges>`, `<bit>`, spaceship.
4. **Every problem ships with a brute-force reference + a test generator.** Hand-written expected outputs are wrong roughly 20% of the time. Tests get *generated and cross-validated*, never typed by hand. This is the single most important rule in this document.
5. **New tables, new routes.** CP problems live in `src/data/problems/cpp/**` and `/api/judge`. The existing `exercises` tutorial lane keeps working untouched.

---

## 1. What you need for it to actually compile

This was your explicit question, so here it is standalone.

### The public Piston endpoint will not work. Not "is suboptimal" — will not work.

`emkc.org` is rate-limited to ~5 requests/sec across all users globally. A single judge run of 30 test cases will get 429'd halfway through. It also gives you no control over compile flags, time limits, or memory limits, and reports no CPU time. You cannot build a judge on it.

You need one of three things.

### Option A — Local `g++` (do this first, today)

You're on macOS. You already have or can get a compiler in one command:

- `xcode-select --install` → gives you `clang++` (Apple's). Works fine, C++20 support is good.
- `brew install gcc` → gives you real `g++-14`, matches Codeforces/Google Linux behavior more closely. **Prefer this.**

The Next.js API route shells out via `child_process`, writes source to a temp dir, compiles once, then runs the binary once per test case with a wall-clock timeout and `ulimit -v` for memory.

- **Pros:** working in an afternoon. Zero infra. Fast (no container overhead — sub-100ms per test).
- **Cons:** **no sandbox.** Submitted code runs as your user. This is completely fine because *you are the only person submitting code*. It is completely unacceptable the moment anyone else can reach it.
- **Verdict:** ship Phases 2–6 on this. It is the correct engineering call for a single-user tool.

### Option B — Self-hosted Piston in Docker (when it goes multi-user)

```
docker run --privileged -v $PWD/.piston:/piston -dit -p 2000:2000 \
  --name piston ghcr.io/engineer-man/piston:latest

curl -X POST http://localhost:2000/api/v2/packages \
  -H 'Content-Type: application/json' \
  -d '{"language":"c++","version":"10.2.0"}'
```

Then point `PISTON_URL` at `http://localhost:2000/api/v2/execute`. The request body accepts `stdin`, `run_timeout`, `compile_timeout`, and `run_memory_limit` — everything a judge needs.

- **Caveat:** the stock Piston C++ package compiles **without `-O2`**. Your `-O2` solutions will run 2–4× slower than expected and produce false TLEs. Fix by either forking the package's `compile` script, or multiplying every time limit by 3 and documenting it.
- **Caveat:** needs `--privileged`. That rules out Vercel, Netlify, and most PaaS.

### Option C — Judge0 (only if you want precise CPU-time verdicts)

Purpose-built: real `AC/WA/TLE/MLE/RE/CE` statuses, batch submissions, per-submission `cpu_time` and `memory` metrics.

- **Caveat that bites everyone:** Judge0 requires **cgroup v1**. Docker Desktop on modern macOS is cgroup v2, so it will not run cleanly on your Mac. On a Linux VPS you fix it with a GRUB flag (`systemd.unified_cgroup_hierarchy=0`) and reboot.
- **Verdict:** only worth it for production on Linux, and only if you specifically want CPU-time-based TLE rather than wall-clock.

### Deployment shape when you go live

Next.js on Vercel **cannot** host the judge — no privileged containers, 10s function ceiling, no persistent compiler toolchain. The split is:

```
Vercel (Next.js UI + /api/judge proxy)  ──HTTPS──►  VPS (judge container)
                                                     Hetzner CX22, ~€4/mo
                                                     or Fly.io machine
```

Env: `JUDGE_URL`, `JUDGE_SECRET` (shared bearer token — the judge must never be open to the internet).

### Recommendation

**Phase 2 on local `g++` via Homebrew.** Design the judge behind an interface (`JudgeAdapter`) so swapping in Piston or Judge0 later is a single file. Don't buy infra complexity you don't need yet — you need 700 problems far more than you need a sandbox.

---

## 2. Curriculum map

Three tiers. ~700 problems. Every problem tagged `difficulty` (Warmup/Easy/Medium/Hard/Google-Hard) and `googleFreq` (Low/Medium/High/Classic).

### Tier A — C++ as a competitive weapon (Ch 1–5, ~130)

| # | Chapter | N | Focus |
|---|---|---|---|
| 1 | I/O, Types & Overflow | 25 | `sync_with_stdio(false)`, `long long` discipline, precision, `__int128` |
| 2 | Control Flow & Functions | 20 | references vs values, lambdas, `auto` |
| 3 | Arrays, Strings, `std::string` | 30 | `substr`, `stoi`, char arithmetic, in-place ops |
| 4 | STL I — vector, pair, sort, comparators | 30 | custom comparators, `sort`/`stable_sort`, `lower_bound` |
| 5 | STL II — map, set, unordered, PQ, deque | 25 | when hash beats tree, `priority_queue` with comparators, iterator invalidation |

### Tier B — Interview core (Ch 6–18, ~400)

| # | Chapter | N | Focus |
|---|---|---|---|
| 6 | Complexity & Brute→Optimal | 20 | reading constraints to infer target complexity |
| 7 | Two Pointers & Sliding Window | 45 | fixed/variable window, at-most-K trick |
| 8 | Prefix Sums & Difference Arrays | 30 | 2D prefix, subarray-sum-K, range updates |
| 9 | Binary Search (incl. on answer) | 45 | boundary templates, predicate monotonicity, real-valued |
| 10 | Sorting, Greedy & Intervals | 45 | exchange argument, merge/insert intervals, scheduling |
| 11 | Stacks, Queues, Monotonic | 40 | next-greater, histogram, monotonic deque |
| 12 | Linked Lists & Pointers | 25 | Floyd cycle, reversal, merge-K |
| 13 | Hashing & Frequency | 30 | anagram/grouping, custom hash vs anti-hash tests |
| 14 | Trees & BST | 50 | traversals iterative+recursive, LCA, serialize, validate |
| 15 | Heaps & Top-K | 25 | K-th largest, merge-K, median stream |
| 16 | Graphs | 65 | BFS/DFS, topo, DSU, Dijkstra, MST, bipartite, grid-as-graph |
| 17 | Recursion & Backtracking | 35 | permutations/combinations, N-Queens, pruning |
| 18 | Dynamic Programming | 80 | 1D/2D, knapsack, LIS, grid, bitmask, tree DP, digit DP |

### Tier C — Google edge (Ch 19–24, ~170)

| # | Chapter | N | Focus |
|---|---|---|---|
| 19 | Bits, Math & Number Theory | 40 | XOR tricks, sieve, modpow, gcd, combinatorics |
| 20 | Tries & String Algorithms | 35 | trie, KMP, Z-function, rolling hash |
| 21 | Segment Tree / BIT / Sparse Table | 35 | range query+update, lazy prop, RMQ |
| 22 | Advanced & Optimized DP | 25 | monotonic-deque DP, divide-and-conquer opt |
| 23 | Design Problems | 15 | LRU, LFU, iterators, rate limiter, autocomplete |
| 24 | Google Mock Sets | 20 sets | timed 45-min pairs, mixed topics, no tags shown |

---

## 3. Phase prompts

> Each prompt is self-contained. Paste one at a time. **Do not run phases in parallel** — 2 and 3 are load-bearing for everything after.

---

### Phase 0 — Audit & foundation

**Goal:** clear the ground and confirm the toolchain before writing any feature code.

````
You are working in the Next.js 16 / React 19 repo at codeforge/. Read prd.md, src/types/exercise.ts,
src/lib/execution.ts, src/app/api/execute/route.ts, and src/components/exercise/exercise-workspace.tsx
before changing anything.

Do exactly this, nothing more:

1. Fix the hardcoded language bug. In src/components/exercise/exercise-workspace.tsx, handleRun() and
   handleTests() both send `language: "rust", version: "1.68.2"` regardless of the exercise. Derive the
   language and version from the exercise data instead. Add a `language` field to ExerciseData and
   populate it in every file under src/data/exercises/.

2. Verify the local C++ toolchain and report back. Run and show me the output of:
     which g++ g++-14 clang++
     g++ --version
   If Homebrew GCC is absent, tell me to run `brew install gcc` and stop.

3. Confirm C++20 works. Compile and run a throwaway file that uses <bit>, <ranges>, and the spaceship
   operator with `-std=c++20 -O2`. Report which compiler binary succeeded and its exact version. Delete
   the throwaway file after.

4. Create .env.example with the keys this project will need:
   ANTHROPIC_API_KEY, DATABASE_URL, JUDGE_MODE (local|piston|judge0), JUDGE_URL, JUDGE_SECRET,
   CPP_COMPILER (absolute path to the g++ binary found in step 2).

5. Run `npx tsc --noEmit` and confirm it passes.

Do NOT create problems, judges, or UI yet. Report the compiler path and version — I need it for Phase 2.
````

**Done when:** `tsc` clean, C++20 compiles locally, you know your exact `g++` path.

---

### Phase 1 — Problem schema

**Goal:** the data model everything else depends on. Getting this wrong costs you all 700 problems.

````
In codeforge/, create the type system for competitive-programming problems. This is a NEW model that
lives alongside the existing ExerciseData tutorial model — do not modify or break src/types/exercise.ts.

Create src/types/problem.ts with these types (use zod schemas in src/lib/problem-schema.ts as the
runtime source of truth, and derive the TS types with z.infer so they can never drift):

Problem:
  id            string, stable, e.g. "cpp-09-014"
  slug          string, url-safe, e.g. "search-in-rotated-array"
  title         string
  chapter       number (1-24)
  topics        string[]   e.g. ["binary-search","arrays"]
  difficulty    "warmup" | "easy" | "medium" | "hard" | "google-hard"
  googleFreq    "low" | "medium" | "high" | "classic"
  judgeMode     "stdio" | "function"
  statement     markdown string. Must include a worked example walked through step by step.
  inputFormat   markdown string  (stdio mode only)
  outputFormat  markdown string  (stdio mode only)
  constraints   string[]  e.g. ["1 <= n <= 2*10^5", "-10^9 <= a[i] <= 10^9"]
  timeLimitMs   number    default 2000
  memoryLimitMb number    default 256
  samples       TestCase[]   visible to the user, always >= 2
  hiddenTests   TestCase[]   >= 15, includes edge + max-size stress cases
  starterCode   string       compilable C++20 skeleton
  referenceSolution string   optimal, must pass every test within the limit
  bruteSolution string | null   O(slow) but obviously correct; used to VALIDATE hidden tests
  generator     string | null   a C++ program that emits one random valid input given a seed argv[1]
  editorial     Editorial
  hints         string[]     exactly 3, escalating: nudge -> approach -> near-solution
  functionSpec  FunctionSpec | null   required when judgeMode === "function"

TestCase:
  id, input (string, exact stdin bytes), expected (string), explanation (string | null),
  kind: "sample" | "edge" | "random" | "stress" | "adversarial"

FunctionSpec (this is the LeetCode/Google-interview mode):
  signature     e.g. "vector<int> twoSum(vector<int>& nums, int target)"
  returnType    e.g. "vector<int>"
  params        [{ name, type }]
  harness       C++ source containing a main() that parses stdin into the params, calls the user's
                function, and prints the return value in a canonical form. The platform concatenates
                [includes] + [user code] + [harness] into one translation unit and compiles it.
  includes      string, the common header block prepended to every submission

Editorial:
  approaches    [{ name, idea (markdown), timeComplexity, spaceComplexity, code (C++) }]
                Always at least two: the brute force AND the optimal. Show the reader how to get from
                one to the other — that transition is the actual interview skill.
  pitfalls      string[]   e.g. "int overflow when l+r exceeds 2^31; use l + (r-l)/2"
  relatedIds    string[]

Also create:
- src/data/problems/cpp/index.ts exporting `problems: Record<string, Problem>` and helpers
  getProblem(id), getProblemsByChapter(n), getProblemsByTopic(t), getProblemsByDifficulty(d).
- src/data/problems/cpp/chapters.ts with the 24-chapter metadata (id, title, tier, blurb, topics,
  targetCount, prerequisiteChapterIds).
- ONE fully worked example problem in each judgeMode, to prove the schema:
    src/data/problems/cpp/ch09/search-in-rotated-array.ts   (judgeMode: "stdio")
    src/data/problems/cpp/ch07/longest-substring-no-repeat.ts (judgeMode: "function", with harness)
  Both must be complete: real statement, 2+ samples, 15+ hidden tests, working reference AND brute
  solutions, a working generator, and a full editorial. These are the templates every later problem
  is cloned from, so they need to be genuinely excellent.

Compile-check both problems' referenceSolution, bruteSolution, and generator with the real g++ before
you tell me you're done. Paste the compiler output.

Run `npx tsc --noEmit`. It must pass.
````

**Done when:** two exemplar problems exist and all their embedded C++ actually compiles.

---

### Phase 2 — The judge

**Goal:** real compilation, real verdicts. The heart of the project.

````
In codeforge/, build the C++ judge. Local g++ execution, designed behind an adapter interface so it can
be swapped for Piston or Judge0 later without touching callers.

Create src/lib/judge/types.ts:
  type Verdict = "AC" | "WA" | "TLE" | "MLE" | "RE" | "CE" | "IE"
  interface TestResult { testId, kind, verdict, timeMs, memoryKb, input?, expected?, actual?, stderr?,
                         diffLine?: number }
  interface JudgeResult { verdict, compileOutput, results: TestResult[], passedCount, totalCount,
                          maxTimeMs, maxMemoryKb }
  interface JudgeAdapter { compile(...), run(...), judge(problem, source, opts): Promise<JudgeResult> }

Create src/lib/judge/local-adapter.ts implementing JudgeAdapter with Node child_process:

  Compile profiles:
    learn: -std=c++20 -O0 -g -fsanitize=address,undefined -D_GLIBCXX_DEBUG -Wall -Wextra -Wshadow
    judge: -std=c++20 -O2 -pipe
  Read the compiler binary from process.env.CPP_COMPILER.

  Compile step:
    - Write source to a fresh temp dir under os.tmpdir(), never inside the repo.
    - For judgeMode "function": concatenate functionSpec.includes + userCode + functionSpec.harness
      into a single .cpp file. Record the line offset of the user's code so compiler error line numbers
      can be remapped back to what the user sees in the editor. This remapping is required, not
      optional — raw harness line numbers are useless to a learner.
    - Compile timeout 10s. On failure return verdict "CE" with cleaned stderr (strip temp paths).

  Run step, per test case:
    - Spawn the binary with the test's `input` piped to stdin.
    - Wall-clock timeout = problem.timeLimitMs * 2 for the process kill, but report TLE if the measured
      time exceeds timeLimitMs.
    - Memory cap via `ulimit -v` in a shell wrapper; exceeded => MLE.
    - Nonzero exit or signal => RE (include the signal name; SIGSEGV should say "segmentation fault —
      likely out-of-bounds access or infinite recursion").
    - Measure elapsed ms with process.hrtime.bigint().

  Comparison (get this exactly right, it causes most false WAs):
    - Trim trailing whitespace on each line, trim trailing newlines at end of output.
    - Do NOT collapse internal whitespace.
    - For floating point answers, support a per-problem `epsilon` field: compare token-wise with
      relative-or-absolute tolerance 1e-6 when set.
    - On WA, record the 1-based line number of the first mismatch in diffLine.

  Execution policy:
    - Run tests sequentially, in order: samples first, then hidden.
    - Stop at the first non-AC test in "submit" mode (fail fast). In "run" mode only execute samples.
    - Always clean up the temp dir in a finally block.

Create src/lib/judge/index.ts exporting getJudge() that selects the adapter from process.env.JUDGE_MODE,
defaulting to "local". Stub piston-adapter.ts and judge0-adapter.ts that throw "not implemented" —
just prove the interface is adapter-shaped.

Write a script scripts/judge-smoke.ts that judges both Phase 1 exemplar problems against their
referenceSolution (expect all AC) and against a deliberately wrong solution (expect WA), plus an
infinite loop (expect TLE) and a syntax error (expect CE). Run it and paste the real output.

Do not build UI in this phase.
````

**Done when:** the smoke script prints AC / WA / TLE / CE from actual `g++` runs.

---

### Phase 3 — Judge API

**Goal:** expose the judge over HTTP with validation and limits.

````
In codeforge/, wire the Phase 2 judge to HTTP.

POST /api/judge  (src/app/api/judge/route.ts)
  Body, validated with zod — reject anything unvalidated, the current /api/mentor route's `any` typing
  is a bug, do not repeat it:
    { problemId: string, source: string (max 64KB), mode: "run" | "submit",
      profile: "learn" | "judge" }
  - Look up the Problem. 404 if unknown.
  - mode "run": samples only, profile defaults to "learn" so sanitizers catch UB while iterating.
  - mode "submit": all tests, profile forced to "judge".
  - Return JudgeResult. On WA in submit mode, include input/expected/actual ONLY for sample tests —
    never leak hidden test data.
  - Set the route to nodejs runtime with maxDuration 60.
  - Rate limit to 10 requests / 30s per IP with a simple in-memory bucket. Note in a comment that this
    must move to Redis before multi-instance deploy.

POST /api/judge/custom
  - Same compile path, but runs against user-supplied stdin instead of the test suite. This is the
    "custom test case" box every CP site has and it is the main debugging tool. Learn profile always.

Update src/lib/execution.ts: keep the Piston helper for the legacy tutorial exercises, but add a
comment documenting that the public emkc.org endpoint is rate-limited to ~5 req/s and must not be used
for CP judging.

Add tests or a script that exercises both routes end to end and paste the output.
Run `npx tsc --noEmit`.
````

**Done when:** `curl` against `/api/judge` returns a real verdict.

---

### Phase 4 — The workspace UI

**Goal:** a CP-grade editor that makes you faster, not just prettier.

````
In codeforge/, build the C++ problem workspace. Match the existing design language exactly — read
src/components/exercise/exercise-workspace.tsx and src/app/globals.css first and reuse the same
Tailwind 4 tokens, Geist Sans/Mono, and Framer Motion patterns. Do not introduce a new visual style.

Route: src/app/practice/cpp/[slug]/page.tsx
Component: src/components/practice/cpp-workspace.tsx

Three-pane layout, all panes resizable, widths persisted to localStorage:

LEFT — Problem pane, tabbed:
  Statement | Editorial (locked until first AC or user clicks "reveal, I give up") | Submissions | Hints
  - Statement renders markdown with LaTeX for the constraints.
  - Constraints in a fixed callout box — teach the reader to check constraints FIRST, since that is
    what tells you the target complexity.
  - Hints revealed one at a time, each behind a click, with a visible cost ("using a hint marks this
    problem for review").

CENTER — Monaco:
  - C++ language mode, dark theme matching the app.
  - Vim keybindings behind a settings toggle (monaco-vim).
  - Ctrl/Cmd+Enter = Run (samples), Ctrl/Cmd+Shift+Enter = Submit. Show the shortcuts in the buttons.
  - Autosave per problem to localStorage on every change, debounced 500ms. Never lose work on reload.
  - A "Reset to starter" button with a confirm step.
  - A code-template setting: the user's personal boilerplate (includes, ios_base::sync_with_stdio,
    typedefs, debug macros) auto-inserted into every new problem. Real CP people live and die by this.

RIGHT — Verdict pane, tabbed:
  Test Results | Custom Input | Console
  - Test Results: one row per test with verdict chip, time in ms, memory. Color per verdict.
    Sample failures expand to a side-by-side input / expected / actual diff with the mismatching line
    highlighted. Hidden failures show ONLY "Hidden test 7: WA (12ms)" — never the data.
  - A prominent time display vs the limit: "184ms / 2000ms". Seeing headroom builds the intuition for
    what O(n log n) vs O(n^2) actually costs.
  - Custom Input: textarea + Run, hits /api/judge/custom.
  - Compile errors render with the REMAPPED line numbers from Phase 2 and a "jump to line" link into
    Monaco.

On all-AC submit: Framer Motion success modal (match the existing showSuccess modal), showing runtime,
memory, and a "See how others solved it" link to the editorial.

Also build the chapter browser at src/app/practice/cpp/page.tsx — the 24 chapters as a vertical
progression rail with per-chapter progress rings, in the style of the existing journey-map.tsx.
Locked chapters show their prerequisite.

Keyboard: `j`/`k` to move between problems in a chapter, `?` for a shortcut overlay.

Run `npx tsc --noEmit` and confirm the page renders with the two Phase 1 exemplar problems.
````

**Done when:** you can solve both exemplar problems end to end in the browser.

---

### Phase 5 — Content pipeline

**Goal:** the tooling that makes 700 correct problems possible. **Do not skip this to start writing problems faster — you will produce hundreds of subtly broken tests and have no way to find them.**

````
In codeforge/, build the authoring pipeline that guarantees every problem's tests are correct.

scripts/problems/validate.ts — for a given problem id (or --all):
  1. Compile referenceSolution, bruteSolution, and generator. Any failure = hard error.
  2. Run referenceSolution against every sample and hidden test. Every one must be AC. If the stored
     `expected` disagrees with the reference solution's output, that is a FATAL schema error — report
     it loudly, never silently overwrite.
  3. Verify at least one hidden test is at maximum constraint size, and confirm the reference solution
     stays inside timeLimitMs on it. Report the actual measured ms so limits can be tuned to ~3x the
     reference time.
  4. Verify the brute solution agrees with the reference on all small tests.
  5. Lint the schema: >= 2 samples, >= 15 hidden tests, exactly 3 hints, >= 2 editorial approaches,
     non-empty constraints, starterCode compiles as-is (may fail tests, must not fail to compile).

scripts/problems/stress.ts — differential testing, the core correctness tool:
  Loop N times (default 1000): generator(seed) -> input; run brute and reference; compare.
  On mismatch, print the failing input and shrink it (retry with progressively smaller generator
  parameters) to find the smallest reproducing case. Exit nonzero on any mismatch.

scripts/problems/gen-tests.ts — populate hiddenTests for a problem:
  - Runs the generator across a spread of sizes: tiny (n=1,2), small, medium, maximum.
  - Computes `expected` by running the REFERENCE solution (never by hand).
  - Adds hand-specified edge cases from an `edgeInputs` array the author writes in the problem file.
  - Deduplicates identical inputs. Writes results back into the problem's .ts file.

scripts/problems/new.ts — scaffold a new problem file from a template, given chapter + slug + judgeMode.

scripts/problems/report.ts — print a curriculum coverage table: per chapter, count by difficulty and
by googleFreq, and flag chapters below targetCount.

Wire these as package.json scripts: problems:new, problems:validate, problems:stress, problems:gentests,
problems:report.

Add a pre-commit-style CI script that runs problems:validate --all.

Prove it works: run validate and stress against both Phase 1 exemplar problems and paste the output.
Then deliberately corrupt one expected value and show that validate catches it.
````

**Done when:** `validate --all` passes, and provably fails on a corrupted test.

---

### Phase 6 — Content authoring (the long haul)

**Goal:** 700 problems. Run this prompt once per wave, ~15–25 problems at a time. Larger batches degrade quality noticeably.

````
In codeforge/, author problems for Chapter {N}: {CHAPTER NAME}.

Read first, and match them exactly in structure and quality bar:
  src/data/problems/cpp/ch09/search-in-rotated-array.ts     (stdio exemplar)
  src/data/problems/cpp/ch07/longest-substring-no-repeat.ts (function exemplar)
  src/types/problem.ts

Author {COUNT} problems for this chapter. Distribution:
  ~20% warmup/easy, ~50% medium, ~25% hard, ~5% google-hard.
  At least 40% must use judgeMode "function" — that is the format Google actually interviews in.
  At least 5 must be tagged googleFreq "classic" or "high" — real, frequently-asked problems, not
  invented variations of them.

Difficulty must ramp WITHIN the chapter. Problem 1 teaches the pattern in its purest form; the last
problems combine it with earlier chapters. Order them deliberately and say why in a comment.

For EVERY problem, all of this is mandatory:
  - A statement written like a real interview prompt, not a textbook exercise. Include a concrete
    worked example traced step by step.
  - Constraints that make the intended complexity the ONLY thing that passes. If O(n^2) passes an
    intended-O(n log n) problem, the constraints are wrong. State the target complexity in a comment.
  - 2-4 samples, at least one non-obvious.
  - edgeInputs covering: minimum size, maximum size, all-equal elements, already-sorted, reverse-
    sorted, negative numbers, zeros, and single-element. Skip only where genuinely inapplicable.
  - A correct optimal referenceSolution in idiomatic modern C++20.
  - A brute-force bruteSolution that is obviously correct even if slow.
  - A generator taking a seed on argv[1] plus a size parameter.
  - 3 escalating hints.
  - An editorial with at least the brute AND optimal approach, showing the reasoning that gets from one
    to the other, with complexities and pitfalls. The pitfalls must be REAL C++ pitfalls — integer
    overflow in `(l+r)/2`, iterator invalidation after `erase`, comparator strict-weak-ordering
    violations that crash `sort`, `unordered_map` worst-case collisions.

Then, before reporting done, run for every new problem:
    bun run problems:gentests -- <id>
    bun run problems:validate -- <id>
    bun run problems:stress -- <id> --iters 1000
Paste the real output. Any problem that does not pass all three must be FIXED, not removed, not
excluded, and not reported as done.

Finally run `bun run problems:report` and `npx tsc --noEmit`.
````

**Suggested wave order** (each wave is a usable milestone on its own):

1. Ch 1–5 — Tier A, gets you fluent in the language (~130)
2. Ch 6, 7, 9 — complexity, two pointers, binary search — highest interview ROI (~110)
3. Ch 8, 10, 11 — prefix sums, greedy, monotonic (~115)
4. Ch 13, 14, 15 — hashing, trees, heaps (~105)
5. Ch 16 — graphs, the single biggest Google topic (~65)
6. Ch 17, 18 — backtracking and DP, the hardest and most decisive (~115)
7. Ch 12, 19–23 — linked lists and the Tier C edge (~150)
8. Ch 24 — mock sets, last, built from problems that already exist

---

### Phase 7 — Persistence

**Goal:** progress that survives a reload, and the data that Phase 8's analytics need.

````
In codeforge/, wire Prisma. The schema at prisma/schema.prisma currently exists but has ZERO
PrismaClient imports anywhere and no migrations — treat it as a draft, not as truth.

1. Choose Postgres. For local dev use Docker (`postgres:16`) or Neon's free tier. Write the setup steps
   into a new SETUP.md — do not assume a database already exists.

2. Extend the schema with the CP models:
   Submission   id, userId, problemId, source, language, verdict, timeMs, memoryKb, profile,
                passedCount, totalCount, createdAt
   ProblemState id, userId, problemId, status (unattempted|attempted|solved), attempts, firstSolvedAt,
                lastAttemptAt, bestTimeMs, usedHints Int, revealedEditorial Boolean,
                markedForReview Boolean, nextReviewAt DateTime?, reviewInterval Int
   ChapterState  userId, chapterId, solvedCount, totalCount, unlockedAt, completedAt
   Bookmark, Note (userId, problemId, body — for personal notes on a problem)
   TopicStat    userId, topic, attempted, solved, avgAttemptsToSolve, lastPracticedAt

   Add indexes on (userId, problemId) and (userId, nextReviewAt) — the review queue query runs on
   every dashboard load.

3. Create src/lib/db.ts with the standard singleton PrismaClient pattern that survives Next.js dev
   hot reload.

4. Single-user mode for now: a SINGLE_USER_ID constant and a getCurrentUserId() helper, so real auth
   can be added later without touching call sites. Do not build auth in this phase.

5. Record a Submission on every /api/judge submit, and upsert ProblemState, ChapterState, and TopicStat
   from it in one transaction.

6. Replace the mock data in src/data/dashboard.ts and src/components/dashboard/journey-map.tsx with
   real queries for the C++ track. Leave the other languages on mock data.

7. Generate and run the migration, then verify by solving a problem, reloading, and confirming the
   state persisted. Paste the migration output.

Run `npx tsc --noEmit`.
````

**Done when:** solve a problem, hard-refresh, progress is still there.

---

### Phase 8 — Google prep layer

**Goal:** the part that actually converts practice into an offer.

````
In codeforge/, build the interview-preparation layer on top of the C++ track.

1. MOCK INTERVIEW MODE — src/app/practice/cpp/mock/[setId]
   - 45 minutes, two problems, countdown timer always visible.
   - Topic tags, difficulty, hints, and the editorial are ALL hidden during the session. Not being told
     the topic is the entire point — that is the hardest part of a real interview.
   - No sample-test "Run" button for the first 5 minutes: forces reading the problem and planning
     before typing, which is the most common failure mode in real Google interviews.
   - A "thinking out loud" scratchpad panel next to the editor, saved with the attempt.
   - On finish: verdict per problem, time to first AC, and a post-mortem view unlocking the editorials.

2. SPACED REPETITION — the highest-leverage feature here.
   - Every solved problem gets nextReviewAt. Intervals 1d, 3d, 7d, 21d, 60d.
   - Interval RESETS if: hints were used, the editorial was revealed, or it took more than 3 attempts.
   - Dashboard surfaces "Due for review: N" above everything else.
   - Re-solving from scratch (starter code, no editorial) advances the interval.

3. WEAKNESS ANALYTICS — src/app/practice/cpp/analytics
   - Per-topic mastery from TopicStat: solved ratio, average attempts, average time to AC.
   - Explicitly name the two weakest topics and link to the next unsolved problem in each. Do not make
     the user interpret a chart to find out what to do next.
   - A verdict-distribution breakdown: someone with lots of TLE has a complexity problem, lots of WA
     is an edge-case problem, lots of RE is a C++ problem. Say which one it is in plain words.
   - A readiness estimate against a Google bar (e.g. "solved 68% of high-frequency mediums, 31% of
     hards") — be honest and specific, not motivational.

4. CONTEST MODE — timed sets of 4 problems, 2 hours, ICPC-style penalty scoring, personal history.

5. PATTERN CHEATSHEETS — one page per major pattern (sliding window, binary search on answer, monotonic
   stack, DSU, tree DP) with the canonical C++20 template, when to reach for it, and links to every
   problem in the track that uses it. This is what gets reread the night before an onsite.

Match the existing design system. Run `npx tsc --noEmit`.
````

---

### Phase 9 — AI mentor, retuned for CP

**Goal:** a mentor that builds independence instead of replacing it.

````
In codeforge/, rework the AI mentor for competitive programming. Read src/app/api/mentor/route.ts
first — it is pinned to claude-3-5-sonnet-20241022, accepts unvalidated `any` input, and has no
awareness of verdicts.

1. Update the model to a current one and validate the request body with zod.

2. New route /api/mentor/cpp that receives: problemId, userSource, latest JudgeResult, hintsUsed,
   attempts, and the conversation. Build the system prompt from real state, not from a static string.

3. The mentor must NEVER output a working solution unless attempts >= 5 AND the user explicitly types
   a confirmation phrase. Enforce this in the system prompt AND check the response server-side for
   large C++ code blocks before returning. A mentor that caves under pressure is worse than no mentor.

4. Make responses verdict-aware — this is the core of the feature:
   - TLE: do not discuss correctness. Ask what the complexity of their loop nest is, and what the
     constraints imply the target is. Lead them to the gap.
   - WA on a sample: ask them to hand-trace THAT specific input. Give the trace only if they try first.
   - WA only on hidden tests: ask what edge case they have not considered, given the constraints —
     empty input, single element, all-equal, overflow, negatives.
   - RE / SIGSEGV: point at bounds and recursion depth, and suggest re-running in learn profile so
     the sanitizer names the exact line.
   - CE: explain the C++ error in plain language. Compiler messages for template and iterator errors
     are genuinely unreadable and this is where a mentor earns its keep.
   - AC: review their code like a Google interviewer would. Complexity, naming, edge handling, and
     whether a cleaner approach exists. Praise something specific and real.

5. Add a "Complexity Check" action: the user states their believed time and space complexity BEFORE
   submitting; the mentor confirms or corrects it against their actual code. Stating complexity aloud
   and correctly is a graded part of a Google interview and almost no practice tool drills it.

6. Add streaming responses so the mentor feels immediate.

Run `npx tsc --noEmit`.
````

---

## 4. Execution notes

**Order matters.** 0 → 1 → 2 → 3 → 5 → 4 → 6 (waves) → 7 → 8 → 9. Phase 5 before Phase 4 is deliberate: validated content is worth more than a pretty editor, and the pipeline shapes what the UI needs to display.

**What you personally need to do, outside the AI:**

1. `brew install gcc` — before Phase 0.
2. Set `CPP_COMPILER` in `.env.local` to the path Phase 0 reports.
3. Stand up Postgres before Phase 7 (Docker locally, or Neon free tier).
4. Get an `ANTHROPIC_API_KEY` into `.env.local` before Phase 9 — the mentor route currently 500s without it.
5. **After every Phase 6 wave, actually solve 10 of the new problems yourself.** You will find broken statements and mistuned time limits that no validator catches. This is not optional QA; it is the only real signal on content quality.

**Rough scale:** Phases 0–5 and 7–9 are maybe 8–10 focused sessions. Phase 6 is the real cost — 8 waves at 15–25 problems each, and it is the phase that determines whether this works. Everything before it is scaffolding for it.

**One risk worth naming up front:** the highest-value thing you can do for a Google interview is solve hard problems and get honest feedback, and there are existing platforms that already do that. What this project can offer that they cannot is the sanitizer-backed learn profile, the complexity-check drill, and the spaced-repetition scheduler — three things no mainstream platform does well. If time gets tight, protect those and cut elsewhere.
