"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpLeft, Clock } from "lucide-react";
import { TRAINING_PROGRAMS } from "@/data/gym";
import { assetPath } from "@/lib/paths";

export function ProgramsSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:py-20">
      <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="inline-block rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-1 text-xs font-bold text-[var(--text-secondary)]">
            رشته‌ها و برنامه‌های تمرینی
          </span>
          <h2 className="mt-3 text-3xl font-black tracking-tight text-[var(--text-primary)] sm:text-4xl">
            برنامه‌ای دقیقاً متناسب با هدف شما
          </h2>
        </div>
        <Link
          href="/programs"
          className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-5 py-2.5 text-sm font-bold text-[var(--text-primary)] transition hover:border-[var(--accent-lime)]"
        >
          <span>مشاهده همه برنامه‌ها</span>
          <ArrowUpLeft className="h-4 w-4" />
        </Link>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {TRAINING_PROGRAMS.map((program, idx) => (
          <motion.article
            key={program.slug}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.4, delay: idx * 0.06 }}
            className="group relative flex h-[370px] flex-col justify-end overflow-hidden rounded-[1.75rem] border border-[var(--border-subtle)] bg-[#10130d]"
          >
            <img
              src={assetPath(program.image)}
              alt={program.title}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-black/92 via-black/45 to-black/10"
            />

            {/* برچسب بالای کارت */}
            <div className="absolute inset-x-4 top-4 flex items-center justify-between gap-2">
              <span className="rounded-full bg-black/55 px-3 py-1 text-[11px] font-bold text-[#c6f10e] backdrop-blur-md">
                {program.categoryLabel}
              </span>
              <Link
                href={`/programs#${program.slug}`}
                aria-label={`جزئیات ${program.title}`}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#c6f10e] text-[#0a0c08] transition group-hover:scale-110"
              >
                <ArrowUpLeft className="h-4 w-4" />
              </Link>
            </div>

            {/* متن پایین کارت */}
            <div className="relative z-10 p-5 text-white">
              <p className="mb-1.5 flex items-center gap-1.5 text-xs text-white/75">
                <Clock className="h-3.5 w-3.5 text-[#c6f10e]" />
                <span>{program.duration}</span>
              </p>
              <h3 className="text-lg font-black">{program.title}</h3>
              <p className="mt-1.5 text-xs leading-6 text-white/80">
                {program.shortDesc}
              </p>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}