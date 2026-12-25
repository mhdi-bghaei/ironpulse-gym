"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpLeft, Play, Radio, ShieldCheck, Star } from "lucide-react";
import { HERO_STATS } from "@/data/gym";
import { assetPath } from "@/lib/paths";

interface LiveStatus {
  open: boolean;
  label: string;
  occupancy: string;
}

function getTehranClubStatus(): LiveStatus {
  const now = new Date();
  const hourStr = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Tehran",
    hour: "2-digit",
    hour12: false,
  }).format(now);
  const weekday = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Tehran",
    weekday: "short",
  }).format(now);

  const hour = Number(hourStr) % 24;
  const isFriday = weekday === "Fri";
  const open = isFriday ? hour >= 10 && hour < 20 : hour >= 6 && hour < 23;

  if (!open) {
    return {
      open: false,
      label: "سانس آقایان هم‌اکنون بسته است",
      occupancy: isFriday ? "شروع از ۱۰:۰۰" : "شروع از ۶:۰۰ صبح",
    };
  }

  if (hour >= 17 && hour <= 21) {
    return {
      open: true,
      label: "هم‌اکنون باز است — سانس پرتردد",
      occupancy: "ظرفیت فعلی: حدود ۷۵٪",
    };
  }

  return {
    open: true,
    label: "هم‌اکنون باز است — فضای خلوت",
    occupancy: "ظرفیت فعلی: حدود ۳۵٪",
  };
}

const subscribeNothing = () => () => {};

const SERVER_FALLBACK_STATUS: LiveStatus = {
  open: true,
  label: "سانس تخصصی آقایان فعال است",
  occupancy: "۶:۰۰ تا ۲۳:۳۰",
};

export function HeroSection() {
  const mounted = useSyncExternalStore(
    subscribeNothing,
    () => true,
    () => false
  );
  const liveStatus = mounted ? getTehranClubStatus() : SERVER_FALLBACK_STATUS;

  return (
    <section className="mx-auto max-w-7xl px-4 pt-4 pb-10 sm:px-6 lg:pt-6">
      <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#0c0f09] text-[#f5f7f0] shadow-2xl shadow-black/25">
        {/* تصویر پس‌زمینه: ورزشکار در سمت چپ و فضای خالی در راست برای تیتر RTL */}
        <img
          src={assetPath("/images/hero-athlete.webp")}
          alt="ورزشکار در حال تمرین با دمبل در باشگاه بدنسازی آقایان آیرون‌پالس"
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover object-[22%_20%] sm:object-[18%_22%]"
        />

        {/* گرادینت نوری هماهنگ با طرح ۲ برای خوانایی عالی تیتر */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-l from-[#0b0e08]/95 via-[#0b0e08]/85 to-[#0b0e08]/45 lg:via-[#0b0e08]/72 lg:to-transparent"
        />
        <div
          aria-hidden="true"
          className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#c6f10e]/15 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#0b0e08]/90 to-transparent"
        />

        {/* محتوای اصلی هیرو */}
        <div className="relative z-10 grid min-h-[560px] items-center gap-8 px-6 py-12 sm:px-10 sm:py-16 lg:min-h-[620px] lg:grid-cols-12 lg:px-14">
          <div className="lg:col-span-7">
            {/* نشانگر زنده سانس */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="mb-6 inline-flex flex-wrap items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-xs font-semibold backdrop-blur-md"
            >
              <span className="inline-flex items-center gap-1.5 text-[#c6f10e]">
                <Radio
                  className={`h-3.5 w-3.5 ${liveStatus.open ? "animate-pulse" : "opacity-60"}`}
                />
                {liveStatus.label}
              </span>
              <span className="h-3 w-px bg-white/20" />
              <span className="tabular-nums-fa text-white/85">
                {liveStatus.occupancy}
              </span>
            </motion.div>

            {/* تیتر اصلی */}
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="text-4xl leading-[1.18] font-black tracking-tight sm:text-5xl lg:text-6xl"
            >
              بدون بهانه.
              <br />
              <span className="text-[#c6f10e]">فقط نتیجه.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.16 }}
              className="mt-5 max-w-xl text-sm leading-7 text-white/80 sm:text-base sm:leading-8"
            >
              باشگاه بدنسازی تخصصی آقایان{" "}
              <strong className="font-bold text-white">آیرون‌پالس</strong>؛
              ترکیب تجهیزات مدرن، مربیان دارای مدرک، برنامه تغذیه ایرانی و پنل
              هوشمند پیگیری تعداد جلسات باقی‌مانده هر ورزشکار.
            </motion.p>

            {/* دکمه‌های اقدام */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24 }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <Link
                href="/register"
                className="lime-glow inline-flex items-center gap-2 rounded-full bg-[#c6f10e] px-6 py-3.5 text-sm font-black text-[#0a0c08] transition hover:bg-[#d4f83d]"
              >
                <span>رزرو جلسه تست رایگان</span>
                <ArrowUpLeft className="h-4 w-4" />
              </Link>
              <Link
                href="/programs"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-bold text-white backdrop-blur-md transition hover:border-[#c6f10e] hover:text-[#c6f10e]"
              >
                <Play className="h-4 w-4 fill-current" />
                <span>مشاهده برنامه‌ها</span>
              </Link>
            </motion.div>

            {/* کارت شیشه‌ای آمار پایین مثل طرح ۲ */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.34 }}
              className="mt-10 grid max-w-xl grid-cols-3 gap-2.5 rounded-3xl border border-white/15 bg-black/45 p-3 backdrop-blur-md sm:gap-3 sm:p-4"
            >
              {HERO_STATS.map((stat, idx) => (
                <div
                  key={stat.label}
                  className={`rounded-2xl px-2 py-2.5 text-center sm:px-3 ${
                    idx === 0 ? "bg-[#c6f10e]/15" : "bg-white/5"
                  }`}
                >
                  <p className="tabular-nums-fa flex items-center justify-center gap-1 text-lg font-black text-white sm:text-2xl">
                    <span>{stat.value}</span>
                    {idx === 2 && (
                      <Star className="h-4 w-4 fill-[#c6f10e] text-[#c6f10e]" />
                    )}
                  </p>
                  <p className="mt-1 text-[11px] text-white/75 sm:text-xs">
                    {stat.label}
                  </p>
                </div>
              ))}
            </motion.div>
          </div>

          {/* ویجت شناور معرفی پنل جلسات در دسکتاپ */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="hidden lg:col-span-5 lg:flex lg:flex-col lg:items-end lg:justify-end lg:self-end"
          >
            <Link
              href="/portal-demo"
              className="group w-72 rounded-3xl border border-white/20 bg-black/55 p-4 backdrop-blur-xl transition hover:border-[#c6f10e]"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#c6f10e]">
                  <ShieldCheck className="h-4 w-4" />
                  پیش‌نمایش پنل ورزشکار
                </span>
                <ArrowUpLeft className="h-4 w-4 text-white/60 transition group-hover:text-[#c6f10e]" />
              </div>
              <div className="mt-3 flex items-baseline justify-between">
                <span className="text-xs text-white/75">جلسات باقی‌مانده</span>
                <span className="tabular-nums-fa text-xl font-black text-white">
                  ۹ <span className="text-xs font-medium text-white/60">از ۱۶</span>
                </span>
              </div>
              <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-white/15">
                <div className="h-full w-[56%] rounded-full bg-[#c6f10e]" />
              </div>
              <p className="mt-2.5 text-[11px] text-white/65">
                برای تست کارت ورود QR و چک‌لیست تمرین کلیک کنید
              </p>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}