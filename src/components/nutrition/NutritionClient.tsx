"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Activity,
  ArrowUpLeft,
  Calculator,
  Check,
  Droplets,
  Flame,
  Utensils,
} from "lucide-react";
import {
  NUTRITION_MEALS,
  NUTRITION_TIPS,
  toPersianDigits,
  type MealPlanSample,
} from "@/data/gym";
import { assetPath } from "@/lib/paths";

type GoalType = "cut" | "maintain" | "bulk";
type MealFilter = "all" | GoalType;

const ACTIVITY_LEVELS = [
  { id: "sedentary", label: "کم‌تحرک (بدون تمرین منظم)", factor: 1.2 },
  { id: "light", label: "سبک (۱ تا ۳ روز تمرین)", factor: 1.375 },
  { id: "moderate", label: "متوسط (۳ تا ۵ روز تمرین)", factor: 1.55 },
  { id: "active", label: "فعال (۶ روز تمرین سنگین)", factor: 1.725 },
];

const GOALS: { id: GoalType; label: string; desc: string }[] = [
  { id: "cut", label: "چربی‌سوزی", desc: "کسر کالری اصولی" },
  { id: "maintain", label: "حفظ فرم", desc: "تثبیت وزن و انرژی" },
  { id: "bulk", label: "عضله‌سازی", desc: "مازاد کالری کنترل‌شده" },
];

export function NutritionClient() {
  const [age, setAge] = useState(26);
  const [height, setHeight] = useState(178);
  const [weight, setWeight] = useState(80);
  const [activityFactor, setActivityFactor] = useState(1.55);
  const [goal, setGoal] = useState<GoalType>("cut");
  const [mealFilter, setMealFilter] = useState<MealFilter>("all");

  const calc = useMemo(() => {
    const safeAge = Math.min(80, Math.max(14, Number(age) || 26));
    const safeHeight = Math.min(220, Math.max(130, Number(height) || 178));
    const safeWeight = Math.min(200, Math.max(40, Number(weight) || 80));

    const heightM = safeHeight / 100;
    const bmi = safeWeight / (heightM * heightM);

    let bmiStatus = "وزن نرمال";
    let bmiBadgeClass = "bg-emerald-500/20 text-emerald-700 dark:text-emerald-300";
    if (bmi < 18.5) {
      bmiStatus = "کم‌وزن";
      bmiBadgeClass = "bg-sky-500/20 text-sky-700 dark:text-sky-300";
    } else if (bmi >= 25 && bmi < 30) {
      bmiStatus = "اضافه‌وزن";
      bmiBadgeClass = "bg-amber-500/20 text-amber-700 dark:text-amber-300";
    } else if (bmi >= 30) {
      bmiStatus = "نیازمند برنامه کاهش وزن";
      bmiBadgeClass = "bg-rose-500/20 text-rose-700 dark:text-rose-300";
    }

    const bmiMarkerPercent = Math.min(
      98,
      Math.max(2, ((bmi - 15) / (35 - 15)) * 100)
    );

    // فرمول Mifflin-St Jeor ویژه آقایان
    const bmr = 10 * safeWeight + 6.25 * safeHeight - 5 * safeAge + 5;
    const tdee = Math.round(bmr * activityFactor);

    const targetCalories =
      goal === "cut"
        ? Math.max(1500, tdee - 450)
        : goal === "bulk"
          ? tdee + 300
          : tdee;

    const proteinPerKg = goal === "cut" ? 2.1 : goal === "bulk" ? 1.9 : 1.8;
    const proteinGrams = Math.round(safeWeight * proteinPerKg);
    const fatGrams = Math.max(45, Math.round((targetCalories * 0.25) / 9));
    const carbsGrams = Math.max(
      60,
      Math.round((targetCalories - proteinGrams * 4 - fatGrams * 9) / 4)
    );

    const macroTotalCals = proteinGrams * 4 + fatGrams * 9 + carbsGrams * 4;
    const proteinPct = Math.round(((proteinGrams * 4) / macroTotalCals) * 100);
    const fatPct = Math.round(((fatGrams * 9) / macroTotalCals) * 100);
    const carbsPct = Math.max(0, 100 - proteinPct - fatPct);

    const waterLiters = (safeWeight * 0.035).toFixed(1);

    const recommendation =
      goal === "cut"
        ? {
            program: "چربی‌سوزی و هوازی HIIT",
            plan: "پلن حرفه‌ای (۱۶ جلسه)",
            href: "/register?plan=pro",
          }
        : goal === "bulk"
          ? {
              program: "بدنسازی و هایپرتروفی",
              plan: "پلن VIP اختصاصی",
              href: "/register?plan=vip",
            }
          : {
              program: "فانکشنال و حرکات اصلاحی",
              plan: "پلن پایه (۱۲ جلسه)",
              href: "/register?plan=basic",
            };

    return {
      bmi: bmi.toFixed(1),
      bmiStatus,
      bmiBadgeClass,
      bmiMarkerPercent,
      tdee,
      targetCalories,
      proteinGrams,
      fatGrams,
      carbsGrams,
      proteinPct,
      fatPct,
      carbsPct,
      waterLiters,
      recommendation,
    };
  }, [age, height, weight, activityFactor, goal]);

  const filteredMeals: MealPlanSample[] =
    mealFilter === "all"
      ? NUTRITION_MEALS
      : NUTRITION_MEALS.filter((m) => m.goal === mealFilter);

  return (
    <div className="mx-auto max-w-7xl px-4 pt-6 pb-12 sm:px-6">
      {/* هیرو تغذیه */}
      <section className="grid items-center gap-8 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-1 text-xs font-bold text-[var(--text-secondary)]">
            <Utensils className="h-3.5 w-3.5" />
            تغذیه و سبک زندگی ورزشی
          </span>
          <h1 className="mt-4 text-3xl leading-[1.2] font-black tracking-tight text-[var(--text-primary)] sm:text-5xl">
            نتیجه واقعی،
            <span className="mt-1 block underline decoration-[var(--accent-lime)] decoration-4 underline-offset-8">
              از آشپزخانه شروع می‌شود
            </span>
          </h1>
          <p className="mt-5 text-sm leading-8 text-[var(--text-secondary)] sm:text-base">
            بدون رژیم‌های عجیب و غیرقابل اجرا؛ با محاسبه‌گر هوشمند زیر، همین الان
            شاخص توده بدنی (BMI)، کالری روزانه و سهم دقیق پروتئین، کربوهیدرات و
            چربی خود را محاسبه کن و نمونه وعده‌های ایرانی را ببین.
          </p>
        </div>

        <div className="lg:col-span-6">
          <div className="relative overflow-hidden rounded-[2rem] border border-[var(--border-subtle)] bg-[#10130d] shadow-xl">
            <img
              src={assetPath("/images/nutrition-meal.webp")}
              alt="بشقاب غذای رژیمی پرپروتئین شامل سینه مرغ گریل و برنج زعفرانی"
              className="aspect-[4/3] w-full object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent"
            />
            <div className="absolute right-5 bottom-5 left-5 flex flex-wrap items-center justify-between gap-2 text-white">
              <span className="rounded-full bg-[#c6f10e] px-3 py-1 text-xs font-black text-[#0a0c08]">
                هماهنگ با سفره ایرانی
              </span>
              <span className="rounded-full bg-black/60 px-3 py-1 text-xs font-bold backdrop-blur-md">
                ۵۲ گرم پروتئین • ۶۲۰ کالری
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ماشین‌حساب هوشمند BMI، کالری و ماکروها */}
      <section className="mt-14 rounded-[2rem] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-6 sm:p-10">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-lime)] px-3 py-1 text-xs font-black text-[var(--accent-lime-ink)]">
              <Calculator className="h-3.5 w-3.5" />
              ابزار هوشمند
            </span>
            <h2 className="mt-3 text-2xl font-black text-[var(--text-primary)] sm:text-3xl">
              ماشین‌حساب BMI، کالری روزانه و ماکروها
            </h2>
          </div>
          <p className="text-xs text-[var(--text-secondary)]">
            محاسبه بر اساس فرمول استاندارد آقایان (Mifflin-St Jeor)
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* ورودی‌ها */}
          <div className="space-y-5 lg:col-span-6">
            <div className="grid gap-4 sm:grid-cols-3">
              <label className="block">
                <span className="mb-1.5 block text-xs font-bold text-[var(--text-secondary)]">
                  سن (سال)
                </span>
                <input
                  type="number"
                  min={14}
                  max={80}
                  value={age}
                  onChange={(e) => setAge(Number(e.target.value))}
                  className="tabular-nums-fa w-full rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-3 text-base font-bold text-[var(--text-primary)] outline-none focus:border-[var(--accent-lime)]"
                />
              </label>

              <label className="block">
                <span className="mb-1.5 block text-xs font-bold text-[var(--text-secondary)]">
                  قد (سانتی‌متر)
                </span>
                <input
                  type="number"
                  min={130}
                  max={220}
                  value={height}
                  onChange={(e) => setHeight(Number(e.target.value))}
                  className="tabular-nums-fa w-full rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-3 text-base font-bold text-[var(--text-primary)] outline-none focus:border-[var(--accent-lime)]"
                />
              </label>

              <label className="block">
                <span className="mb-1.5 block text-xs font-bold text-[var(--text-secondary)]">
                  وزن (کیلوگرم)
                </span>
                <input
                  type="number"
                  min={40}
                  max={200}
                  value={weight}
                  onChange={(e) => setWeight(Number(e.target.value))}
                  className="tabular-nums-fa w-full rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-3 text-base font-bold text-[var(--text-primary)] outline-none focus:border-[var(--accent-lime)]"
                />
              </label>
            </div>

            <label className="block">
              <span className="mb-1.5 block text-xs font-bold text-[var(--text-secondary)]">
                میزان فعالیت هفتگی
              </span>
              <select
                value={activityFactor}
                onChange={(e) => setActivityFactor(Number(e.target.value))}
                className="w-full rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-3 text-sm font-bold text-[var(--text-primary)] outline-none focus:border-[var(--accent-lime)]"
              >
                {ACTIVITY_LEVELS.map((lvl) => (
                  <option key={lvl.id} value={lvl.factor}>
                    {lvl.label}
                  </option>
                ))}
              </select>
            </label>

            <div>
              <span className="mb-2 block text-xs font-bold text-[var(--text-secondary)]">
                هدف فعلی شما
              </span>
              <div className="grid gap-2.5 sm:grid-cols-3">
                {GOALS.map((g) => {
                  const isActive = goal === g.id;
                  return (
                    <button
                      key={g.id}
                      type="button"
                      onClick={() => setGoal(g.id)}
                      className={`rounded-2xl border p-3.5 text-right transition cursor-pointer ${
                        isActive
                          ? "border-[var(--accent-lime)] bg-[var(--accent-lime)] text-[var(--accent-lime-ink)]"
                          : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--accent-lime)]/60"
                      }`}
                    >
                      <p className="text-sm font-black">{g.label}</p>
                      <p
                        className={`mt-0.5 text-[11px] ${
                          isActive
                            ? "text-[#0a0c08]/80"
                            : "text-[var(--text-secondary)]"
                        }`}
                      >
                        {g.desc}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* خروجی‌ها */}
          <div className="space-y-4 rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:p-6 lg:col-span-6">
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="flex items-center gap-1.5 text-xs font-bold text-[var(--text-secondary)]">
                    <Activity className="h-4 w-4" />
                    شاخص BMI
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${calc.bmiBadgeClass}`}
                  >
                    {calc.bmiStatus}
                  </span>
                </div>
                <p className="tabular-nums-fa mt-2 text-3xl font-black text-[var(--text-primary)]">
                  {toPersianDigits(calc.bmi)}
                </p>
                <div className="relative mt-3 h-2 w-full rounded-full bg-gradient-to-l from-rose-500 via-emerald-500 to-sky-400">
                  <span
                    aria-hidden="true"
                    style={{ right: `${calc.bmiMarkerPercent}%` }}
                    className="absolute top-1/2 h-4 w-1.5 -translate-y-1/2 translate-x-1/2 rounded-full border border-black/30 bg-white shadow"
                  />
                </div>
              </div>

              <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4">
                <span className="flex items-center gap-1.5 text-xs font-bold text-[var(--text-secondary)]">
                  <Flame className="h-4 w-4" />
                  کالری هدف روزانه
                </span>
                <p className="tabular-nums-fa mt-2 text-3xl font-black text-[var(--text-primary)]">
                  {toPersianDigits(calc.targetCalories.toLocaleString("en-US"))}
                  <span className="mr-1 text-xs font-semibold text-[var(--text-secondary)]">
                    کیلوکالری
                  </span>
                </p>
                <p className="tabular-nums-fa mt-2 text-[11px] text-[var(--text-secondary)]">
                  کالری نگهداری: {toPersianDigits(calc.tdee.toLocaleString("en-US"))}
                </p>
              </div>
            </div>

            {/* ماکروها */}
            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4">
              <div className="mb-3 flex items-center justify-between text-xs font-bold">
                <span className="text-[var(--text-primary)]">
                  تقسیم درشت‌مغذی‌ها (ماکروهای روزانه)
                </span>
                <span className="inline-flex items-center gap-1 text-[var(--text-secondary)]">
                  <Droplets className="h-3.5 w-3.5" />
                  آب: {toPersianDigits(calc.waterLiters)} لیتر
                </span>
              </div>

              <div className="flex h-3 w-full overflow-hidden rounded-full bg-[var(--bg-surface)]">
                <div
                  className="bg-[var(--accent-lime)] transition-all duration-300"
                  style={{ width: `${calc.proteinPct}%` }}
                />
                <div
                  className="bg-sky-500 transition-all duration-300"
                  style={{ width: `${calc.carbsPct}%` }}
                />
                <div
                  className="bg-amber-400 transition-all duration-300"
                  style={{ width: `${calc.fatPct}%` }}
                />
              </div>

              <div className="mt-4 grid grid-cols-3 gap-2 text-center">
                <div className="rounded-xl bg-[var(--bg-surface)] p-2.5">
                  <p className="text-[11px] text-[var(--text-secondary)]">پروتئین</p>
                  <p className="tabular-nums-fa text-base font-black text-[var(--text-primary)]">
                    {toPersianDigits(calc.proteinGrams)} گرم
                  </p>
                  <p className="tabular-nums-fa text-[10px] text-[var(--text-secondary)]">
                    {toPersianDigits(calc.proteinPct)}٪
                  </p>
                </div>
                <div className="rounded-xl bg-[var(--bg-surface)] p-2.5">
                  <p className="text-[11px] text-[var(--text-secondary)]">
                    کربوهیدرات
                  </p>
                  <p className="tabular-nums-fa text-base font-black text-[var(--text-primary)]">
                    {toPersianDigits(calc.carbsGrams)} گرم
                  </p>
                  <p className="tabular-nums-fa text-[10px] text-[var(--text-secondary)]">
                    {toPersianDigits(calc.carbsPct)}٪
                  </p>
                </div>
                <div className="rounded-xl bg-[var(--bg-surface)] p-2.5">
                  <p className="text-[11px] text-[var(--text-secondary)]">
                    چربی مفید
                  </p>
                  <p className="tabular-nums-fa text-base font-black text-[var(--text-primary)]">
                    {toPersianDigits(calc.fatGrams)} گرم
                  </p>
                  <p className="tabular-nums-fa text-[10px] text-[var(--text-secondary)]">
                    {toPersianDigits(calc.fatPct)}٪
                  </p>
                </div>
              </div>
            </div>

            {/* پیشنهاد هوشمند پلن */}
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--accent-lime)]/50 bg-[var(--accent-lime)]/15 p-4">
              <div>
                <p className="text-[11px] font-bold text-[var(--text-secondary)]">
                  پیشنهاد مناسب هدف شما
                </p>
                <p className="mt-0.5 text-sm font-black text-[var(--text-primary)]">
                  {calc.recommendation.program} — {calc.recommendation.plan}
                </p>
              </div>
              <Link
                href={calc.recommendation.href}
                className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-lime)] px-4 py-2 text-xs font-black text-[var(--accent-lime-ink)] transition hover:bg-[var(--accent-lime-hover)]"
              >
                <span>شروع ثبت‌نام</span>
                <ArrowUpLeft className="h-3.5 w-3.5" />
              </Link>
            </div>

            <p className="text-[11px] leading-5 text-[var(--text-secondary)]">
              توجه: این اعداد تخمین آموزشی هستند و برای برنامه غذایی دقیق پزشکی یا
              مسابقه‌ای، آنالیز حضوری InBody و مشاوره متخصص توصیه می‌شود.
            </p>
          </div>
        </div>
      </section>

      {/* نکات کلیدی سبک زندگی */}
      <section className="mt-14">
        <h2 className="mb-6 text-2xl font-black text-[var(--text-primary)] sm:text-3xl">
          ۴ اصل طلایی تغذیه و ریکاوری
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {NUTRITION_TIPS.map((tip) => (
            <article
              key={tip.title}
              className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-5"
            >
              <span className="tabular-nums-fa inline-block rounded-full bg-[var(--accent-lime)] px-3 py-1 text-[11px] font-black text-[var(--accent-lime-ink)]">
                {tip.metric}
              </span>
              <h3 className="mt-3 text-base font-black text-[var(--text-primary)]">
                {tip.title}
              </h3>
              <p className="mt-2 text-xs leading-6 text-[var(--text-secondary)]">
                {tip.summary}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* نمونه وعده‌های غذایی ایرانی */}
      <section className="mt-14">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-black text-[var(--text-primary)] sm:text-3xl">
              نمونه وعده‌های ورزشی ایرانی
            </h2>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              مناسب استفاده در خانه یا سفارش تازه از بوفه پروتئینی باشگاه
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {(
              [
                { id: "all", label: "همه" },
                { id: "cut", label: "چربی‌سوزی" },
                { id: "maintain", label: "حفظ فرم" },
                { id: "bulk", label: "حجم خشک" },
              ] as const
            ).map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setMealFilter(f.id)}
                className={`rounded-full border px-4 py-1.5 text-xs font-bold transition cursor-pointer ${
                  mealFilter === f.id
                    ? "border-[var(--accent-lime)] bg-[var(--accent-lime)] text-[var(--accent-lime-ink)]"
                    : "border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)]"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {filteredMeals.map((meal) => (
            <article
              key={meal.title}
              className="flex flex-col rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-6"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-full bg-[var(--bg-surface)] px-3 py-1 text-[11px] font-bold text-[var(--text-primary)]">
                  {meal.goalLabel}
                </span>
                <span className="tabular-nums-fa text-xs font-bold text-[var(--text-secondary)]">
                  {meal.calories}
                </span>
              </div>

              <h3 className="mt-4 text-lg font-black text-[var(--text-primary)]">
                {meal.title}
              </h3>
              <p className="mt-1 text-xs text-[var(--text-secondary)]">
                زمان پیشنهادی: {meal.timing}
              </p>

              <div className="mt-4 grid grid-cols-3 gap-2 rounded-2xl bg-[var(--bg-surface)] p-3 text-center text-xs">
                <div>
                  <span className="block text-[10px] text-[var(--text-secondary)]">
                    پروتئین
                  </span>
                  <strong className="tabular-nums-fa text-[var(--text-primary)]">
                    {meal.protein}
                  </strong>
                </div>
                <div>
                  <span className="block text-[10px] text-[var(--text-secondary)]">
                    کربوهیدرات
                  </span>
                  <strong className="tabular-nums-fa text-[var(--text-primary)]">
                    {meal.carbs}
                  </strong>
                </div>
                <div>
                  <span className="block text-[10px] text-[var(--text-secondary)]">
                    چربی
                  </span>
                  <strong className="tabular-nums-fa text-[var(--text-primary)]">
                    {meal.fats}
                  </strong>
                </div>
              </div>

              <ul className="mt-4 space-y-2 text-xs text-[var(--text-secondary)]">
                {meal.ingredients.map((ing) => (
                  <li key={ing} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--text-primary)]" />
                    <span className="leading-6">{ing}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}