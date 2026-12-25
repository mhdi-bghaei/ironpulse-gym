import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { NutritionClient } from "@/components/nutrition/NutritionClient";

export const metadata: Metadata = {
  title: "تغذیه ورزشی و ماشین‌حساب BMI و کالری",
  description:
    "محاسبه رایگان شاخص توده بدنی (BMI)، کالری روزانه و ماکروهای پروتئین، کربوهیدرات و چربی همراه با نمونه وعده‌های ایرانی باشگاه آیرون‌پالس.",
  alternates: { canonical: "/nutrition/" },
};

export default function NutritionPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <NutritionClient />
      </main>
      <Footer />
    </div>
  );
}