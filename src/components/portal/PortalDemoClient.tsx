"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Activity,
  AlertTriangle,
  ArrowUpLeft,
  CalendarCheck,
  CheckCircle2,
  Circle,
  Clock,
  PauseCircle,
  RotateCcw,
  TrendingDown,
  UserCheck,
} from "lucide-react";
import { PORTAL_MOCK_MEMBER, toPersianDigits } from "@/data/gym";

// الگوی QR نمایشی و متقارن (بدون نیاز به پکیج اضافه)
const QR_SIZE = 17;
function isQrCellFilled(row: number, col: number): boolean {
  const inFinder = (r0: number, c0: number) =>
    row >= r0 && row < r0 + 5 && col >= c0 && col < c0 + 5;
  const checkFinder = (r0: number, c0: number) => {
    const r = row - r0;
    const c = col - c0;
    if (r === 0 || r === 4 || c === 0 || c === 4) return true;
    if (r === 2 && c === 2) return true;
    return false;
  };
  if (inFinder(0, 0)) return checkFinder(0, 0);
  if (inFinder(0, QR_SIZE - 5)) return checkFinder(0, QR_SIZE - 5);
  if (inFinder(QR_SIZE - 5, 0)) return checkFinder(QR_SIZE - 5, 0);

  if (row === 5 && col < 6) return false;
  if (col === 5 && row < 6) return false;
  if (row === 5 && col > QR_SIZE - 7) return false;
  if (col === QR_SIZE - 6 && row < 6) return false;

  const hash = (row * 31 + col * 17 + row * col * 7) % 11;
  return hash < 5;
}

function DemoQrCode() {
  const cells: { x: number; y: number }[] = [];
  for (let r = 0; r < QR_SIZE; r++) {
    for (let c = 0; c < QR_SIZE; c++) {
      if (isQrCellFilled(r, c)) cells.push({ x: c, y: r });
    }
  }
  return (
    <svg
      viewBox={`-1 -1 ${QR_SIZE + 2} ${QR_SIZE + 2}`}
      className="h-32 w-32 rounded-xl bg-white p-1.5"
      role="img"
      aria-label="کارت ورود دیجیتال QR نمایشی"
    >
      {cells.map((cell) => (
        <rect
          key={`${cell.x}-${cell.y}`}
          x={cell.x}
          y={cell.y}
          width={0.92}
          height={0.92}
          rx={0.14}
          fill="#0a0c08"
        />
      ))}
    </svg>
  );
}

export function PortalDemoClient() {
  const [remaining, setRemaining] = useState(PORTAL_MOCK_MEMBER.remainingSessions);
  const [isFrozen, setIsFrozen] = useState(false);
  const [freezeDaysLeft, setFreezeDaysLeft] = useState(
    PORTAL_MOCK_MEMBER.freezeDaysLeft
  );
  const [attendance, setAttendance] = useState(PORTAL_MOCK_MEMBER.recentAttendance);
  const [completedIds, setCompletedIds] = useState<string[]>(["ex1"]);
  const [selectedWeekIdx, setSelectedWeekIdx] = useState(
    PORTAL_MOCK_MEMBER.weightHistory.length - 1
  );

  const used = PORTAL_MOCK_MEMBER.totalSessions - remaining;
  const progressPct = Math.round(
    (remaining / PORTAL_MOCK_MEMBER.totalSessions) * 100
  );

  // رنگ‌بندی هوشمند هشدار جلسات باقی‌مانده
  const statusInfo = isFrozen
    ? {
        label: "اشتراک موقتاً فریز شده",
        barClass: "bg-sky-400",
        badgeClass: "bg-sky-500/20 text-sky-700 dark:text-sky-300",
      }
    : remaining === 0
      ? {
          label: "اتمام جلسات — نیاز به تمدید فوری",
          barClass: "bg-rose-500",
          badgeClass: "bg-rose-500/20 text-rose-700 dark:text-rose-300",
        }
      : remaining <= 3
        ? {
            label: "هشدار تمدید — کمتر از ۴ جلسه مانده",
            barClass: "bg-amber-400",
            badgeClass: "bg-amber-500/20 text-amber-700 dark:text-amber-300",
          }
        : {
            label: "اشتراک فعال و منظم",
            barClass: "bg-[var(--accent-lime)]",
            badgeClass: "bg-[var(--accent-lime)] text-[var(--accent-lime-ink)]",
          };

  function handleCheckIn() {
    if (isFrozen || remaining <= 0) return;
    setRemaining((prev) => prev - 1);

    const now = new Date();
    const dateStr = new Intl.DateTimeFormat("fa-IR", {
      timeZone: "Asia/Tehran",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).format(now);
    const dayStr = new Intl.DateTimeFormat("fa-IR", {
      timeZone: "Asia/Tehran",
      weekday: "long",
    }).format(now);
    const timeStr = new Intl.DateTimeFormat("fa-IR", {
      timeZone: "Asia/Tehran",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    }).format(now);

    setAttendance((prev) => [
      {
        date: dateStr,
        day: dayStr,
        time: timeStr,
        workout: "ثبت حضور نمایشی (اسکن QR)",
      },
      ...prev.slice(0, 5),
    ]);
  }

  function handleToggleFreeze() {
    if (isFrozen) {
      setIsFrozen(false);
      setFreezeDaysLeft((prev) =>
        Math.min(PORTAL_MOCK_MEMBER.freezeDaysLeft, prev + 1)
      );
    } else if (freezeDaysLeft > 0) {
      setIsFrozen(true);
      setFreezeDaysLeft((prev) => prev - 1);
    }
  }

  function handleResetDemo() {
    setRemaining(PORTAL_MOCK_MEMBER.remainingSessions);
    setIsFrozen(false);
    setFreezeDaysLeft(PORTAL_MOCK_MEMBER.freezeDaysLeft);
    setAttendance(PORTAL_MOCK_MEMBER.recentAttendance);
    setCompletedIds(["ex1"]);
  }

  function toggleWorkout(id: string) {
    setCompletedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }

  // محاسبات نمودار SVG وزن
  const history = PORTAL_MOCK_MEMBER.weightHistory;
  const chartW = 540;
  const chartH = 190;
  const padX = 44;
  const padY = 24;
  const minW = Math.min(...history.map((h) => h.weight)) - 1;
  const maxW = Math.max(...history.map((h) => h.weight)) + 1;
  const points = history.map((item, idx) => {
    const x =
      padX + (idx / Math.max(1, history.length - 1)) * (chartW - padX * 2);
    const y =
      padY + ((maxW - item.weight) / (maxW - minW)) * (chartH - padY * 2);
    return { ...item, x, y };
  });
  const linePath = points
    .map((p, i) => `${i === 0 ? "M" : "L"} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
    .join(" ");
  const areaPath = `${linePath} L ${points[points.length - 1].x.toFixed(1)} ${(chartH - padY).toFixed(1)} L ${points[0].x.toFixed(1)} ${(chartH - padY).toFixed(1)} Z`;

  const workoutDonePct = Math.round(
    (completedIds.length / PORTAL_MOCK_MEMBER.todayWorkout.length) * 100
  );

  return (
    <div className="mx-auto max-w-7xl px-4 pt-6 pb-12 sm:px-6">
      {/* هدر و دکمه‌های شبیه‌ساز دمو */}
      <div className="mb-8 flex flex-col items-start justify-between gap-5 rounded-[2rem] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-6 sm:p-8 lg:flex-row lg:items-center">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-lime)] px-3 py-1 text-xs font-black text-[var(--accent-lime-ink)]">
            <UserCheck className="h-3.5 w-3.5" />
            دموی تعاملی پنل ورزشکار
          </span>
          <h1 className="mt-3 text-2xl font-black text-[var(--text-primary)] sm:text-4xl">
            داشبورد هوشمند پیگیری جلسات
          </h1>
          <p className="mt-2 max-w-xl text-sm leading-7 text-[var(--text-secondary)]">
            برای تست تجربه ورزشکار، روی دکمه{" "}
            <strong className="text-[var(--text-primary)]">
              «ثبت حضور نمایشی»
            </strong>{" "}
            کلیک کن و ببین چطور شمارنده جلسات و رنگ‌بندی هشدار تمدید تغییر می‌کند.
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={handleCheckIn}
            disabled={isFrozen || remaining <= 0}
            className="inline-flex items-center gap-2 rounded-full bg-[var(--accent-lime)] px-5 py-2.5 text-xs font-black text-[var(--accent-lime-ink)] transition hover:bg-[var(--accent-lime-hover)] disabled:cursor-not-allowed disabled:opacity-45 sm:text-sm cursor-pointer"
          >
            <CalendarCheck className="h-4 w-4" />
            <span>ثبت حضور نمایشی (۱ جلسه -)</span>
          </button>

          <button
            type="button"
            onClick={handleToggleFreeze}
            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2.5 text-xs font-bold text-[var(--text-primary)] transition hover:border-[var(--accent-lime)] sm:text-sm cursor-pointer"
          >
            <PauseCircle className="h-4 w-4" />
            <span>{isFrozen ? "آزاد کردن اشتراک" : "فریز ۱ روزه"}</span>
          </button>

          <button
            type="button"
            onClick={handleResetDemo}
            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] px-4 py-2.5 text-xs font-bold text-[var(--text-secondary)] transition hover:text-[var(--text-primary)] sm:text-sm cursor-pointer"
          >
            <RotateCcw className="h-4 w-4" />
            <span>ریست</span>
          </button>
        </div>
      </div>

      {/* کارت‌های اصلی داشبورد */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* شمارنده بزرگ جلسات باقی‌مانده */}
        <div className="rounded-[2rem] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-6 sm:p-8 lg:col-span-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs font-semibold text-[var(--text-secondary)]">
                وضعیت اشتراک {PORTAL_MOCK_MEMBER.planName}
              </p>
              <h2 className="mt-1 text-xl font-black text-[var(--text-primary)]">
                خوش آمدی، {PORTAL_MOCK_MEMBER.fullName}
              </h2>
            </div>
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-black ${statusInfo.badgeClass}`}
            >
              {!isFrozen && remaining <= 3 && (
                <AlertTriangle className="h-3.5 w-3.5" />
              )}
              {statusInfo.label}
            </span>
          </div>

          <div className="mt-7 grid gap-4 sm:grid-cols-3">
            <div className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
              <p className="text-xs font-semibold text-[var(--text-secondary)]">
                جلسات باقی‌مانده
              </p>
              <p className="tabular-nums-fa mt-2 text-4xl font-black text-[var(--text-primary)]">
                {toPersianDigits(remaining)}
                <span className="mr-1.5 text-sm font-semibold text-[var(--text-secondary)]">
                  از {toPersianDigits(PORTAL_MOCK_MEMBER.totalSessions)}
                </span>
              </p>
              <div className="mt-4 h-2.5 w-full overflow-hidden rounded-full bg-[var(--border-subtle)]">
                <div
                  className={`h-full rounded-full transition-all duration-300 ${statusInfo.barClass}`}
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>

            <div className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
              <p className="text-xs font-semibold text-[var(--text-secondary)]">
                جلسات استفاده‌شده
              </p>
              <p className="tabular-nums-fa mt-2 text-4xl font-black text-[var(--text-primary)]">
                {toPersianDigits(used)}
              </p>
              <p className="mt-3 text-xs text-[var(--text-secondary)]">
                شروع دوره: {PORTAL_MOCK_MEMBER.startDate}
              </p>
            </div>

            <div className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
              <p className="text-xs font-semibold text-[var(--text-secondary)]">
                مهلت باقی‌مانده تا انقضا
              </p>
              <p className="tabular-nums-fa mt-2 text-4xl font-black text-[var(--text-primary)]">
                {toPersianDigits(PORTAL_MOCK_MEMBER.daysLeft)}
                <span className="mr-1.5 text-sm font-semibold text-[var(--text-secondary)]">
                  روز
                </span>
              </p>
              <p className="mt-3 text-xs text-[var(--text-secondary)]">
                فریز مجاز باقی‌مانده: {toPersianDigits(freezeDaysLeft)} روز
              </p>
            </div>
          </div>

          {remaining <= 3 && !isFrozen && (
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-amber-500/40 bg-amber-500/10 p-4 text-xs sm:text-sm">
              <p className="font-bold text-amber-700 dark:text-amber-300">
                {remaining === 0
                  ? "جلسات شما به پایان رسیده است. برای جلوگیری از وقفه در تمرین، اشتراک را تمدید کنید."
                  : `یادآور هوشمند: فقط ${toPersianDigits(remaining)} جلسه از اشتراک شما باقی مانده است.`}
              </p>
              <Link
                href="/register?plan=pro"
                className="inline-flex items-center gap-1 rounded-full bg-[var(--accent-lime)] px-4 py-2 text-xs font-black text-[var(--accent-lime-ink)]"
              >
                <span>تمدید آنلاین</span>
                <ArrowUpLeft className="h-3.5 w-3.5" />
              </Link>
            </div>
          )}
        </div>

        {/* کارت عضویت دیجیتال با QR Code */}
        <div className="flex flex-col items-center justify-between rounded-[2rem] border border-white/10 bg-[#0d100a] p-6 text-center text-white shadow-xl lg:col-span-4">
          <div className="w-full text-right">
            <p className="text-[11px] font-bold tracking-wider text-[#c6f10e]">
              IRONPULSE DIGITAL PASS
            </p>
            <h3 className="mt-1 text-lg font-black">کارت ورود دیجیتال</h3>
          </div>

          <div className="my-5 flex flex-col items-center gap-3">
            <DemoQrCode />
            <p className="tabular-nums-fa rounded-full border border-white/15 bg-white/10 px-4 py-1 text-xs font-bold tracking-widest">
              {PORTAL_MOCK_MEMBER.memberCode}
            </p>
          </div>

          <div className="w-full space-y-1.5 border-t border-white/10 pt-4 text-xs text-white/75">
            <div className="flex items-center justify-between">
              <span>مربی ناظر:</span>
              <strong className="text-white">{PORTAL_MOCK_MEMBER.coachName}</strong>
            </div>
            <div className="flex items-center justify-between">
              <span>تاریخ انقضا:</span>
              <strong className="tabular-nums-fa text-white">
                {PORTAL_MOCK_MEMBER.expiryDate}
              </strong>
            </div>
          </div>
        </div>
      </div>

      {/* چک‌لیست تمرین روزانه + نمودار پیشرفت وزن */}
      <div className="mt-6 grid gap-6 lg:grid-cols-12">
        {/* چک‌لیست تمرین */}
        <div className="rounded-[2rem] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-6 lg:col-span-5">
          <div className="flex items-center justify-between gap-2">
            <h2 className="flex items-center gap-2 text-lg font-black text-[var(--text-primary)]">
              <Activity className="h-5 w-5" />
              برنامه تمرین امروز
            </h2>
            <span className="tabular-nums-fa rounded-full bg-[var(--accent-lime)] px-3 py-1 text-xs font-black text-[var(--accent-lime-ink)]">
              {toPersianDigits(workoutDonePct)}٪ انجام‌شده
            </span>
          </div>
          <p className="mt-1 text-xs text-[var(--text-secondary)]">
            روی هر حرکت کلیک کن تا تیک بخورد (سینه و جلو بازو)
          </p>

          <ul className="mt-5 space-y-2.5">
            {PORTAL_MOCK_MEMBER.todayWorkout.map((ex) => {
              const done = completedIds.includes(ex.id);
              return (
                <li key={ex.id}>
                  <button
                    type="button"
                    onClick={() => toggleWorkout(ex.id)}
                    className={`flex w-full items-center justify-between gap-3 rounded-2xl border p-3.5 text-right transition cursor-pointer ${
                      done
                        ? "border-[var(--accent-lime)]/60 bg-[var(--accent-lime)]/12"
                        : "border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--accent-lime)]/50"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      {done ? (
                        <CheckCircle2 className="h-5 w-5 shrink-0 text-[var(--text-primary)]" />
                      ) : (
                        <Circle className="h-5 w-5 shrink-0 text-[var(--text-secondary)]" />
                      )}
                      <div>
                        <p
                          className={`text-sm font-bold ${
                            done
                              ? "text-[var(--text-secondary)] line-through"
                              : "text-[var(--text-primary)]"
                          }`}
                        >
                          {ex.name}
                        </p>
                        <p className="text-[11px] text-[var(--text-secondary)]">
                          {ex.sets}
                        </p>
                      </div>
                    </div>
                    <span className="tabular-nums-fa rounded-xl bg-[var(--bg-elevated)] px-2.5 py-1 text-[10px] font-bold text-[var(--text-secondary)]">
                      {ex.rest}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        {/* نمودار روند وزن */}
        <div className="rounded-[2rem] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-6 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="flex items-center gap-2 text-lg font-black text-[var(--text-primary)]">
                <TrendingDown className="h-5 w-5" />
                نمودار روند وزن در ۶ هفته اخیر
              </h2>
              <p className="mt-1 text-xs text-[var(--text-secondary)]">
                تغییر کل: ۳.۹- کیلوگرم کاهش وزن اصولی
              </p>
            </div>
            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2 text-center">
              <span className="block text-[10px] text-[var(--text-secondary)]">
                {history[selectedWeekIdx].week}
              </span>
              <span className="tabular-nums-fa text-base font-black text-[var(--text-primary)]">
                {toPersianDigits(history[selectedWeekIdx].weight)} کیلوگرم
              </span>
            </div>
          </div>

          <div className="mt-5 overflow-x-auto">
            <svg
              viewBox={`0 0 ${chartW} ${chartH}`}
              className="h-auto w-full min-w-[360px]"
              role="img"
              aria-label="نمودار کاهش وزن در ۶ هفته"
            >
              <defs>
                <linearGradient id="weightAreaGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--accent-lime)" stopOpacity="0.45" />
                  <stop offset="100%" stopColor="var(--accent-lime)" stopOpacity="0.0" />
                </linearGradient>
              </defs>

              {[0, 0.5, 1].map((t) => {
                const y = padY + t * (chartH - padY * 2);
                const val = (maxW - t * (maxW - minW)).toFixed(1);
                return (
                  <g key={t}>
                    <line
                      x1={padX}
                      y1={y}
                      x2={chartW - padX}
                      y2={y}
                      stroke="var(--border-subtle)"
                      strokeDasharray="4 4"
                    />
                    <text
                      x={padX - 8}
                      y={y + 4}
                      textAnchor="end"
                      fontSize="10"
                      fill="var(--text-secondary)"
                    >
                      {toPersianDigits(val)}
                    </text>
                  </g>
                );
              })}

              <path d={areaPath} fill="url(#weightAreaGrad)" />
              <path
                d={linePath}
                fill="none"
                stroke="var(--accent-lime)"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {points.map((pt, idx) => {
                const isSelected = idx === selectedWeekIdx;
                return (
                  <g
                    key={pt.week}
                    onClick={() => setSelectedWeekIdx(idx)}
                    className="cursor-pointer"
                  >
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r={isSelected ? 7 : 5}
                      fill={isSelected ? "#0a0c08" : "var(--accent-lime)"}
                      stroke="var(--accent-lime)"
                      strokeWidth="2.5"
                    />
                    <text
                      x={pt.x}
                      y={chartH - 4}
                      textAnchor="middle"
                      fontSize="10"
                      fill="var(--text-secondary)"
                    >
                      {pt.week}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* تاریخچه حضورغیاب */}
          <div className="mt-6 border-t border-[var(--border-subtle)] pt-5">
            <h3 className="mb-3 flex items-center gap-2 text-sm font-black text-[var(--text-primary)]">
              <Clock className="h-4 w-4" />
              آخرین ترددهای ثبت‌شده
            </h3>
            <div className="grid gap-2 sm:grid-cols-2">
              {attendance.slice(0, 4).map((item, idx) => (
                <div
                  key={`${item.date}-${item.time}-${idx}`}
                  className="flex items-center justify-between gap-2 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-xs"
                >
                  <div>
                    <p className="font-bold text-[var(--text-primary)]">
                      {item.workout}
                    </p>
                    <p className="tabular-nums-fa mt-0.5 text-[11px] text-[var(--text-secondary)]">
                      {item.day}، {item.date}
                    </p>
                  </div>
                  <span className="tabular-nums-fa rounded-full bg-[var(--bg-elevated)] px-2.5 py-1 font-bold text-[var(--text-primary)]">
                    {item.time}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* باکس فروش برای صاحب باشگاه */}
      <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-[2rem] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-6">
        <p className="max-w-2xl text-sm leading-7 text-[var(--text-secondary)]">
          <strong className="text-[var(--text-primary)]">
            ویژه مدیران باشگاه:
          </strong>{" "}
          این پنل در نسخه نهایی به پنل ادمین (مدیریت اعضا، ثبت تردد با بارکدخوان و
          گزارش شهریه)، درگاه پرداخت آنلاین و پیامک یادآور خودکار متصل می‌شود.
        </p>
        <Link
          href="/register"
          className="inline-flex items-center gap-2 rounded-full bg-[var(--accent-lime)] px-5 py-2.5 text-sm font-black text-[var(--accent-lime-ink)] transition hover:bg-[var(--accent-lime-hover)]"
        >
          <span>مشاهده فرم ثبت‌نام</span>
          <ArrowUpLeft className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}