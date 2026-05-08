import type { Metadata } from "next";
import { GradientBackground } from "@/components/landing/ascii-background";
import { Header } from "@/components/landing/header";
import { Hero } from "@/components/landing/hero";
import { HowItWorks } from "@/components/landing/how-it-works";
import { Features } from "@/components/landing/features";
import { Comparison } from "@/components/landing/comparison";
import { Pricing } from "@/components/landing/pricing";
import { Faq } from "@/components/landing/faq";
import { FinalCta } from "@/components/landing/final-cta";
import { Footer } from "@/components/landing/footer";
import { StructuredData } from "@/components/landing/structured-data";

export const metadata: Metadata = {
  title: "Calofy AI — Instant Calorie & Macro Tracking from a Photo, Voice, or Text",
};

export default function Home() {
  return (
    <>
      <StructuredData />
      <GradientBackground />
      <Header />
      <main className="relative z-10">
        <Hero />
        <HowItWorks />
        <Features />
        <Comparison />
        <Pricing />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
