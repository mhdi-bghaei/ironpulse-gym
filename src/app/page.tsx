import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { HeroSection } from "@/components/home/HeroSection";
import { WhyUsSection } from "@/components/home/WhyUsSection";
import { ProgramsSection } from "@/components/home/ProgramsSection";
import { TrainersSection } from "@/components/home/TrainersSection";
import { PricingSection } from "@/components/home/PricingSection";
import { ResultsSection } from "@/components/home/ResultsSection";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <WhyUsSection />
        <ProgramsSection />
        <TrainersSection />
        <PricingSection />
        <ResultsSection />
      </main>
      <Footer />
    </div>
  );
}