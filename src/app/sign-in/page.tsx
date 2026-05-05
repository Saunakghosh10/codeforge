import type { Metadata } from "next";

import { AuthNav } from "@/components/auth/auth-nav";
import { SignInForm } from "@/components/auth/sign-in-form";

export const metadata: Metadata = {
  title: "Sign In | CodeForge",
  description: "Sign in to continue your CodeForge journey.",
};

export default function SignInPage() {
  return (
    <>
      <AuthNav />
      <main className="relative min-h-screen overflow-hidden px-5 pb-16 pt-28 sm:px-6 lg:px-8">
        <div className="absolute inset-x-0 top-0 h-[28rem] bg-[radial-gradient(circle_at_top,_rgba(255,79,162,0.18),_transparent_60%)]" />
        <div className="absolute left-1/2 top-28 h-72 w-72 -translate-x-1/2 rounded-full bg-[#ff4fa2]/10 blur-[140px]" />

        <div className="relative mx-auto grid min-h-[calc(100vh-7rem)] max-w-7xl gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <section className="max-w-2xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-[#ff4fa2]/20 bg-[#ff4fa2]/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-[#ff77b6]">
              <span className="h-2 w-2 rounded-full bg-[#ff4fa2]" />
              Continue your journey
            </p>
            <h1 className="mt-8 font-[family:var(--font-heading)] text-5xl font-semibold leading-[0.95] tracking-[-0.06em] text-white sm:text-6xl">
              Pick up right where your last streak left off.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-white/62">
              Your exercises, AI chat history, saved progress, and language
              journeys are waiting. This page is set up so we can swap the mock
              handlers to Clerk later without redesigning the flow.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {[
                { label: "Streaks", value: "14 days" },
                { label: "AI reviews", value: "2,300+" },
                { label: "Journeys", value: "6 active" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-[1.5rem] border border-white/10 bg-white/[0.03] p-5"
                >
                  <p className="text-xs uppercase tracking-[0.22em] text-white/35">
                    {item.label}
                  </p>
                  <p className="mt-3 text-2xl font-semibold tracking-[-0.04em] text-white">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <div className="relative flex justify-center lg:justify-end">
            <SignInForm />
          </div>
        </div>
      </main>
    </>
  );
}
