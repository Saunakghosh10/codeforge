import { previewMessages, sectionIntro } from "@/data/landing";
import { SectionHeading } from "@/components/landing/section-heading";

export function ExercisePreview() {
  const codeLines = [
    "type Submission = {",
    "  user: string;",
    "  testsPassed: number;",
    "  totalTests: number;",
    "};",
    "",
    "export function getCompletion(submission: Submission) {",
    "  return `${submission.testsPassed}/${submission.totalTests} passed`;",
    "}",
  ];

  return (
    <section id="preview" className="px-5 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow={sectionIntro.eyebrow}
          title={sectionIntro.title}
          description={sectionIntro.description}
        />

        <div className="mt-14 overflow-hidden rounded-[2rem] border border-white/10 bg-[#0c0c14] shadow-[0_32px_90px_rgba(0,0,0,0.4)]">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/8 bg-white/[0.03] px-5 py-4">
            <div className="flex items-center gap-4">
              <div className="flex gap-2">
                <span className="h-3 w-3 rounded-full bg-[#ff6b6b]" />
                <span className="h-3 w-3 rounded-full bg-[#ffd166]" />
                <span className="h-3 w-3 rounded-full bg-[#06d6a0]" />
              </div>
              <p className="font-mono text-xs uppercase tracking-[0.25em] text-white/35">
                app.codeforge.dev / journeys / typescript / functions
              </p>
            </div>
            <div className="rounded-full border border-[#ff4fa2]/20 bg-[#ff4fa2]/10 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.2em] text-[#ff77b6]">
              Premium dev-tool UX
            </div>
          </div>

          <div className="grid lg:grid-cols-[280px_minmax(0,1fr)_300px]">
            <aside className="border-b border-white/8 p-5 lg:border-b-0 lg:border-r">
              <p className="text-xs uppercase tracking-[0.25em] text-[#ff77b6]">
                Journey lesson
              </p>
              <h3 className="mt-3 text-xl font-semibold text-white">
                Returning typed summaries
              </h3>
              <p className="mt-4 text-sm leading-7 text-white/62">
                This exercise teaches concise return values, function signatures,
                and string formatting. Keep the helper deterministic and make the
                result easy to test.
              </p>
              <div className="mt-6 rounded-2xl border border-white/8 bg-white/[0.03] p-4">
                <p className="text-xs uppercase tracking-[0.18em] text-white/40">
                  Objective
                </p>
                <p className="mt-3 text-sm leading-7 text-white/70">
                  Implement a pure function that summarizes test completion for
                  the current submission and returns a human-readable string.
                </p>
              </div>
            </aside>

            <div className="border-b border-white/8 lg:border-b-0 lg:border-r">
              <div className="flex items-center gap-2 border-b border-white/8 px-4 py-3 text-sm text-white/45">
                <span className="rounded-full bg-[#ff4fa2]/10 px-3 py-1 text-[#ff77b6]">
                  Editor
                </span>
                <span className="rounded-full px-3 py-1">Console</span>
                <span className="rounded-full px-3 py-1">Tests</span>
              </div>
              <div className="grid grid-cols-[auto_1fr] gap-x-4 px-4 py-5 font-mono text-sm leading-8 text-white/80">
                {codeLines.map((line, index) => (
                  <div key={`${index}-${line}`} className="contents">
                    <span className="select-none text-right text-white/25">
                      {index + 1}
                    </span>
                    <span>{line}</span>
                  </div>
                ))}
              </div>
            </div>

            <aside className="p-5">
              <div className="flex items-center justify-between">
                <p className="text-xs uppercase tracking-[0.25em] text-white/40">
                  AI chat
                </p>
                <span className="flex items-center gap-2 text-xs text-emerald-300">
                  <span className="h-2 w-2 rounded-full bg-emerald-300" />
                  Live
                </span>
              </div>

              <div className="mt-4 space-y-3">
                {previewMessages.map((message, index) => (
                  <div
                    key={`${message.role}-${index}`}
                    className={
                      message.role === "user"
                        ? "ml-auto max-w-[88%] rounded-2xl border border-[#ff4fa2]/20 bg-[#ff4fa2]/12 px-4 py-3 text-sm leading-7 text-white"
                        : "max-w-[92%] rounded-2xl border border-white/8 bg-white/[0.03] px-4 py-3 text-sm leading-7 text-white/72"
                    }
                  >
                    {message.text}
                  </div>
                ))}
              </div>

              <div className="mt-4 rounded-2xl border border-white/8 bg-white/[0.03] px-4 py-3 text-sm text-white/40">
                Ask for a hint, debug help, or review after passing tests...
              </div>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}
