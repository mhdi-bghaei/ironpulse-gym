"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpLeft,
  Calendar,
  Check,
  Clock,
  Dumbbell,
  Layers,
} from "lucide-react";
import { TRAINING_PROGRAMS, type ProgramItem } from "@/data/gym";
import { assetPath } from "@/lib/paths";

type CategoryFilter = "all" | ProgramItem["category"];

const FILTERS: { id: CategoryFilter; label: string }[] = [
  { id: "all", label: "همه برنامه‌ها" },
  { id: "muscle", label: "عضله‌سازی" },
  { id: "fatloss", label: "چربی‌سوزی" },
  { id: "coaching", label: "مربی خصوصی" },
  { id: "functional", label: "فانکشنال و اصلاحی" },
];

export function ProgramsClient() {
  const [selected, setSelected] = useState<CategoryFilter>("all");

  const filtered =
    selected === "all"
      ? TRAINING_PROGRAMS
      : TRAINING_PROGRAMS.filter((p) => p.category === selected);

  return (
    <div className="mx-auto max-w-7xl px-4 pt-6 pb-12 sm:px-6">
      {/* هدر */}
      <div className="mb-10 flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-1 text-xs font-bold text-[var(--text-secondary)]">
            <Dumbbell className="h-3.5 w-3.5" />
            برنامه‌های تمرینی تخصصی
          </span>
          <h1 className="mt-4 text-3xl font-black tracking-tight text-[var(--text-primary)] sm:text-5xl">
            مسیر تمرینت را دقیق انتخاب کن
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-8 text-[var(--text-secondary)] sm:text-base">
            هر برنامه بر اساس سطح آمادگی جسمانی، سابقه تمرین و زمان آزاد شما تنظیم
            می‌شود و در پنل کاربری به‌صورت چک‌لیست روزانه در اختیارتان قرار می‌گیرد.
          </p>
        </div>

        {/* فیلتر دسته‌بندی */}
        <div className="flex flex-wrap gap-2">
          {FILTERS.map((filter) => {
            const isActive = selected === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                onClick={() => setSelected(filter.id)}
                className={`relative rounded-full border px-4 py-2 text-xs font-bold transition sm:text-sm cursor-pointer ${
                  isActive
                    ? "border-[var(--accent-lime)] text-[var(--accent-lime-ink)]"
                    : "border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:border-[var(--accent-lime)]/60 hover:text-[var(--text-primary)]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="programFilterPill"
                    className="absolute inset-0 rounded-full bg-[var(--accent-lime)]"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{filter.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* لیست جزئیات برنامه‌ها */}
      <div className="space-y-7">
        {filtered.map((program, idx) => (
          <motion.article
            key={program.slug}
            id={program.slug}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: idx * 0.05 }}
            className="scroll-mt-24 grid overflow-hidden rounded-[2rem] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] lg:grid-cols-12"
          >
            {/* تصویر */}
            <div className="relative min-h-[260px] bg-[#10130d] lg:col-span-5">
              <img
                src={assetPath(program.image)}
                alt={program.title}
                loading={idx === 0 ? "eager" : "lazy"}
                className="h-full w-full object-cover"
              />
              <span className="absolute top-4 right-4 rounded-full bg-black/65 px-3.5 py-1 text-xs font-bold text-[#c6f10e] backdrop-blur-md">
                {program.categoryLabel}
              </span>
            </div>

            {/* محتوا */}
            <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
              <div>
                <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-[var(--text-secondary)]">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--bg-surface)] px-3 py-1">
                    <Clock className="h-3.5 w-3.5" />
                    {program.duration}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--bg-surface)] px-3 py-1">
                    <Calendar className="h-3.5 w-3.5" />
                    {program.daysPerWeek}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--bg-surface)] px-3 py-1">
                    <Layers className="h-3.5 w-3.5" />
                    سطح: {program.level}
                  </span>
                </div>

                <h2 className="mt-4 text-2xl font-black text-[var(--text-primary)] sm:text-3xl">
                  {program.title}
                </h2>
                <p className="mt-3 text-sm leading-8 text-[var(--text-secondary)]">
                  {program.fullDesc}
                </p>

                <ul className="mt-5 grid gap-2.5 sm:grid-cols-1">
                  {program.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-[var(--text-primary)]"
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--accent-lime)] text-[var(--accent-lime-ink)]">
                        <Check className="h-3.5 w-3.5" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-2">
                  {program.focusAreas.map((area) => (
                    <span
                      key={area}
                      className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1 text-xs font-semibold text-[var(--text-secondary)]"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-[var(--border-subtle)] pt-5">
                <Link
                  href={
                    program.category === "coaching"
                      ? "/register?plan=vip"
                      : "/register?plan=pro"
                  }
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--accent-lime)] px-6 py-3 text-sm font-black text-[var(--accent-lime-ink)] transition hover:bg-[var(--accent-lime-hover)]"
                >
                  <span>درخواست این برنامه</span>
                  <ArrowUpLeft className="h-4 w-4" />
                </Link>
                <Link
                  href="/nutrition"
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] px-5 py-3 text-xs font-bold text-[var(--text-primary)] transition hover:border-[var(--accent-lime)] sm:text-sm"
                >
                  <span>محاسبه کالری برای این هدف</span>
                </Link>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  );
}