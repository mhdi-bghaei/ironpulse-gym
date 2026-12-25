import type { Metadata } from "next";
import { Vazirmatn } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { SITE_CONFIG } from "@/lib/paths";

const vazirmatn = Vazirmatn({
  subsets: ["arabic", "latin"],
  variable: "--font-vazirmatn",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  title: {
    default: "باشگاه بدنسازی آیرون‌پالس | تخصصی آقایان — بدون بهانه، فقط نتیجه",
    template: "%s | آیرون‌پالس",
  },
  description:
    "باشگاه بدنسازی تخصصی آقایان آیرون‌پالس با دستگاه‌های مدرن، مربیان حرفه‌ای، برنامه تمرینی و تغذیه اختصاصی، محاسبه‌گر کالری و پنل پیگیری جلسات باقی‌مانده ورزشکاران.",
  keywords: [
    "باشگاه بدنسازی آقایان",
    "آیرون پالس",
    "ثبت نام باشگاه بدنسازی",
    "برنامه تمرینی بدنسازی",
    "رژیم تغذیه ورزشی",
    "مربی خصوصی بدنسازی",
  ],
  openGraph: {
    type: "website",
    locale: "fa_IR",
    siteName: "باشگاه آیرون‌پالس",
    title: "باشگاه بدنسازی آیرون‌پالس | تخصصی آقایان",
    description:
      "فضای تمرین حرفه‌ای، مربیان مجرب، ماشین‌حساب تغذیه و پنل هوشمند پیگیری جلسات باقی‌مانده.",
    images: [`${SITE_CONFIG.siteUrl}/images/hero-athlete.webp`],
  },
  alternates: {
    canonical: "/",
  },
};

const gymJsonLd = {
  "@context": "https://schema.org",
  "@type": "ExerciseGym",
  name: "باشگاه بدنسازی آقایان آیرون‌پالس",
  alternateName: "IronPulse Men's Gym",
  url: SITE_CONFIG.siteUrl,
  telephone: "+98-21-88554433",
  address: {
    "@type": "PostalAddress",
    streetAddress: "سعادت‌آباد، بلوار دریا، پلاک ۴۲",
    addressLocality: "تهران",
    addressCountry: "IR",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Saturday",
        "Sunday",
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
      ],
      opens: "06:00",
      closes: "23:30",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Friday"],
      opens: "10:00",
      closes: "20:00",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fa"
      dir="rtl"
      className={vazirmatn.variable}
      suppressHydrationWarning
    >
      <body className="antialiased selection:bg-[var(--accent-lime)] selection:text-[#0a0c08]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(gymJsonLd) }}
        />
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}