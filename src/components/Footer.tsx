import Link from "next/link";
import {
  Clock,
  Dumbbell,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import { NAV_LINKS } from "@/data/gym";
import { SITE_CONFIG } from "@/lib/paths";

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="mt-20 border-t border-[var(--border-subtle)] bg-[var(--bg-elevated)]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* برند */}
          <div className="space-y-4">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--accent-lime)] text-[var(--accent-lime-ink)]">
                <Dumbbell className="h-5 w-5" />
              </span>
              <div>
                <p className="text-base font-black text-[var(--text-primary)]">
                  باشگاه {SITE_CONFIG.brandFa}
                </p>
                <p className="text-[11px] font-medium text-[var(--text-secondary)]">
                  تخصصی آقایان — بدون بهانه، فقط نتیجه
                </p>
              </div>
            </Link>
            <p className="text-sm leading-7 text-[var(--text-secondary)]">
              مجموعه بدنسازی و تناسب اندام تخصصی آقایان با دستگاه‌های استاندارد،
              مربیان مجرب، برنامه تغذیه ایرانی و پنل هوشمند پیگیری جلسات باقی‌مانده.
            </p>
            <div className="flex items-center gap-2.5">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="اینستاگرام"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-subtle)] text-[var(--text-secondary)] transition hover:border-[var(--accent-lime)] hover:text-[var(--text-primary)]"
              >
                <InstagramIcon className="h-4 w-4" />
              </a>
              <a
                href="https://t.me"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="تلگرام"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-subtle)] text-[var(--text-secondary)] transition hover:border-[var(--accent-lime)] hover:text-[var(--text-primary)]"
              >
                <Send className="h-4 w-4" />
              </a>
              <a
                href="https://wa.me/989120000000"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="واتساپ"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-subtle)] text-[var(--text-secondary)] transition hover:border-[var(--accent-lime)] hover:text-[var(--text-primary)]"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* دسترسی سریع */}
          <div>
            <h3 className="mb-4 text-sm font-extrabold text-[var(--text-primary)]">
              دسترسی سریع
            </h3>
            <ul className="space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[var(--text-secondary)] transition hover:text-[var(--text-primary)]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/register"
                  className="font-bold text-[var(--text-primary)] underline decoration-[var(--accent-lime)] decoration-2 underline-offset-4"
                >
                  ثبت‌نام و رزرو تست رایگان
                </Link>
              </li>
            </ul>
          </div>

          {/* ساعت سانس‌ها */}
          <div>
            <h3 className="mb-4 text-sm font-extrabold text-[var(--text-primary)]">
              ساعت کاری (سانس آقایان)
            </h3>
            <div className="space-y-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 text-sm">
              <div className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[var(--text-primary)]" />
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-[var(--text-secondary)]">
                      شنبه تا پنج‌شنبه
                    </span>
                    <span className="tabular-nums-fa font-bold text-[var(--text-primary)]">
                      ۶:۰۰ تا ۲۳:۳۰
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-[var(--text-secondary)]">
                      جمعه و تعطیلات
                    </span>
                    <span className="tabular-nums-fa font-bold text-[var(--text-primary)]">
                      ۱۰:۰۰ تا ۲۰:۰۰
                    </span>
                  </div>
                </div>
              </div>
              <p className="border-t border-[var(--border-subtle)] pt-2.5 text-xs text-[var(--text-secondary)]">
                ساعت‌های خلوت پیشنهادی: ۱۰ صبح تا ۴ عصر
              </p>
            </div>
          </div>

          {/* ارتباط با ما */}
          <div>
            <h3 className="mb-4 text-sm font-extrabold text-[var(--text-primary)]">
              نشانی و تماس
            </h3>
            <ul className="space-y-3 text-sm text-[var(--text-secondary)]">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-[var(--text-primary)]" />
                <span className="leading-6">{SITE_CONFIG.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[var(--text-primary)]" />
                <a
                  href={SITE_CONFIG.phoneHref}
                  dir="ltr"
                  className="tabular-nums-fa font-bold text-[var(--text-primary)] transition hover:opacity-80"
                >
                  {SITE_CONFIG.phone}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-6 text-xs text-[var(--text-secondary)] sm:flex-row">
          <p>© ۱۴۰۵ باشگاه بدنسازی {SITE_CONFIG.brandFa} — تمامی حقوق محفوظ است.</p>
          <p className="rounded-full border border-[var(--border-subtle)] px-3 py-1">
            نسخه نمایشی (Demo) — آماده شخصی‌سازی برای باشگاه‌های واقعی
          </p>
        </div>
      </div>
    </footer>
  );
}