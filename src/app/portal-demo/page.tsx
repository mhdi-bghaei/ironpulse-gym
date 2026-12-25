import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PortalDemoClient } from "@/components/portal/PortalDemoClient";

export const metadata: Metadata = {
  title: "دموی پنل ورزشکار | پیگیری جلسات باقی‌مانده",
  description:
    "پیش‌نمایش تعاملی پنل هوشمند باشگاه آیرون‌پالس شامل نمایش تعداد جلسات باقی‌مانده، کارت ورود QR، چک‌لیست برنامه تمرینی و نمودار پیشرفت وزن.",
  alternates: { canonical: "/portal-demo/" },
};

export default function PortalDemoPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <PortalDemoClient />
      </main>
      <Footer />
    </div>
  );
}