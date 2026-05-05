"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useState } from "react";

const snippets = [
  "fn main(){",
  "let x = 42;",
  "impl Trait",
  "struct Node",
  "use std::io",
  "async fn",
  "Vec::new()",
  "match x {",
  "pub mod",
  "Result<T>",
  "Option<T>",
  "Arc::new()",
  "Box::new()",
  "if let Some",
  "while let Ok",
  "return Err(",
] as const;

const quickLinks = [
  { href: "/#journeys", label: "Journeys", icon: "{" },
  { href: "/#preview", label: "Preview", icon: ">" },
  { href: "/pricing", label: "Pricing", icon: "$" },
  { href: "/sign-in", label: "Sign in", icon: "@" },
  { href: "/sign-up", label: "Sign up", icon: "+" },
] as const;

export function NotFoundPage() {
  const pathname = usePathname();
  const [typedPath, setTypedPath] = useState("");

  const rainColumns = useMemo(
    () =>
      Array.from({ length: 18 }, (_, index) => ({
        left: `${index * 5.8}%`,
        duration: `${8 + (index % 7) * 1.6}s`,
        delay: `${-(index % 6) * 2.4}s`,
        text: Array.from(
          { length: 12 },
          (_, snippetIndex) => snippets[(index + snippetIndex) % snippets.length],
        ).join(" "),
      })),
    [],
  );

  useEffect(() => {
    const targetPath = pathname || "/this/page/does/not/exist";
    let index = 0;

    const interval = window.setInterval(() => {
      index += 1;
      setTypedPath(targetPath.slice(0, index));

      if (index >= targetPath.length) {
        window.clearInterval(interval);
      }
    }, 45);

    return () => window.clearInterval(interval);
  }, [pathname]);

  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-5 pb-20 pt-28 text-center sm:px-6 lg:px-8">
      <div className="absolute inset-x-0 top-0 h-[30rem] bg-[radial-gradient(circle_at_top,_rgba(255,79,162,0.14),_transparent_60%)]" />
      <div className="pointer-events-none absolute inset-0 overflow-hidden opacity-[0.08]">
        {rainColumns.map((column, index) => (
          <div
            key={index}
            className="absolute top-[-100%] font-mono text-[13px] whitespace-nowrap text-[#ff4fa2] [writing-mode:vertical-rl] animate-[code-rain_linear_infinite]"
            style={{
              left: column.left,
              animationDuration: column.duration,
              animationDelay: column.delay,
            }}
          >
            {column.text}
          </div>
        ))}
      </div>

      <div className="relative z-10">
        <div className="bg-[linear-gradient(135deg,rgba(255,79,162,0.7),rgba(255,79,162,0.15))] bg-clip-text font-mono text-[clamp(100px,18vw,180px)] font-semibold leading-none tracking-[-0.08em] text-transparent">
          404
        </div>
        <h1 className="mt-4 font-[family:var(--font-heading)] text-3xl font-semibold tracking-[-0.05em] text-white sm:text-4xl">
          Lost in the codebase
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-8 text-white/60 sm:text-lg">
          Looks like this page doesn&apos;t exist, or maybe it moved during a
          refactor. Either way, the router can&apos;t find it.
        </p>
      </div>

      <div className="relative z-10 mt-10 w-full max-w-2xl overflow-hidden rounded-[2rem] border border-white/10 bg-[linear-gradient(180deg,rgba(19,19,31,0.98),rgba(12,12,20,0.98))] text-left shadow-[0_30px_100px_rgba(0,0,0,0.45)]">
        <div className="flex items-center gap-3 border-b border-white/10 bg-white/[0.03] px-5 py-4">
          <div className="flex gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff6b6b]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#ffd166]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#06d6a0]" />
          </div>
          <span className="font-mono text-xs uppercase tracking-[0.22em] text-white/35">
            codeforge — bash
          </span>
        </div>

        <div className="space-y-2 px-5 py-6 font-mono text-sm leading-8">
          <div className="text-white/80">
            <span className="text-[#ff77b6]">$</span> curl https://codeforge.dev
            <span>{typedPath}</span>
          </div>
          <div className="text-red-300">error[E0404]: cannot find page in scope</div>
          <div className="text-white/35"> --&gt; router.rs:404:1</div>
          <div className="text-white/35">|</div>
          <div>
            <span className="text-white/35">404 |</span>{" "}
            <span className="text-red-300">get_page(this_path)?</span>
          </div>
          <div>
            <span className="text-white/35">    |</span>{" "}
            <span className="text-red-300">^^^^^^^^^^^^^^^^^^^ `page` not found</span>
          </div>
          <div className="pt-2">
            <span className="text-emerald-300">help:</span>{" "}
            <span className="text-white/55">try one of these instead:</span>
          </div>
          <div className="text-white/35"> --&gt; /dashboard, /sign-in, /pricing</div>
          <div>
            <span className="text-[#ff77b6]">$</span>{" "}
            <span className="text-white/80">cd /dashboard</span>{" "}
            <span className="inline-block h-4 w-0.5 animate-pulse bg-[#ff4fa2] align-middle" />
          </div>
        </div>
      </div>

      <div className="relative z-10 mt-10 flex flex-wrap justify-center gap-3">
        <Link
          href="/dashboard"
          className="inline-flex h-12 items-center justify-center rounded-full border border-[#ff4fa2] bg-[#ff4fa2] px-6 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#ff2d93]"
        >
          Go to Dashboard
        </Link>
        <Link
          href="/"
          className="inline-flex h-12 items-center justify-center rounded-full border border-white/12 bg-white/[0.04] px-6 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:border-white/25 hover:bg-white/[0.08]"
        >
          Back to Home
        </Link>
      </div>

      <div className="relative z-10 mt-6 flex flex-wrap justify-center gap-3">
        {quickLinks.map((link) => (
          <Link
            key={link.label}
            href={link.href}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm font-medium text-white/60 transition hover:-translate-y-0.5 hover:border-white/20 hover:text-white"
          >
            <span className="font-mono text-[#ff77b6]">{link.icon}</span>
            {link.label}
          </Link>
        ))}
      </div>
    </section>
  );
}
