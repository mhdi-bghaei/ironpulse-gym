import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ProgramsClient } from "@/components/programs/ProgramsClient";

export const metadata: Metadata = {
  title: "برنامه‌های تمرینی بدنسازی، چربی‌سوزی و اصلاحی",
  description:
    "مشاهده و مقایسه برنامه‌های تمرینی عضله‌سازی، هوازی HIIT، مربی خصوصی VIP و حرکات اصلاحی ویژه آقایان در باشگاه آیرون‌پالس.",
  alternates: { canonical: "/programs/" },
};

export default function ProgramsPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <ProgramsClient />
      </main>
      <Footer />
    </div>
  );
}