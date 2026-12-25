"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpLeft, CalendarCheck, QrCode, Quote, Trophy } from "lucide-react";
import { PORTAL_MOCK_MEMBER, TRANSFORMATION_RESULTS, toPersianDigits } from "@/data/gym";

export function ResultsSection() {
  const progressPercent = Math.round(
    (PORTAL_MOCK_MEMBER.remainingSessions / PORTAL_MOCK_MEMBER.totalSessions) * 100
  );

  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:py-20">
      {/* نتایج واقعی اعضا */}
      <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="inline-block rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-1 text-xs font-bold text-[var(--text-secondary)]">
            نتایج واقعی، ورزشکاران واقعی
          </span>
          <h2 className="mt-3 text-3xl font-black tracking-tight text-[var(--text-primary)] sm:text-4xl">
            تجربه اعضایی که مسیرشان تغییر کرد
          </h2>
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        {TRANSFORMATION_RESULTS.map((result, idx) => (
          <motion.article
            key={result.id}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.4, delay: idx * 0.08 }}
            className="flex flex-col justify-between rounded-[1.75rem] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-6"
          >
            <div>
              <div className="mb-4 flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-lime)] px-3 py-1 text-xs font-black text-[var(--accent-lime-ink)]">
                  <Trophy className="h-3.5 w-3.5" />
                  {result.statChange}
                </span>
                <span className="text-xs font-semibold text-[var(--text-secondary)]">
                  در {result.duration}
                </span>
              </div>
              <Quote className="mb-2 h-6 w-6 text-[var(--text-secondary)]/40" />
              <p className="text-sm leading-7 text-[var(--text-secondary)]">
                «{result.quote}»
              </p>
            </div>
            <div className="mt-5 border-t border-[var(--border-subtle)] pt-4">
              <p className="text-sm font-black text-[var(--text-primary)]">
                {result.name} ({toPersianDigits(result.age)} ساله)
              </p>
              <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
                {result.program}
              </p>
            </div>
          </motion.article>
        ))}
      </div>

      {/* بنر دعوت به تست دموی پنل ورزشکار (نقطه فروش اصلی) */}
      <div className="mt-12 grid items-center gap-8 overflow-hidden rounded-[2rem] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-6 sm:p-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-lime)]/20 px-3 py-1 text-xs font-extrabold text-[var(--text-primary)]">
            <CalendarCheck className="h-3.5 w-3.5" />
            امکان اختصاصی نسخه حرفه‌ای
          </span>
          <h3 className="mt-3 text-2xl font-black text-[var(--text-primary)] sm:text-3xl">
            ورزشکار همیشه می‌داند چند جلسه باقی مانده!
          </h3>
          <p className="mt-3 text-sm leading-7 text-[var(--text-secondary)]">
            دیگر نیازی به پرسش‌های تکراری از پذیرش یا دفترچه‌های کاغذی نیست.
            در پنل ورزشکار، تعداد جلسات باقی‌مانده، تاریخ تمدید، کارت ورود
            دیجیتال (QR)، برنامه تمرینی روزانه و نمودار پیشرفت وزن یکجا در دسترس است.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/portal-demo"
              className="inline-flex items-center gap-2 rounded-full bg-[var(--accent-lime)] px-6 py-3 text-sm font-black text-[var(--accent-lime-ink)] transition hover:bg-[var(--accent-lime-hover)]"
            >
              <span>مشاهده دموی زنده پنل</span>
              <ArrowUpLeft className="h-4 w-4" />
            </Link>
            <Link
              href="/nutrition"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-6 py-3 text-sm font-bold text-[var(--text-primary)] transition hover:border-[var(--accent-lime)]"
            >
              <span>ماشین‌حساب کالری و BMI</span>
            </Link>
          </div>
        </div>

        {/* کارت شبیه‌سازی کوچک پنل */}
        <div className="lg:col-span-5">
          <div className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 shadow-inner">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-xs text-[var(--text-secondary)]">کارت عضویت فعال</p>
                <p className="text-base font-black text-[var(--text-primary)]">
                  {PORTAL_MOCK_MEMBER.fullName}
                </p>
              </div>
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--accent-lime)] text-[var(--accent-lime-ink)]">
                <QrCode className="h-6 w-6" />
              </span>
            </div>

            <div className="mt-5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4">
              <div className="flex items-baseline justify-between">
                <span className="text-xs font-semibold text-[var(--text-secondary)]">
                  جلسات باقی‌مانده
                </span>
                <span className="tabular-nums-fa text-2xl font-black text-[var(--text-primary)]">
                  {toPersianDigits(PORTAL_MOCK_MEMBER.remainingSessions)} از{" "}
                  {toPersianDigits(PORTAL_MOCK_MEMBER.totalSessions)}
                </span>
              </div>
              <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-[var(--border-subtle)]">
                <div
                  className="h-full rounded-full bg-[var(--accent-lime)]"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
              <div className="mt-2.5 flex items-center justify-between text-[11px] text-[var(--text-secondary)]">
                <span>اعتبار تا: {PORTAL_MOCK_MEMBER.expiryDate}</span>
                <span className="font-bold text-[var(--text-primary)]">
                  {toPersianDigits(PORTAL_MOCK_MEMBER.daysLeft)} روز مانده
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}