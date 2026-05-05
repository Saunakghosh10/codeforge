"use client";

import Link from "next/link";
import { Bookmark, Code2, Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useState } from "react";

import {
  dashboardDrawerItems,
  dashboardNavItems,
  dashboardProfileItems,
} from "@/data/dashboard";
import { cn } from "@/lib/utils";

export function DashboardNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const closeDrawer = () => setOpen(false);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#090910]/90 backdrop-blur-xl">
        <div className="mx-auto flex h-16 w-full max-w-[1280px] items-center justify-between px-5 sm:px-6 lg:px-7">
          <Link href="/" className="flex items-center gap-3 text-white">
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl border border-[#ff4fa2]/30 bg-[#ff4fa2]/16 text-[#ff77b6]">
              <Code2 className="h-5 w-5" />
            </span>
            <span className="text-lg font-semibold tracking-[-0.03em]">CodeForge</span>
          </Link>

          <nav className="hidden items-center gap-1 md:flex">
            {dashboardNavItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className={cn(
                  "rounded-full px-4 py-2 text-sm font-medium text-white/58 transition hover:bg-[#ff4fa2]/10 hover:text-[#ff77b6]",
                  pathname === item.href && "bg-[#ff4fa2]/10 text-[#ff77b6]",
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-2 md:flex">
            <div className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-2 text-sm">
              <span className="mr-1 text-amber-300">14</span>
              <span className="text-white/55">streak</span>
            </div>
            <div className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-2 text-sm">
              <span className="mr-1 text-[#ff77b6]">1,240</span>
              <span className="text-white/55">XP</span>
            </div>
            <Link
              href="/bookmarks"
              className={cn(
                "flex h-9 w-9 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] text-white/55 transition hover:border-white/20 hover:text-white",
                pathname === "/bookmarks" && "border-[#ff4fa2]/25 bg-[#ff4fa2]/10 text-[#ff77b6]",
              )}
              aria-label="Bookmarks"
            >
              <Bookmark className="h-4 w-4" />
            </Link>
            <Link
              href="/profile"
              className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#ff4fa2]/30 bg-[#ff4fa2]/12 text-xs font-semibold text-[#ff77b6]"
            >
              SK
            </Link>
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
        className={cn(
          "fixed inset-x-0 top-16 z-40 h-[calc(100vh-4rem)] bg-[#090910]/98 px-5 py-8 backdrop-blur-xl transition md:hidden",
          open ? "translate-x-0" : "translate-x-full",
        )}
      >
        <div className="mx-auto flex h-full max-w-7xl flex-col">
          <div className="space-y-2">
            {dashboardDrawerItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={closeDrawer}
                className={cn(
                  "block rounded-[1.25rem] border border-transparent bg-white/[0.03] px-4 py-4 text-base font-semibold text-white/72 transition hover:border-[#ff4fa2]/20 hover:bg-[#ff4fa2]/10 hover:text-[#ff77b6]",
                  pathname === item.href && "border-[#ff4fa2]/20 bg-[#ff4fa2]/10 text-[#ff77b6]",
                )}
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="my-5 h-px bg-white/10" />

          <div className="mt-auto space-y-2 border-t border-white/10 pt-6">
            {dashboardProfileItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={closeDrawer}
                className={cn(
                  "block rounded-[1.25rem] border border-white/10 bg-white/[0.03] px-4 py-4 text-base font-semibold text-white/72 transition hover:border-white/20 hover:text-white",
                  item.danger && "text-red-300 hover:text-red-200",
                )}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
