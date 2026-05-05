import Link from "next/link";
import { Code2, Globe, MessagesSquare, Newspaper, PanelsTopLeft } from "lucide-react";

import { footerColumns } from "@/data/landing";
import { ButtonLink } from "@/components/ui/button";

export function Footer() {
  return (
    <>
      <section id="cta" className="border-y border-white/10 bg-white/[0.03] px-5 py-24 text-center sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#ff4fa2]">
            Start now
          </p>
          <h2 className="mt-5 font-[family:var(--font-heading)] text-4xl font-semibold tracking-[-0.05em] text-white sm:text-6xl">
            Start writing code <span className="text-[#ff4fa2]">today.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-white/62">
            Join the practice-first platform for developers who want fluency,
            not just exposure.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <ButtonLink href="/sign-up" size="lg">
              Get started for free
            </ButtonLink>
            <ButtonLink href="/sign-in" variant="secondary" size="lg">
              Sign in
            </ButtonLink>
          </div>
          <p className="mt-5 text-sm text-white/38">
            No credit card required. Free forever for Chapter 1.
          </p>
        </div>
      </section>

      <footer className="px-5 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 border-b border-white/10 pb-12 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
            <div>
              <Link href="/" className="flex items-center gap-3 text-white">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#ff4fa2]/30 bg-[#ff4fa2]/16 text-[#ff77b6]">
                  <Code2 className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-semibold tracking-[-0.03em]">CodeForge</p>
                  <p className="text-xs uppercase tracking-[0.22em] text-white/45">
                    Write your first 10,000 lines
                  </p>
                </div>
              </Link>
              <p className="mt-5 max-w-sm text-sm leading-7 text-white/58">
                Six languages, hundreds of guided exercises, and an AI mentor
                that helps users learn by writing instead of watching.
              </p>
            </div>

            {footerColumns.map((column) => (
              <div key={column.title}>
                <p className="text-xs uppercase tracking-[0.22em] text-white/45">
                  {column.title}
                </p>
                <ul className="mt-5 space-y-3 text-sm text-white/60">
                  {column.links.map((link) => (
                    <li key={`${column.title}-${link}`}>
                      <a href="#" className="transition hover:text-white">
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="flex flex-col gap-6 pt-8 text-sm text-white/38 sm:flex-row sm:items-center sm:justify-between">
            <p>© 2026 CodeForge. All rights reserved.</p>
            <div className="flex items-center gap-3">
              {[Globe, MessagesSquare, PanelsTopLeft, Newspaper].map((Icon, index) => (
                <a
                  key={index}
                  href="#"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-white/50 transition hover:border-white/20 hover:text-white"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
