import type { Metadata } from "next";
import { RecommendationWizard } from "@/components/recommendation/RecommendationWizard";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";

export const metadata: Metadata = {
  title: "Recommendation Wizard",
  description: "Answer guided questions to receive rule-based product guidance.",
};

export default function RecommendPage() {
  return (
    <Container className="py-12 sm:py-16">
      <SectionHeader
        eyebrow="Product recommendation"
        title="Find the right TaxWise AI product."
        description="Answer a few guided questions and receive a product recommendation based on the shared rules engine."
      />

      <div className="mt-10">
        <RecommendationWizard />
      </div>
    </Container>
  );
}
