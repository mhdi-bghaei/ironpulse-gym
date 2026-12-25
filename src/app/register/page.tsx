import { Suspense } from "react";
import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { RegisterClient } from "@/components/register/RegisterClient";

export const metadata: Metadata = {
  title: "ثبت‌نام و رزرو جلسه تست رایگان",
  description:
    "انتخاب پکیج عضویت ماهانه یا سه‌ماهه و رزرو آنلاین یک جلسه تست رایگان در باشگاه بدنسازی آقایان آیرون‌پالس.",
  alternates: { canonical: "/register/" },
};

export default function RegisterPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <Suspense
          fallback={
            <div className="mx-auto max-w-7xl px-4 py-16 text-center text-sm text-[var(--text-secondary)]">
              در حال بارگذاری فرم ثبت‌نام...
            </div>
          }
        >
          <RegisterClient />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}