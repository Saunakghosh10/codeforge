"use client";

import Link from "next/link";
import {
  ArrowLeft,
  Bookmark,
  Bot,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CircleHelp,
  ClipboardList,
  Clock3,
  FileCode2,
  Flag,
  NotebookPen,
  Play,
  RotateCcw,
  Send,
  Sparkles,
  SquareTerminal,
  X,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";

import {
  exerciseAiResponses,
  exerciseAiSeedMessages,
  exerciseLesson,
  exerciseMeta,
  exerciseSolvedCode,
  exerciseStarterCode,
  exerciseTests,
} from "@/data/exercise";
import { cn } from "@/lib/utils";

type ExerciseTab = "editor" | "console" | "tests";
type Message = { role: "assistant" | "user" | "system"; text: string };

function formatTime(totalSeconds: number) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

export function ExerciseWorkspace() {
  const [activeTab, setActiveTab] = useState<ExerciseTab>("editor");
  const [runState, setRunState] = useState<"idle" | "running" | "done">("idle");
  const [testsState, setTestsState] = useState<"idle" | "running" | "done">("idle");
  const [testsOpen, setTestsOpen] = useState<Record<string, boolean>>({});
  const [openSections, setOpenSections] = useState({ timer: false, notes: false });
  const [timerSeconds, setTimerSeconds] = useState(25 * 60);
  const [timerRunning, setTimerRunning] = useState(false);
  const [notes, setNotes] = useState(
    "Tip: Rust functions implicitly return the last expression.",
  );
  const [messages, setMessages] = useState<Message[]>(
    exerciseAiSeedMessages.map((message) => ({
      role: message.role,
      text: message.text,
    })),
  );
  const [aiInput, setAiInput] = useState("");
  const [responseIndex, setResponseIndex] = useState(0);
  const [showSuccess, setShowSuccess] = useState(false);
  const [codeVersion, setCodeVersion] = useState<"starter" | "solved">("starter");
  const timerRef = useRef<number | null>(null);
  const aiScrollRef = useRef<HTMLDivElement | null>(null);

  const codeLines = codeVersion === "solved" ? exerciseSolvedCode : exerciseStarterCode;
  const outputLabel =
    runState === "running" ? "Compiling..." : runState === "done" ? "Done (0.42s)" : "Ready";

  const outputLines = useMemo(() => {
    if (runState === "running") {
      return ["$ cargo run", "Compiling solution v0.1.0..."];
    }

    if (runState === "done") {
      return [
        "$ cargo run",
        "Compiling solution v0.1.0...",
        "warning: function is never called: `increment`",
        "Finished dev in 0.42s",
        "6",
      ];
    }

    return ["Press Run to execute your code"];
  }, [runState]);

  useEffect(() => {
    if (!timerRunning) return;

    timerRef.current = window.setInterval(() => {
      setTimerSeconds((current) => {
        if (current <= 1) {
          window.clearInterval(timerRef.current ?? undefined);
          timerRef.current = null;
          setTimerRunning(false);
          return 0;
        }

        return current - 1;
      });
    }, 1000);

    return () => {
      if (timerRef.current) {
        window.clearInterval(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [timerRunning]);

  useEffect(() => {
    if (aiScrollRef.current) {
      aiScrollRef.current.scrollTop = aiScrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleRun = () => {
    setActiveTab("console");
    setRunState("running");
    window.setTimeout(() => setRunState("done"), 1000);
  };

  const handleTests = () => {
    setActiveTab("tests");
    setTestsState("running");
    setCodeVersion("solved");
    window.setTimeout(() => {
      setTestsState("done");
      setShowSuccess(true);
      setTestsOpen({
        tc1: true,
        tc2: false,
        tc3: false,
      });
    }, 1400);
  };

  const sendAiMessage = () => {
    const next = aiInput.trim();
    if (!next) return;

    setMessages((current) => [...current, { role: "user", text: next }]);
    setAiInput("");

    window.setTimeout(() => {
      setMessages((current) => [
        ...current,
        {
          role: "assistant",
          text: exerciseAiResponses[responseIndex % exerciseAiResponses.length],
        },
      ]);
      setResponseIndex((current) => current + 1);
    }, 500);
  };

  const requestAiFeedback = () => {
    setShowSuccess(false);
    setMessages((current) => [
      ...current,
      { role: "system", text: "All tests passed. Requesting AI feedback..." },
    ]);

    window.setTimeout(() => {
      setMessages((current) => [
        ...current,
        {
          role: "assistant",
          text: "Great work. Your solution is clean and idiomatic. Using implicit return with no semicolon is exactly the Rust style we want here. One small improvement for larger codebases: add a short doc comment like `/// Returns n incremented by 1.` above the function so it shows up in generated docs.",
        },
      ]);
    }, 700);
  };

  return (
    <>
      <main className="flex h-[calc(100vh-4rem)] overflow-hidden pt-16">
        <aside className="hidden w-[360px] shrink-0 border-r border-white/10 bg-[#0f0f1a] lg:flex lg:flex-col">
          <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
            <Link
              href={exerciseMeta.backHref}
              className="inline-flex items-center gap-2 text-sm text-white/55 transition hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" />
              {exerciseMeta.backLabel}
            </Link>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#ff4fa2]/20 bg-[#ff4fa2]/10 px-3 py-1 text-xs font-semibold text-[#ff77b6]">
              <Flag className="h-3 w-3" />
              {exerciseMeta.journeyLabel}
            </span>
          </div>

          <div className="border-b border-white/10 px-5 py-4">
            <div className="mb-2 flex items-center justify-between text-xs uppercase tracking-[0.14em] text-white/40">
              <span>{exerciseMeta.progressLabel}</span>
              <span className="font-mono text-[#ff77b6]">{exerciseMeta.progressText}</span>
            </div>
            <div className="h-1.5 overflow-hidden rounded-full bg-white/8">
              <div
                className="h-full rounded-full bg-rose-300"
                style={{ width: `${exerciseMeta.progressValue}%` }}
              />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto px-5 py-6">
            <p className="text-xs text-white/45">{exerciseMeta.problemTag}</p>
            <h1 className="mt-2 text-2xl font-semibold tracking-[-0.05em] text-white">
              {exerciseMeta.title}
            </h1>

            <div className="mt-6">
              <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-white/45">
                <FileCode2 className="h-4 w-4 text-[#ff77b6]" />
                {exerciseLesson.heading}
              </p>
              <div className="mt-3 space-y-4 text-sm leading-7 text-white/58">
                {exerciseLesson.description.split("\n\n").map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div className="mt-5 rounded-[1.2rem] border border-white/10 bg-[#08080e] p-4 font-mono text-[12.5px] leading-7 text-white/72">
              {exerciseLesson.example.map((line, index) => (
                <div key={`${line}-${index}`}>{line || <span>&nbsp;</span>}</div>
              ))}
            </div>

            <div className="mt-6">
              <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-white/45">
                <ClipboardList className="h-4 w-4 text-[#ff77b6]" />
                Instructions
              </p>
              <div className="mt-3 rounded-[1rem] border border-white/10 border-l-[3px] border-l-[#ff4fa2] bg-[#161625] p-4 text-sm leading-7 text-white/58">
                {exerciseLesson.instructions.split("\n\n").map((paragraph) => (
                  <p key={paragraph} className="mb-3 last:mb-0">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          </div>

          <div className={cn("border-t border-white/10", openSections.timer && "bg-white/[0.02]")}>
            <button
              type="button"
              onClick={() =>
                setOpenSections((current) => ({ ...current, timer: !current.timer }))
              }
              className="flex w-full items-center justify-between px-5 py-4 text-sm font-semibold text-white/60 transition hover:text-white"
            >
              <span className="inline-flex items-center gap-2">
                <Clock3 className="h-4 w-4" />
                Timer
              </span>
              <ChevronDown
                className={cn("h-4 w-4 transition", openSections.timer && "rotate-180")}
              />
            </button>
            {openSections.timer ? (
              <div className="px-5 pb-5">
                <div className="py-2 text-center font-mono text-3xl font-semibold text-white">
                  {formatTime(timerSeconds)}
                </div>
                <div className="mt-2 flex justify-center gap-2">
                  <button
                    type="button"
                    onClick={() => setTimerRunning((current) => !current)}
                    className={cn(
                      "rounded-xl border px-4 py-2 text-xs font-semibold transition",
                      timerRunning
                        ? "border-white/10 bg-white/[0.04] text-white/60 hover:text-white"
                        : "border-emerald-300/25 bg-emerald-300/10 text-emerald-300",
                    )}
                  >
                    {timerRunning ? "Pause" : "Start"}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setTimerRunning(false);
                      setTimerSeconds(25 * 60);
                    }}
                    className="rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2 text-xs font-semibold text-white/60 transition hover:text-white"
                  >
                    Reset
                  </button>
                </div>
              </div>
            ) : null}
          </div>

          <div className={cn("border-t border-white/10", openSections.notes && "bg-white/[0.02]")}>
            <button
              type="button"
              onClick={() =>
                setOpenSections((current) => ({ ...current, notes: !current.notes }))
              }
              className="flex w-full items-center justify-between px-5 py-4 text-sm font-semibold text-white/60 transition hover:text-white"
            >
              <span className="inline-flex items-center gap-2">
                <NotebookPen className="h-4 w-4" />
                Notes
              </span>
              <ChevronDown
                className={cn("h-4 w-4 transition", openSections.notes && "rotate-180")}
              />
            </button>
            {openSections.notes ? (
              <div className="px-5 pb-5">
                <textarea
                  value={notes}
                  onChange={(event) => setNotes(event.target.value)}
                  className="min-h-28 w-full resize-y rounded-[1rem] border border-white/10 bg-[#161625] px-4 py-3 text-sm leading-7 text-white outline-none placeholder:text-white/25 focus:border-[#ff4fa2]/35"
                  placeholder="Write notes about this problem..."
                />
              </div>
            ) : null}
          </div>
        </aside>

        <section className="flex min-w-0 flex-1 flex-col">
          <div className="flex items-center justify-between gap-4 border-b border-white/10 bg-[#161625] px-4 py-3">
            <div className="flex items-center gap-2 text-sm font-semibold text-white">
              <button
                type="button"
                className="flex h-7 w-7 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-white/50 transition hover:text-white"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-amber-300" />
                <span>{exerciseMeta.currentProblemLabel}</span>
                <span className="font-normal text-white/45">
                  {exerciseMeta.currentProblemName}
                </span>
              </div>
              <button
                type="button"
                className="flex h-7 w-7 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-white/50 transition hover:text-white"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>

            <Link
              href="#"
              className="inline-flex items-center gap-2 text-xs text-white/45 transition hover:text-white"
            >
              <CircleHelp className="h-3.5 w-3.5" />
              Feedback or Report Issue
            </Link>
          </div>

          <div className="flex flex-wrap items-center gap-2 border-b border-white/10 bg-[#0f0f1a] px-3 py-2">
            {[
              { id: "editor", label: "Editor", icon: FileCode2 },
              { id: "console", label: "Console Output", icon: SquareTerminal },
              { id: "tests", label: "Tests", icon: CheckCircle2 },
            ].map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;

              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id as ExerciseTab)}
                  className={cn(
                    "inline-flex items-center gap-2 rounded-xl border px-4 py-2 text-sm transition",
                    active
                      ? "border-white/10 bg-[#161625] text-white"
                      : "border-transparent text-white/35 hover:bg-white/[0.03] hover:text-white/55",
                  )}
                >
                  <Icon className="h-4 w-4" />
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2 border-b border-white/10 px-3 py-2">
            <button
              type="button"
              onClick={handleRun}
              className="inline-flex h-10 items-center justify-center gap-2 rounded-xl border border-[#ff4fa2] bg-[#ff4fa2] px-4 text-sm font-semibold text-white transition hover:bg-[#ff2d93]"
            >
              <Play className="h-4 w-4 fill-current" />
              Run
            </button>
            <button
              type="button"
              onClick={handleTests}
              className="inline-flex h-10 items-center justify-center gap-2 rounded-xl border border-emerald-300/25 bg-emerald-300/10 px-4 text-sm font-semibold text-emerald-300 transition hover:bg-emerald-300/15"
            >
              <CheckCircle2 className="h-4 w-4" />
              Test
            </button>
            <button
              type="button"
              className="inline-flex h-10 items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-4 text-sm text-white/55"
            >
              <RotateCcw className="h-4 w-4" />
              History
            </button>
            <button
              type="button"
              onClick={() => {
                setCodeVersion("starter");
                setRunState("idle");
                setTestsState("idle");
                setShowSuccess(false);
              }}
              className="inline-flex h-10 items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-4 text-sm text-white/55"
            >
              <RotateCcw className="h-4 w-4" />
              Reset
            </button>
            <div className="ml-auto flex items-center gap-2 text-xs text-white/30">
              <button
                type="button"
                className="rounded-lg border border-white/10 bg-[#08080e] px-3 py-1 font-mono text-[11px] text-white/35"
              >
                VIM
              </button>
              <span>Rust 1.80</span>
            </div>
          </div>

          {activeTab === "editor" ? (
            <div className="flex-1 overflow-auto bg-[#08080e] px-5 py-4 font-mono text-[13.5px] leading-8 text-white/80">
              {codeLines.map((line, index) => (
                <div key={`${line}-${index}`} className="flex items-start">
                  <span className="w-10 shrink-0 pr-4 text-right text-xs text-white/25">
                    {index + 1}
                  </span>
                  <span>{line || <span>&nbsp;</span>}</span>
                </div>
              ))}
            </div>
          ) : null}

          {activeTab === "console" ? (
            <div className="flex flex-1 flex-col bg-[#08080e]">
              <div className="flex items-center justify-between border-b border-white/10 bg-[#161625] px-4 py-2">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/45">
                  Output
                </p>
                <p
                  className={cn(
                    "text-xs",
                    runState === "idle" && "text-white/30",
                    runState === "running" && "text-amber-300",
                    runState === "done" && "text-emerald-300",
                  )}
                >
                  {outputLabel}
                </p>
              </div>
              <div className="px-5 py-4 font-mono text-sm leading-7">
                {outputLines.map((line, index) => (
                  <p
                    key={`${line}-${index}`}
                    className={cn(
                      line === "6" && "text-emerald-300",
                      line.includes("warning") && "text-amber-300",
                      !line.includes("warning") && line !== "6" && "text-white/55",
                    )}
                  >
                    {line}
                  </p>
                ))}
              </div>
            </div>
          ) : null}

          {activeTab === "tests" ? (
            <div className="flex-1 overflow-auto bg-[#0f0f1a] px-4 py-4">
              <div className="mb-4 flex items-center justify-between gap-3">
                <p className="text-sm font-semibold text-white">Test Results</p>
                <p
                  className={cn(
                    "text-sm",
                    testsState === "idle" && "text-white/30",
                    testsState === "running" && "text-amber-300",
                    testsState === "done" && "text-emerald-300",
                  )}
                >
                  {testsState === "idle"
                    ? "Run tests to see results"
                    : testsState === "running"
                      ? "Running..."
                      : "All Tests Passing ✓"}
                </p>
              </div>

              <div className="space-y-3">
                {exerciseTests.map((test) => {
                  const passed = testsState === "done";
                  const running = testsState === "running";
                  const open = testsOpen[test.id];

                  return (
                    <div
                      key={test.id}
                      className="overflow-hidden rounded-[1.2rem] border border-white/10 bg-white/[0.03]"
                    >
                      <button
                        type="button"
                        onClick={() =>
                          setTestsOpen((current) => ({
                            ...current,
                            [test.id]: !current[test.id],
                          }))
                        }
                        className="flex w-full items-center gap-3 px-4 py-3 text-left"
                      >
                        <span className="text-xs text-white/45">{test.label}</span>
                        <span className="flex-1 text-sm font-semibold text-white">
                          {test.title}
                        </span>
                        <span
                          className={cn(
                            "rounded-full px-3 py-1 text-xs font-semibold",
                            testsState === "idle" && "bg-white/[0.04] text-white/35",
                            running && "bg-white/[0.04] text-amber-300",
                            passed && "bg-emerald-300/12 text-emerald-300",
                          )}
                        >
                          {testsState === "idle"
                            ? "Pending"
                            : running
                              ? "Running..."
                              : "Passing"}
                        </span>
                      </button>
                      {open ? (
                        <div className="border-t border-white/10 px-4 py-4 font-mono text-xs leading-6 text-white/55">
                          <p className="text-white/35">{"// "}{test.id}()</p>
                          <p className="mt-2">
                            Expected output:{" "}
                            <span className="text-emerald-300">{test.expected}</span>
                          </p>
                          <p>
                            Your output:{" "}
                            <span className={passed ? "text-emerald-300" : "text-white/35"}>
                              {passed ? test.expected : "—"}
                            </span>
                          </p>
                        </div>
                      ) : null}
                    </div>
                  );
                })}
              </div>
            </div>
          ) : null}
        </section>

        <aside className="hidden w-[340px] shrink-0 border-l border-white/10 bg-[#0f0f1a] xl:flex xl:flex-col">
          <div className="flex items-center justify-between border-b border-white/10 bg-[#161625] px-4 py-3">
            <div className="flex items-center gap-2 text-sm font-semibold text-white">
              <span className="h-2 w-2 rounded-full bg-emerald-300" />
              AI Mentor
            </div>
            <div className="flex items-center gap-3 text-xs text-white/30">
              <span>claude-sonnet</span>
              <button type="button" className="text-white/35 transition hover:text-white">
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div ref={aiScrollRef} className="flex-1 space-y-3 overflow-y-auto p-4">
            {messages.map((message, index) => (
              <div
                key={`${message.role}-${index}`}
                className={cn(
                  "rounded-2xl px-4 py-3 text-sm leading-7",
                  message.role === "assistant" &&
                    "border border-white/10 bg-white/[0.03] text-white/65",
                  message.role === "user" &&
                    "ml-auto max-w-[88%] border border-[#ff4fa2]/20 bg-[#ff4fa2]/10 text-white",
                  message.role === "system" &&
                    "border border-emerald-300/15 bg-emerald-300/[0.06] text-center text-emerald-300",
                )}
              >
                {message.text}
              </div>
            ))}
          </div>

          <div className="px-4 pb-2 text-center text-[11px] text-white/28">
            Shift+Enter for new line · Enter to send
          </div>
          <div className="border-t border-white/10 p-3">
            <div className="flex items-end gap-2">
              <textarea
                rows={1}
                value={aiInput}
                onChange={(event) => setAiInput(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" && !event.shiftKey) {
                    event.preventDefault();
                    sendAiMessage();
                  }
                }}
                placeholder="Ask about this problem..."
                className="min-h-10 flex-1 resize-none rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2 text-sm text-white outline-none placeholder:text-white/25 focus:border-[#ff4fa2]/35"
              />
              <button
                type="button"
                onClick={sendAiMessage}
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#ff4fa2] text-white transition hover:bg-[#ff2d93]"
              >
                <Send className="h-4 w-4" />
              </button>
            </div>
          </div>
        </aside>

        <div className="fixed bottom-4 right-4 z-30 xl:hidden">
          <button
            type="button"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-[#ff4fa2]/20 bg-[#ff4fa2] px-5 text-sm font-semibold text-white shadow-[0_18px_60px_rgba(255,79,162,0.3)]"
          >
            <Bot className="h-4 w-4" />
            AI Mentor
          </button>
        </div>

        <div className="fixed right-4 top-20 z-30 hidden lg:block xl:hidden">
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-white/60"
            title="Bookmarks"
          >
            <Bookmark className="h-4 w-4" />
          </button>
        </div>
      </main>

      <div
        className={cn(
          "fixed inset-0 z-[70] flex items-center justify-center bg-black/70 px-4 backdrop-blur-md transition",
          showSuccess ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0",
        )}
      >
        <div className="w-full max-w-[400px] rounded-[2rem] border border-white/15 bg-[#161625] p-8 text-center shadow-[0_30px_90px_rgba(0,0,0,0.5)]">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border-2 border-emerald-300/25 bg-emerald-300/10 text-emerald-300">
            <CheckCircle2 className="h-8 w-8" />
          </div>
          <h2 className="mt-5 text-3xl font-semibold tracking-[-0.05em] text-white">
            Success!
          </h2>
          <p className="mt-2 text-sm text-white/55">
            You&apos;ve completed this problem.
          </p>
          <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#ff4fa2]/20 bg-[#ff4fa2]/10 px-4 py-2 text-sm font-semibold text-[#ff77b6]">
            <Sparkles className="h-4 w-4" />
            +50 XP earned
          </div>

          <div className="mt-6 space-y-3">
            <button
              type="button"
              onClick={requestAiFeedback}
              className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#ff4fa2] px-5 text-sm font-semibold text-white transition hover:bg-[#ff2d93]"
            >
              <Sparkles className="h-4 w-4" />
              Get AI Feedback in Chat
            </button>

            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setShowSuccess(false)}
                className="flex-1 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm font-medium text-white transition hover:border-white/20"
              >
                Review Code
              </button>
              <button
                type="button"
                onClick={() => setShowSuccess(false)}
                className="flex-1 rounded-xl border border-[#ff4fa2]/20 bg-[#ff4fa2]/10 px-4 py-3 text-sm font-medium text-[#ff77b6] transition hover:bg-[#ff4fa2]/15"
              >
                Next Problem
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
