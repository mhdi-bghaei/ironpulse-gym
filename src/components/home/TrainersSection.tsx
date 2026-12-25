"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpLeft, Award } from "lucide-react";
import { TRAINERS } from "@/data/gym";
import { assetPath } from "@/lib/paths";

export function TrainersSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:py-20">
      <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="inline-block rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-1 text-xs font-bold text-[var(--text-secondary)]">
            کادر فنی و مربیان
          </span>
          <h2 className="mt-3 text-3xl font-black tracking-tight text-[var(--text-primary)] sm:text-4xl">
            در کنار بهترین‌ها تمرین کنید
          </h2>
        </div>
        <Link
          href="/about#trainers"
          className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-5 py-2.5 text-sm font-bold text-[var(--text-primary)] transition hover:border-[var(--accent-lime)]"
        >
          <span>معرفی کامل مربیان</span>
          <ArrowUpLeft className="h-4 w-4" />
        </Link>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {TRAINERS.map((trainer, idx) => (
          <motion.article
            key={trainer.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.4, delay: idx * 0.08 }}
            className="group overflow-hidden rounded-[1.75rem] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] transition hover:border-[var(--accent-lime)]"
          >
            <div className="relative aspect-[3/4] overflow-hidden bg-[#141711]">
              <img
                src={assetPath(trainer.image)}
                alt={`${trainer.name} - ${trainer.role}`}
                loading="lazy"
                className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/80 to-transparent"
              />
              <span className="absolute right-4 bottom-4 inline-flex items-center gap-1.5 rounded-full bg-black/60 px-3 py-1 text-xs font-bold text-[#c6f10e] backdrop-blur-md">
                <Award className="h-3.5 w-3.5" />
                {trainer.experience}
              </span>
            </div>

            <div className="p-5">
              <h3 className="text-lg font-black text-[var(--text-primary)]">
                {trainer.name}
              </h3>
              <p className="mt-0.5 text-sm font-semibold text-[var(--text-secondary)]">
                {trainer.role}
              </p>
              <div className="mt-3 flex items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-3 text-xs">
                <span className="text-[var(--text-secondary)]">
                  تخصص: <strong className="text-[var(--text-primary)]">{trainer.specialty}</strong>
                </span>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}