"use client";

import Link from "next/link";
import { Code2, Menu, X } from "lucide-react";
import { useState } from "react";

import { ButtonLink } from "@/components/ui/button";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/#features", label: "About" },
  { href: "/pricing", label: "Pricing" },
] as const;

export function AuthNav() {
  const [open, setOpen] = useState(false);

  const closeDrawer = () => setOpen(false);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#090910]/92 backdrop-blur-xl">
        <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-5 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="flex items-center gap-3 text-white"
            onClick={closeDrawer}
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl border border-[#ff4fa2]/30 bg-[#ff4fa2]/16 text-[#ff77b6]">
              <Code2 className="h-5 w-5" />
            </span>
            <div>
              <p className="font-semibold tracking-[-0.03em]">CodeForge</p>
              <p className="text-xs uppercase tracking-[0.24em] text-white/45">
                Practice-first learning
              </p>
            </div>
          </Link>

          <nav className="hidden items-center gap-2 md:flex">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="rounded-full px-4 py-2 text-sm text-white/60 transition hover:bg-[#ff4fa2]/10 hover:text-[#ff77b6]"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-2 md:flex">
            <ButtonLink href="/sign-in" variant="ghost">
              Sign in
            </ButtonLink>
            <ButtonLink href="/sign-up">Start for free</ButtonLink>
          </div>

          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((current) => !current)}
            className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] text-white/70 transition hover:border-white/20 hover:text-white md:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </header>

      <div
        className={`fixed inset-x-0 top-16 z-40 h-[calc(100vh-4rem)] bg-[#090910]/98 px-5 py-8 backdrop-blur-xl transition ${
          open ? "translate-x-0" : "translate-x-full"
        } md:hidden`}
      >
        <div className="mx-auto flex h-full max-w-7xl flex-col">
          <p className="px-4 text-xs uppercase tracking-[0.28em] text-white/35">
            Menu
          </p>
          <div className="mt-4 space-y-2">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={closeDrawer}
                className="block rounded-[1.25rem] border border-transparent bg-white/[0.03] px-4 py-4 text-base font-semibold text-white/72 transition hover:border-[#ff4fa2]/20 hover:bg-[#ff4fa2]/10 hover:text-[#ff77b6]"
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="mt-auto space-y-3 border-t border-white/10 pt-6">
            <ButtonLink href="/sign-in" variant="ghost" className="w-full" onClick={closeDrawer}>
              Sign in
            </ButtonLink>
            <ButtonLink href="/sign-up" className="w-full" onClick={closeDrawer}>
              Start for free
            </ButtonLink>
          </div>
        </div>
      </div>
    </>
  );
}
