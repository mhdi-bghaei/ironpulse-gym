"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { WHY_US_ITEMS } from "@/data/gym";
import { assetPath } from "@/lib/paths";

export function WhyUsSection() {
  const [activeId, setActiveId] = useState(WHY_US_ITEMS[0].id);
  const activeItem =
    WHY_US_ITEMS.find((item) => item.id === activeId) ?? WHY_US_ITEMS[0];

  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:py-20">
      <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="inline-block rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-1 text-xs font-bold text-[var(--text-secondary)]">
            چرا آیرون‌پالس؟
          </span>
          <h2 className="mt-3 text-3xl font-black tracking-tight text-[var(--text-primary)] sm:text-4xl">
            تفاوت را در همان جلسه اول حس کنید
          </h2>
        </div>
        <p className="max-w-md text-sm leading-7 text-[var(--text-secondary)]">
          تمرین در یک فضای استاندارد و هوشمند، هم انگیزه شما را حفظ می‌کند و هم
          سرعت رسیدن به نتیجه را دو برابر می‌سازد.
        </p>
      </div>

      <div className="grid items-stretch gap-6 lg:grid-cols-12">
        {/* لیست تعاملی (سمت راست در RTL) */}
        <div className="flex flex-col gap-3 lg:col-span-6">
          {WHY_US_ITEMS.map((item) => {
            const isActive = item.id === activeId;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveId(item.id)}
                className={`group rounded-3xl border p-5 text-right transition duration-200 cursor-pointer ${
                  isActive
                    ? "border-[var(--accent-lime)] bg-[var(--accent-lime)] text-[var(--accent-lime-ink)] shadow-lg shadow-[#c6f10e]/15"
                    : "border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-primary)] hover:border-[var(--accent-lime)]/60"
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2">
                      <CheckCircle2
                        className={`h-5 w-5 shrink-0 ${
                          isActive
                            ? "text-[#0a0c08]"
                            : "text-[var(--text-secondary)] group-hover:text-[var(--text-primary)]"
                        }`}
                      />
                      <h3 className="text-base font-black sm:text-lg">
                        {item.title}
                      </h3>
                    </div>
                    <p
                      className={`text-sm leading-7 ${
                        isActive
                          ? "text-[#0a0c08]/85"
                          : "text-[var(--text-secondary)]"
                      }`}
                    >
                      {item.description}
                    </p>
                  </div>
                  <span
                    className={`tabular-nums-fa shrink-0 rounded-2xl px-3 py-1.5 text-center text-sm font-black ${
                      isActive
                        ? "bg-[#0a0c08] text-[#c6f10e]"
                        : "bg-[var(--bg-surface)] text-[var(--text-primary)]"
                    }`}
                  >
                    {item.metric}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* تصویر سالن باشگاه + کارت شناور ویژگی فعال */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.45 }}
          className="relative min-h-[340px] overflow-hidden rounded-[2rem] border border-[var(--border-subtle)] bg-[#0f120c] lg:col-span-6"
        >
          <img
            src={assetPath("/images/why-us-gym.webp")}
            alt="فضای داخلی مدرن باشگاه بدنسازی آقایان آیرون‌پالس با دستگاه‌های مشکی مات"
            loading="lazy"
            className="h-full w-full object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent"
          />
          <div className="absolute inset-x-5 bottom-5 flex flex-wrap items-end justify-between gap-4 rounded-2xl border border-white/15 bg-black/55 p-4 text-white backdrop-blur-md">
            <div>
              <span className="inline-block rounded-full bg-[#c6f10e] px-2.5 py-0.5 text-[11px] font-extrabold text-[#0a0c08]">
                {activeItem.badge}
              </span>
              <p className="mt-2 text-lg font-black">{activeItem.title}</p>
            </div>
            <div className="text-left">
              <p className="tabular-nums-fa text-2xl font-black text-[#c6f10e]">
                {activeItem.metric}
              </p>
              <p className="text-xs text-white/75">{activeItem.metricLabel}</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}