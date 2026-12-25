"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpLeft, Dumbbell, Menu, X } from "lucide-react";
import { NAV_LINKS } from "@/data/gym";
import { ThemeToggle } from "@/components/ThemeToggle";

function normalizePath(path: string): string {
  if (!path || path === "/") return "/";
  return path.endsWith("/") ? path.slice(0, -1) : path;
}

export function Navbar() {
  const pathname = normalizePath(usePathname() || "/");
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 px-4 pt-3 sm:px-6">
      <div className="mx-auto max-w-7xl">
        <div className="flex items-center justify-between gap-3 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/80 px-4 py-2.5 shadow-lg shadow-black/5 backdrop-blur-xl sm:px-5 dark:shadow-black/30">
          {/* لوگو */}
          <Link
            href="/"
            className="flex shrink-0 items-center gap-2.5 transition hover:opacity-90"
            onClick={() => setMobileOpen(false)}
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--accent-lime)] text-[var(--accent-lime-ink)] shadow-sm">
              <Dumbbell className="h-5 w-5" />
            </span>
            <div className="leading-tight">
              <span className="block text-sm font-black tracking-tight text-[var(--text-primary)] sm:text-base">
                آیرون‌پالس
              </span>
              <span className="block text-[10px] font-semibold tracking-widest text-[var(--text-secondary)]">
                IRONPULSE
              </span>
            </div>
          </Link>

          {/* لینک‌های دسکتاپ */}
          <nav
            aria-label="منوی اصلی"
            className="hidden items-center gap-1 lg:flex"
          >
            {NAV_LINKS.map((item) => {
              const isActive = normalizePath(item.href) === pathname;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative rounded-full px-4 py-2 text-sm font-medium transition ${
                    isActive
                      ? "bg-[var(--text-primary)]/10 font-bold text-[var(--text-primary)]"
                      : "text-[var(--text-secondary)] hover:bg-[var(--text-primary)]/5 hover:text-[var(--text-primary)]"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute right-1/2 bottom-1 h-1 w-1 translate-x-1/2 rounded-full bg-[var(--accent-lime)]" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* اکشن‌ها */}
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Link
              href="/register"
              className="hidden items-center gap-1.5 rounded-full bg-[var(--accent-lime)] px-4 py-2 text-xs font-extrabold text-[var(--accent-lime-ink)] transition hover:bg-[var(--accent-lime-hover)] sm:inline-flex sm:px-5 sm:py-2.5 sm:text-sm"
            >
              <span>ثبت‌نام</span>
              <ArrowUpLeft className="h-4 w-4" />
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "بستن منو" : "باز کردن منو"}
              aria-expanded={mobileOpen}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] transition hover:border-[var(--accent-lime)] lg:hidden cursor-pointer"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* منوی موبایل */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.nav
              aria-label="منوی موبایل"
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.2 }}
              className="mt-2 rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/95 p-4 shadow-xl backdrop-blur-xl lg:hidden"
            >
              <div className="flex flex-col gap-1">
                {NAV_LINKS.map((item) => {
                  const isActive = normalizePath(item.href) === pathname;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={`flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-semibold transition ${
                        isActive
                          ? "bg-[var(--accent-lime)] text-[var(--accent-lime-ink)]"
                          : "text-[var(--text-primary)] hover:bg-[var(--text-primary)]/5"
                      }`}
                    >
                      <span>{item.label}</span>
                      <ArrowUpLeft className="h-4 w-4 opacity-70" />
                    </Link>
                  );
                })}
                <Link
                  href="/register"
                  onClick={() => setMobileOpen(false)}
                  className="mt-2 flex items-center justify-center gap-2 rounded-2xl border border-[var(--accent-lime)] bg-[var(--accent-lime)]/15 px-4 py-3 text-sm font-extrabold text-[var(--text-primary)]"
                >
                  <span>ثبت‌نام و رزرو جلسه تست رایگان</span>
                  <ArrowUpLeft className="h-4 w-4" />
                </Link>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}