import Link from "next/link";
import { Code2, Sparkles } from "lucide-react";

import { navLinks } from "@/data/landing";
import { ButtonLink } from "@/components/ui/button";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#090910]/80 backdrop-blur-xl">
      <div className="mx-auto flex h-18 w-full max-w-7xl items-center justify-between px-5 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3 text-white">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#ff4fa2]/30 bg-[#ff4fa2]/16 text-[#ff77b6] shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]">
            <Code2 className="h-5 w-5" />
          </span>
          <div>
            <p className="font-semibold tracking-[-0.03em]">CodeForge</p>
            <p className="text-xs uppercase tracking-[0.24em] text-white/45">
              Practice-first learning
            </p>
          </div>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm text-white/60 transition hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ButtonLink href="/sign-in" variant="ghost" className="hidden sm:inline-flex">
            Sign in
          </ButtonLink>
          <ButtonLink href="/sign-up" className="group">
            Start free
            <Sparkles className="h-4 w-4 transition group-hover:rotate-12" />
          </ButtonLink>
        </div>
      </div>
    </header>
  );
}
