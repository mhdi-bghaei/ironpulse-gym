"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpLeft, Check } from "lucide-react";
import { PRICING_PLANS, formatToman } from "@/data/gym";
import { assetPath } from "@/lib/paths";

export function PricingSection() {
  const [cycle, setCycle] = useState<"monthly" | "quarterly">("monthly");

  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:py-20">
      <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#0d100a] px-5 py-12 text-white shadow-2xl sm:px-10 lg:px-12 lg:py-16">
        {/* تصویر پس‌زمینه تیره سالن */}
        <img
          src={assetPath("/images/why-us-gym.webp")}
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover opacity-20"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-br from-[#0d100a]/95 via-[#13180c]/90 to-[#0d100a]/95"
        />

        <div className="relative z-10">
          {/* هدر و سوییچ دوره */}
          <div className="mb-10 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div>
              <span className="inline-block rounded-full border border-white/15 bg-white/10 px-3.5 py-1 text-xs font-bold text-[#c6f10e]">
                تعرفه و شهریه باشگاه
              </span>
              <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">
                پلن مناسب خودت را انتخاب کن
              </h2>
              <p className="mt-2 max-w-lg text-sm leading-7 text-white/75">
                تمام تعرفه‌ها به تومان است و امکان رزرو یک جلسه تست رایگان پیش از
                ثبت‌نام نهایی وجود دارد.
              </p>
            </div>

            <div className="inline-flex rounded-full border border-white/15 bg-black/50 p-1 backdrop-blur-md">
              <button
                type="button"
                onClick={() => setCycle("monthly")}
                className={`relative rounded-full px-5 py-2 text-xs font-bold transition sm:text-sm cursor-pointer ${
                  cycle === "monthly" ? "text-[#0a0c08]" : "text-white/80 hover:text-white"
                }`}
              >
                {cycle === "monthly" && (
                  <motion.span
                    layoutId="pricingCyclePill"
                    className="absolute inset-0 rounded-full bg-[#c6f10e]"
                    transition={{ type: "spring", stiffness: 360, damping: 28 }}
                  />
                )}
                <span className="relative z-10">ماهانه</span>
              </button>
              <button
                type="button"
                onClick={() => setCycle("quarterly")}
                className={`relative rounded-full px-5 py-2 text-xs font-bold transition sm:text-sm cursor-pointer ${
                  cycle === "quarterly" ? "text-[#0a0c08]" : "text-white/80 hover:text-white"
                }`}
              >
                {cycle === "quarterly" && (
                  <motion.span
                    layoutId="pricingCyclePill"
                    className="absolute inset-0 rounded-full bg-[#c6f10e]"
                    transition={{ type: "spring", stiffness: 360, damping: 28 }}
                  />
                )}
                <span className="relative z-10">۳ ماهه (۱۵٪ تخفیف)</span>
              </button>
            </div>
          </div>

          {/* کارت‌های پلن */}
          <div className="grid gap-6 lg:grid-cols-3">
            {PRICING_PLANS.map((plan) => {
              const price =
                cycle === "monthly" ? plan.monthlyPrice : plan.quarterlyPrice;
              const isFeatured = Boolean(plan.featured);

              return (
                <div
                  key={plan.id}
                  className={`flex flex-col rounded-3xl border p-6 transition ${
                    isFeatured
                      ? "border-[#c6f10e] bg-[#c6f10e] text-[#0a0c08] shadow-xl shadow-[#c6f10e]/20"
                      : "border-white/15 bg-white/5 text-white backdrop-blur-md hover:border-white/30"
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="text-xl font-black">{plan.name}</h3>
                      <p
                        className={`mt-1 text-xs font-semibold ${
                          isFeatured ? "text-[#0a0c08]/75" : "text-white/70"
                        }`}
                      >
                        {plan.sessionsLabel}
                      </p>
                    </div>
                    {plan.badge && (
                      <span className="rounded-full bg-[#0a0c08] px-3 py-1 text-[11px] font-bold text-[#c6f10e]">
                        {plan.badge}
                      </span>
                    )}
                  </div>

                  <div className="my-6 border-y border-current/15 py-4">
                    <div className="flex items-baseline gap-1.5">
                      <span className="tabular-nums-fa text-3xl font-black sm:text-4xl">
                        {formatToman(price)}
                      </span>
                      <span
                        className={`text-xs font-semibold ${
                          isFeatured ? "text-[#0a0c08]/75" : "text-white/70"
                        }`}
                      >
                        تومان / ماه
                      </span>
                    </div>
                    {cycle === "quarterly" && (
                      <p
                        className={`mt-1 text-[11px] font-medium ${
                          isFeatured ? "text-[#0a0c08]/75" : "text-[#c6f10e]"
                        }`}
                      >
                        پرداخت سه‌ماهه با ۱۵٪ تخفیف ویژه
                      </p>
                    )}
                  </div>

                  <p
                    className={`mb-4 text-xs leading-6 ${
                      isFeatured ? "text-[#0a0c08]/85" : "text-white/75"
                    }`}
                  >
                    {plan.summary}
                  </p>

                  <ul className="mb-8 flex-1 space-y-2.5 text-sm">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5">
                        <span
                          className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                            isFeatured
                              ? "bg-[#0a0c08] text-[#c6f10e]"
                              : "bg-[#c6f10e]/20 text-[#c6f10e]"
                          }`}
                        >
                          <Check className="h-3.5 w-3.5" />
                        </span>
                        <span
                          className={`leading-6 ${
                            isFeatured ? "text-[#0a0c08]" : "text-white/90"
                          }`}
                        >
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <Link
                    href={`/register?plan=${plan.id}&cycle=${cycle}`}
                    className={`inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-black transition ${
                      isFeatured
                        ? "bg-[#0a0c08] text-[#c6f10e] hover:bg-[#191d15]"
                        : "bg-[#c6f10e] text-[#0a0c08] hover:bg-[#d4f83d]"
                    }`}
                  >
                    <span>انتخاب {plan.name}</span>
                    <ArrowUpLeft className="h-4 w-4" />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}