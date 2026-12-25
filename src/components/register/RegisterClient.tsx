"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowUpLeft,
  Calendar,
  Check,
  CheckCircle2,
  CreditCard,
  QrCode,
  ShieldCheck,
  User,
} from "lucide-react";
import {
  PRICING_PLANS,
  formatToman,
  toPersianDigits,
  type PricingPlan,
} from "@/data/gym";

type RegisterMode = "membership" | "trial";
type BillingCycle = "monthly" | "quarterly";

function normalizeIranPhone(input: string): string {
  const persian = "۰۱۲۳۴۵۶۷۸۹";
  const arabic = "٠١٢٣٤٥٦٧٨٩";
  let out = "";
  for (const ch of input) {
    const pIdx = persian.indexOf(ch);
    const aIdx = arabic.indexOf(ch);
    if (pIdx !== -1) out += String(pIdx);
    else if (aIdx !== -1) out += String(aIdx);
    else if (/\d/.test(ch)) out += ch;
  }
  return out;
}

const VALID_PLAN_IDS: PricingPlan["id"][] = ["basic", "pro", "vip"];

export function RegisterClient() {
  const searchParams = useSearchParams();

  const initialPlanParam = searchParams.get("plan");
  const initialCycleParam = searchParams.get("cycle");

  const [mode, setMode] = useState<RegisterMode>("membership");
  const [selectedPlanId, setSelectedPlanId] = useState<PricingPlan["id"]>(() =>
    VALID_PLAN_IDS.includes(initialPlanParam as PricingPlan["id"])
      ? (initialPlanParam as PricingPlan["id"])
      : "pro"
  );
  const [cycle, setCycle] = useState<BillingCycle>(() =>
    initialCycleParam === "quarterly" ? "quarterly" : "monthly"
  );

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [goal, setGoal] = useState("عضله‌سازی و تناسب اندام");
  const [preferredTime, setPreferredTime] = useState("عصر (۱۷ تا ۲۰)");
  const [error, setError] = useState("");
  const [submittedCode, setSubmittedCode] = useState<string | null>(null);

  const selectedPlan =
    PRICING_PLANS.find((p) => p.id === selectedPlanId) ?? PRICING_PLANS[1];

  const monthlyEquivalent =
    cycle === "monthly" ? selectedPlan.monthlyPrice : selectedPlan.quarterlyPrice;
  const totalPayable =
    mode === "trial"
      ? 0
      : cycle === "monthly"
        ? selectedPlan.monthlyPrice
        : selectedPlan.quarterlyPrice * 3;
  const quarterlySavings =
    (selectedPlan.monthlyPrice - selectedPlan.quarterlyPrice) * 3;

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const cleanedName = fullName.trim();
    const normalizedPhone = normalizeIranPhone(phone);

    if (cleanedName.length < 3) {
      setError("لطفاً نام و نام خانوادگی خود را کامل وارد کنید.");
      return;
    }
    if (!/^09\d{9}$/.test(normalizedPhone)) {
      setError("شماره موبایل معتبر ۱۱ رقمی (شروع با ۰۹) وارد کنید.");
      return;
    }

    setError("");
    const suffix = Date.now().toString().slice(-4);
    setSubmittedCode(
      `IP-${mode === "trial" ? "TRY" : "REG"}-${suffix}`
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 pt-6 pb-12 sm:px-6">
      {/* هدر */}
      <div className="mb-10 flex flex-col items-start justify-between gap-5 lg:flex-row lg:items-end">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-1 text-xs font-bold text-[var(--text-secondary)]">
            <ShieldCheck className="h-3.5 w-3.5" />
            ثبت‌نام آنلاین (نسخه نمایشی)
          </span>
          <h1 className="mt-4 text-3xl font-black tracking-tight text-[var(--text-primary)] sm:text-5xl">
            همین امروز شروعت را قطعی کن
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-8 text-[var(--text-secondary)]">
            می‌توانی یکی از پکیج‌های عضویت را انتخاب کنی یا یک{" "}
            <strong className="text-[var(--text-primary)]">
              جلسه تست رایگان
            </strong>{" "}
            برای بازدید از تجهیزات و مشاوره با مربی رزرو نمایی.
          </p>
        </div>

        {/* سوییچ عضویت / جلسه تست */}
        <div className="inline-flex rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-1">
          <button
            type="button"
            onClick={() => {
              setMode("membership");
              setSubmittedCode(null);
            }}
            className={`rounded-full px-5 py-2 text-xs font-extrabold transition sm:text-sm cursor-pointer ${
              mode === "membership"
                ? "bg-[var(--accent-lime)] text-[var(--accent-lime-ink)]"
                : "text-[var(--text-secondary)]"
            }`}
          >
            ثبت‌نام عضویت
          </button>
          <button
            type="button"
            onClick={() => {
              setMode("trial");
              setSubmittedCode(null);
            }}
            className={`rounded-full px-5 py-2 text-xs font-extrabold transition sm:text-sm cursor-pointer ${
              mode === "trial"
                ? "bg-[var(--accent-lime)] text-[var(--accent-lime-ink)]"
                : "text-[var(--text-secondary)]"
            }`}
          >
            رزرو تست رایگان
          </button>
        </div>
      </div>

      {/* نمایش کارت موفقیت بعد از ثبت */}
      {submittedCode ? (
        <div className="mx-auto max-w-2xl rounded-[2rem] border border-[var(--accent-lime)] bg-[var(--bg-elevated)] p-6 shadow-xl sm:p-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--accent-lime)] text-[var(--accent-lime-ink)]">
                <CheckCircle2 className="h-7 w-7" />
              </span>
              <div>
                <h2 className="text-xl font-black text-[var(--text-primary)] sm:text-2xl">
                  {mode === "trial"
                    ? "درخواست جلسه تست ثبت شد!"
                    : "پیش‌فاکتور عضویت صادر شد!"}
                </h2>
                <p className="text-xs text-[var(--text-secondary)]">
                  نسخه نمایشی — پرداخت واقعی انجام نشده است
                </p>
              </div>
            </div>
            <span className="tabular-nums-fa rounded-full bg-[var(--bg-surface)] px-4 py-1.5 text-xs font-black text-[var(--text-primary)]">
              کد پیگیری: {submittedCode}
            </span>
          </div>

          <div className="mt-7 grid gap-4 rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:grid-cols-12">
            <div className="space-y-2.5 text-sm sm:col-span-8">
              <p>
                <span className="text-[var(--text-secondary)]">ورزشکار: </span>
                <strong className="text-[var(--text-primary)]">{fullName}</strong>
              </p>
              <p>
                <span className="text-[var(--text-secondary)]">شماره تماس: </span>
                <strong dir="ltr" className="tabular-nums-fa text-[var(--text-primary)]">
                  {toPersianDigits(normalizeIranPhone(phone))}
                </strong>
              </p>
              <p>
                <span className="text-[var(--text-secondary)]">پکیج انتخابی: </span>
                <strong className="text-[var(--text-primary)]">
                  {mode === "trial"
                    ? "بازدید + یک جلسه تست رایگان"
                    : `${selectedPlan.name} (${cycle === "monthly" ? "ماهانه" : "۳ ماهه"})`}
                </strong>
              </p>
              <p>
                <span className="text-[var(--text-secondary)]">ساعت پیشنهادی: </span>
                <strong className="text-[var(--text-primary)]">
                  {preferredTime}
                </strong>
              </p>
              <p className="border-t border-[var(--border-subtle)] pt-2.5">
                <span className="text-[var(--text-secondary)]">مبلغ قابل پرداخت: </span>
                <strong className="tabular-nums-fa text-base font-black text-[var(--text-primary)]">
                  {totalPayable === 0
                    ? "رایگان (۰ تومان)"
                    : `${formatToman(totalPayable)} تومان`}
                </strong>
              </p>
            </div>
            <div className="flex flex-col items-center justify-center rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4 sm:col-span-4">
              <QrCode className="h-16 w-16 text-[var(--text-primary)]" />
              <span className="mt-2 text-[10px] font-bold text-[var(--text-secondary)]">
                کارت ورود نمایشی
              </span>
            </div>
          </div>

          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href="/portal-demo"
              className="inline-flex items-center gap-2 rounded-full bg-[var(--accent-lime)] px-6 py-3 text-sm font-black text-[var(--accent-lime-ink)] transition hover:bg-[var(--accent-lime-hover)]"
            >
              <span>مشاهده پنل پیگیری جلسات</span>
              <ArrowUpLeft className="h-4 w-4" />
            </Link>
            <button
              type="button"
              onClick={() => setSubmittedCode(null)}
              className="rounded-full border border-[var(--border-subtle)] px-5 py-3 text-sm font-bold text-[var(--text-primary)] transition hover:border-[var(--accent-lime)] cursor-pointer"
            >
              ویرایش اطلاعات
            </button>
          </div>
        </div>
      ) : (
        <div className="grid gap-8 lg:grid-cols-12">
          {/* فرم و انتخاب پلن */}
          <form onSubmit={handleSubmit} className="space-y-6 lg:col-span-8">
            {mode === "membership" && (
              <div className="rounded-[2rem] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-6">
                <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                  <h2 className="text-lg font-black text-[var(--text-primary)]">
                    ۱. انتخاب پکیج و دوره پرداخت
                  </h2>
                  <div className="inline-flex rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-1 text-xs">
                    <button
                      type="button"
                      onClick={() => setCycle("monthly")}
                      className={`rounded-full px-3.5 py-1.5 font-bold cursor-pointer ${
                        cycle === "monthly"
                          ? "bg-[var(--accent-lime)] text-[var(--accent-lime-ink)]"
                          : "text-[var(--text-secondary)]"
                      }`}
                    >
                      ماهانه
                    </button>
                    <button
                      type="button"
                      onClick={() => setCycle("quarterly")}
                      className={`rounded-full px-3.5 py-1.5 font-bold cursor-pointer ${
                        cycle === "quarterly"
                          ? "bg-[var(--accent-lime)] text-[var(--accent-lime-ink)]"
                          : "text-[var(--text-secondary)]"
                      }`}
                    >
                      ۳ ماهه (۱۵٪ تخفیف)
                    </button>
                  </div>
                </div>

                <div className="grid gap-4 md:grid-cols-3">
                  {PRICING_PLANS.map((plan) => {
                    const isSelected = plan.id === selectedPlanId;
                    const price =
                      cycle === "monthly"
                        ? plan.monthlyPrice
                        : plan.quarterlyPrice;

                    return (
                      <button
                        key={plan.id}
                        type="button"
                        onClick={() => setSelectedPlanId(plan.id)}
                        className={`flex flex-col rounded-3xl border p-4 text-right transition cursor-pointer ${
                          isSelected
                            ? "border-[var(--accent-lime)] bg-[var(--accent-lime)]/15 ring-2 ring-[var(--accent-lime)]/40"
                            : "border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--accent-lime)]/60"
                        }`}
                      >
                        <div className="flex w-full items-center justify-between gap-2">
                          <span className="text-base font-black text-[var(--text-primary)]">
                            {plan.name}
                          </span>
                          <span
                            className={`flex h-5 w-5 items-center justify-center rounded-full border ${
                              isSelected
                                ? "border-[var(--accent-lime)] bg-[var(--accent-lime)] text-[var(--accent-lime-ink)]"
                                : "border-[var(--border-subtle)]"
                            }`}
                          >
                            {isSelected && <Check className="h-3.5 w-3.5" />}
                          </span>
                        </div>
                        <p className="mt-1 text-[11px] text-[var(--text-secondary)]">
                          {plan.sessionsLabel}
                        </p>
                        <p className="tabular-nums-fa mt-4 text-xl font-black text-[var(--text-primary)]">
                          {formatToman(price)}
                          <span className="mr-1 text-[11px] font-medium text-[var(--text-secondary)]">
                            تومان/ماه
                          </span>
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* اطلاعات ورزشکار */}
            <div className="rounded-[2rem] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-6">
              <h2 className="mb-5 flex items-center gap-2 text-lg font-black text-[var(--text-primary)]">
                <User className="h-5 w-5" />
                {mode === "membership"
                  ? "۲. مشخصات ورزشکار"
                  : "مشخصات جهت رزرو تست رایگان"}
              </h2>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-1.5 block text-xs font-bold text-[var(--text-secondary)]">
                    نام و نام خانوادگی
                  </span>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="مثلاً: رضا محمدی"
                    className="w-full rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-3 text-sm font-semibold text-[var(--text-primary)] outline-none placeholder:text-[var(--text-secondary)]/60 focus:border-[var(--accent-lime)]"
                  />
                </label>

                <label className="block">
                  <span className="mb-1.5 block text-xs font-bold text-[var(--text-secondary)]">
                    شماره موبایل
                  </span>
                  <input
                    type="tel"
                    required
                    dir="ltr"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="09123456789"
                    className="tabular-nums-fa w-full rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-3 text-right text-sm font-semibold text-[var(--text-primary)] outline-none placeholder:text-[var(--text-secondary)]/60 focus:border-[var(--accent-lime)]"
                  />
                </label>

                <label className="block">
                  <span className="mb-1.5 block text-xs font-bold text-[var(--text-secondary)]">
                    هدف اصلی تمرین
                  </span>
                  <select
                    value={goal}
                    onChange={(e) => setGoal(e.target.value)}
                    className="w-full rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-3 text-sm font-semibold text-[var(--text-primary)] outline-none focus:border-[var(--accent-lime)]"
                  >
                    <option>عضله‌سازی و تناسب اندام</option>
                    <option>چربی‌سوزی و کاهش وزن</option>
                    <option>افزایش قدرت و رکورد</option>
                    <option>حرکات اصلاحی و رفع درد نشیمن</option>
                  </select>
                </label>

                <label className="block">
                  <span className="mb-1.5 block text-xs font-bold text-[var(--text-secondary)]">
                    ساعت ترجیحی تمرین
                  </span>
                  <select
                    value={preferredTime}
                    onChange={(e) => setPreferredTime(e.target.value)}
                    className="w-full rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-3 text-sm font-semibold text-[var(--text-primary)] outline-none focus:border-[var(--accent-lime)]"
                  >
                    <option>صبح (۶ تا ۱۰)</option>
                    <option>ظهر خلوت (۱۰ تا ۱۶)</option>
                    <option>عصر (۱۷ تا ۲۰)</option>
                    <option>شب (۲۰ تا ۲۳:۳۰)</option>
                  </select>
                </label>
              </div>

              {error && (
                <p className="mt-4 rounded-2xl border border-rose-500/40 bg-rose-500/10 px-4 py-2.5 text-xs font-bold text-rose-600 dark:text-rose-300">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--accent-lime)] px-6 py-3.5 text-sm font-black text-[var(--accent-lime-ink)] transition hover:bg-[var(--accent-lime-hover)] sm:w-auto sm:min-w-[240px] cursor-pointer"
              >
                <span>
                  {mode === "trial"
                    ? "تایید و رزرو جلسه تست رایگان"
                    : "صدور پیش‌فاکتور نمایشی"}
                </span>
                <ArrowUpLeft className="h-4 w-4" />
              </button>
            </div>
          </form>

          {/* خلاصه پیش‌فاکتور */}
          <aside className="lg:col-span-4">
            <div className="sticky top-24 rounded-[2rem] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-6">
              <div className="flex items-center gap-2 text-sm font-black text-[var(--text-primary)]">
                {mode === "trial" ? (
                  <Calendar className="h-5 w-5" />
                ) : (
                  <CreditCard className="h-5 w-5" />
                )}
                <span>
                  {mode === "trial" ? "خلاصه جلسه تست" : "خلاصه پیش‌فاکتور"}
                </span>
              </div>

              <div className="mt-5 space-y-3 border-y border-[var(--border-subtle)] py-4 text-sm">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[var(--text-secondary)]">انتخاب</span>
                  <span className="font-bold text-[var(--text-primary)]">
                    {mode === "trial" ? "تست رایگان ۱ جلسه" : selectedPlan.name}
                  </span>
                </div>

                {mode === "membership" && (
                  <>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[var(--text-secondary)]">دوره</span>
                      <span className="font-bold text-[var(--text-primary)]">
                        {cycle === "monthly" ? "۱ ماهه" : "۳ ماهه"}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[var(--text-secondary)]">
                        هزینه هر ماه
                      </span>
                      <span className="tabular-nums-fa font-bold text-[var(--text-primary)]">
                        {formatToman(monthlyEquivalent)} تومان
                      </span>
                    </div>
                    {cycle === "quarterly" && (
                      <div className="flex items-center justify-between gap-2 text-xs text-emerald-600 dark:text-emerald-400">
                        <span>سود تخفیف ۳ ماهه</span>
                        <span className="tabular-nums-fa font-black">
                          {formatToman(quarterlySavings)}- تومان
                        </span>
                      </div>
                    )}
                  </>
                )}
              </div>

              <div className="mt-4 flex items-baseline justify-between gap-2">
                <span className="text-sm font-bold text-[var(--text-secondary)]">
                  مبلغ نهایی
                </span>
                <span className="tabular-nums-fa text-2xl font-black text-[var(--text-primary)]">
                  {totalPayable === 0
                    ? "رایگان"
                    : `${formatToman(totalPayable)} تومان`}
                </span>
              </div>

              <ul className="mt-5 space-y-2 text-xs text-[var(--text-secondary)]">
                {(mode === "trial"
                  ? [
                      "بازدید از تمام سالن‌ها و دستگاه‌ها",
                      "آشنایی با سیستم پنل جلسات باقی‌مانده",
                      "مشاوره ۱۵ دقیقه‌ای با مربی سالن",
                    ]
                  : selectedPlan.features
                ).map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--text-primary)]" />
                    <span className="leading-6">{item}</span>
                  </li>
                ))}
              </ul>

              <p className="mt-5 rounded-2xl bg-[var(--bg-surface)] p-3 text-[11px] leading-5 text-[var(--text-secondary)]">
                در نسخه عملیاتی، درگاه پرداخت آنلاین (شاپرکی) و ارسال پیامک تایید
                عضویت به این مرحله متصل می‌شود.
              </p>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}