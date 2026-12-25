import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpLeft,
  Award,
  CheckCircle2,
  Clock,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { GYM_AMENITIES, HERO_STATS, TRAINERS } from "@/data/gym";
import { SITE_CONFIG, assetPath } from "@/lib/paths";

export const metadata: Metadata = {
  title: "درباره باشگاه و معرفی مربیان",
  description:
    "آشنایی با فضای سالن، امکانات رفاهی، تجهیزات مدرن و کادر مربیان باسابقه باشگاه بدنسازی تخصصی آقایان آیرون‌پالس.",
  alternates: { canonical: "/about/" },
};

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        {/* هیرو درباره باشگاه */}
        <section className="mx-auto max-w-7xl px-4 pt-6 pb-12 sm:px-6">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-1 text-xs font-bold text-[var(--text-secondary)]">
                <Sparkles className="h-3.5 w-3.5" />
                درباره {SITE_CONFIG.brandFa}
              </span>
              <h1 className="mt-4 text-3xl leading-[1.22] font-black tracking-tight text-[var(--text-primary)] sm:text-5xl">
                فراتر از یک سالن وزنه؛
                <span className="mt-1 block underline decoration-[var(--accent-lime)] decoration-4 underline-offset-8">
                  یک باشگاه هوشمند و نتیجه‌محور
                </span>
              </h1>
              <p className="mt-5 text-sm leading-8 text-[var(--text-secondary)] sm:text-base">
                باشگاه تخصصی آقایان <strong>{SITE_CONFIG.brandFa}</strong> با هدف
                ایجاد محیطی منظم، بهداشتی و استاندارد راه‌اندازی شده است؛ جایی
                که از لحظه ورود و اسکن کارت دیجیتال تا پایان آخرین ست تمرین،
                همه‌چیز بر پایه علم تمرین و تغذیه واقعی ایرانی پیش می‌رود.
              </p>

              <div className="mt-7 grid grid-cols-3 gap-3">
                {HERO_STATS.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3.5 text-center"
                  >
                    <p className="tabular-nums-fa text-xl font-black text-[var(--text-primary)] sm:text-2xl">
                      {stat.value}
                    </p>
                    <p className="mt-1 text-[11px] text-[var(--text-secondary)]">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href="/register"
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--accent-lime)] px-6 py-3 text-sm font-black text-[var(--accent-lime-ink)] transition hover:bg-[var(--accent-lime-hover)]"
                >
                  <span>رزرو بازدید و تست رایگان</span>
                  <ArrowUpLeft className="h-4 w-4" />
                </Link>
                <a
                  href="#trainers"
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-6 py-3 text-sm font-bold text-[var(--text-primary)] transition hover:border-[var(--accent-lime)]"
                >
                  <span>آشنایی با مربیان</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-[2rem] border border-[var(--border-subtle)] bg-[#0f120c] shadow-xl">
                <img
                  src={assetPath("/images/why-us-gym.webp")}
                  alt="فضای داخلی سالن بدنسازی آقایان آیرون‌پالس"
                  className="aspect-[4/3] h-full w-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"
                />
                <div className="absolute inset-x-5 bottom-5 flex items-center justify-between gap-3 rounded-2xl border border-white/15 bg-black/55 p-4 text-white backdrop-blur-md">
                  <div>
                    <p className="text-xs text-[#c6f10e] font-bold">
                      سالن اصلی ۱۲۰۰ متری
                    </p>
                    <p className="mt-0.5 text-sm font-bold">
                      بخش بدنسازی، هوازی HIIT و چمن فانکشنال
                    </p>
                  </div>
                  <ShieldCheck className="h-7 w-7 shrink-0 text-[#c6f10e]" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* امکانات رفاهی و تخصصی */}
        <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:py-16">
          <div className="mb-9">
            <span className="inline-block rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-1 text-xs font-bold text-[var(--text-secondary)]">
              امکانات مجموعه
            </span>
            <h2 className="mt-3 text-3xl font-black tracking-tight text-[var(--text-primary)]">
              همه‌چیز برای یک تمرین باکیفیت و بی‌دردسر
            </h2>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {GYM_AMENITIES.map((item) => (
              <article
                key={item.title}
                className="rounded-[1.75rem] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-6 transition hover:border-[var(--accent-lime)]"
              >
                <span className="inline-block rounded-full bg-[var(--accent-lime)] px-3 py-1 text-[11px] font-black text-[var(--accent-lime-ink)]">
                  {item.tag}
                </span>
                <h3 className="mt-4 text-lg font-black text-[var(--text-primary)]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-7 text-[var(--text-secondary)]">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* معرفی کامل مربیان */}
        <section
          id="trainers"
          className="scroll-mt-24 mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:py-16"
        >
          <div className="mb-9">
            <span className="inline-block rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-1 text-xs font-bold text-[var(--text-secondary)]">
              کادر مربیگری
            </span>
            <h2 className="mt-3 text-3xl font-black tracking-tight text-[var(--text-primary)]">
              مربیان رسمی و همراه شما در تمام مراحل
            </h2>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {TRAINERS.map((trainer) => (
              <article
                key={trainer.id}
                className="flex flex-col overflow-hidden rounded-[1.75rem] border border-[var(--border-subtle)] bg-[var(--bg-elevated)]"
              >
                <div className="relative aspect-[3/4] overflow-hidden bg-[#141711]">
                  <img
                    src={assetPath(trainer.image)}
                    alt={`${trainer.name} - ${trainer.role}`}
                    loading="lazy"
                    className="h-full w-full object-cover object-top"
                  />
                  <span className="absolute right-4 bottom-4 inline-flex items-center gap-1.5 rounded-full bg-black/65 px-3 py-1 text-xs font-bold text-[#c6f10e] backdrop-blur-md">
                    <Award className="h-3.5 w-3.5" />
                    {trainer.experience}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-xl font-black text-[var(--text-primary)]">
                    {trainer.name}
                  </h3>
                  <p className="mt-0.5 text-sm font-semibold text-[var(--text-secondary)]">
                    {trainer.role}
                  </p>
                  <p className="mt-3 text-sm leading-7 text-[var(--text-secondary)]">
                    {trainer.bio}
                  </p>

                  <div className="mt-4 space-y-2 border-t border-[var(--border-subtle)] pt-4">
                    {trainer.certifications.map((cert) => (
                      <div
                        key={cert}
                        className="flex items-center gap-2 text-xs font-semibold text-[var(--text-primary)]"
                      >
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-[var(--text-secondary)]" />
                        <span>{cert}</span>
                      </div>
                    ))}
                  </div>

                  <Link
                    href="/register?plan=vip"
                    className="mt-6 inline-flex items-center justify-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2.5 text-xs font-extrabold text-[var(--text-primary)] transition hover:border-[var(--accent-lime)] hover:bg-[var(--accent-lime)] hover:text-[var(--accent-lime-ink)]"
                  >
                    <span>درخواست مربی خصوصی</span>
                    <ArrowUpLeft className="h-4 w-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* نشانی و ساعت کاری */}
        <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
          <div className="grid gap-6 rounded-[2rem] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-6 sm:p-10 md:grid-cols-3">
            <div className="flex items-start gap-3">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[var(--accent-lime)] text-[var(--accent-lime-ink)]">
                <MapPin className="h-5 w-5" />
              </span>
              <div>
                <h3 className="text-sm font-black text-[var(--text-primary)]">
                  نشانی باشگاه
                </h3>
                <p className="mt-1 text-sm leading-7 text-[var(--text-secondary)]">
                  {SITE_CONFIG.address}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[var(--accent-lime)] text-[var(--accent-lime-ink)]">
                <Clock className="h-5 w-5" />
              </span>
              <div>
                <h3 className="text-sm font-black text-[var(--text-primary)]">
                  ساعات فعالیت (آقایان)
                </h3>
                <p className="tabular-nums-fa mt-1 text-sm leading-7 text-[var(--text-secondary)]">
                  {SITE_CONFIG.hours}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[var(--accent-lime)] text-[var(--accent-lime-ink)]">
                <Phone className="h-5 w-5" />
              </span>
              <div>
                <h3 className="text-sm font-black text-[var(--text-primary)]">
                  تماس و مشاوره سریع
                </h3>
                <a
                  href={SITE_CONFIG.phoneHref}
                  dir="ltr"
                  className="tabular-nums-fa mt-1 block text-base font-black text-[var(--text-primary)]"
                >
                  {SITE_CONFIG.phone}
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}