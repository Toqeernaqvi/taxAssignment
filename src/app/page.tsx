import type { Metadata } from "next";
import { AssistantPreviewSection } from "@/components/landing/AssistantPreviewSection";
import { FaqSection } from "@/components/landing/FaqSection";
import { FinalCtaSection } from "@/components/landing/FinalCtaSection";
import { HeroSection } from "@/components/landing/HeroSection";
import { HowItWorksSection } from "@/components/landing/HowItWorksSection";
import { ProductPreviewSection } from "@/components/landing/ProductPreviewSection";
import { RulesPreviewSection } from "@/components/landing/RulesPreviewSection";
import { ValuePropsSection } from "@/components/landing/ValuePropsSection";

export const metadata: Metadata = {
  title: "Home",
  description:
    "Explore TaxWise AI, a fictional product recommendation platform for tax software selection.",
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ValuePropsSection />
      <ProductPreviewSection />
      <HowItWorksSection />
      <RulesPreviewSection />
      <AssistantPreviewSection />
      <FaqSection />
      <FinalCtaSection />
    </>
  );
}
