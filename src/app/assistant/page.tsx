import type { Metadata } from "next";
import { AssistantChat } from "@/components/assistant/AssistantChat";
import { AssistantSafetyNotice } from "@/components/assistant/AssistantSafetyNotice";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";

export const metadata: Metadata = {
  title: "Product Assistant",
  description: "Ask product-selection questions answered from configured product rules.",
};

export default function AssistantPage() {
  return (
    <Container className="py-12 sm:py-16">
      <SectionHeader
        eyebrow="AI product assistant"
        title="Ask the product assistant."
        description="Ask product-selection questions in plain language. The assistant answers from the configured product data and recommendation rules."
      />

      <div className="mt-8">
        <AssistantSafetyNotice />
      </div>

      <div className="mt-8">
        <AssistantChat />
      </div>

      <div className="mt-10 grid gap-5 md:grid-cols-2">
        <Card
          title="Prefer guided steps?"
          description="Use the structured wizard when you want a rule-based result from explicit filing, income, deduction, and help-preference choices."
          footer={
            <Button href="/recommend" variant="secondary">
              Use recommendation wizard
            </Button>
          }
        />
        <Card
          title="Want a side-by-side view?"
          description="Open the comparison page to review pricing, product categories, supported features, and limitations across the catalog."
          footer={
            <Button href="/compare" variant="secondary">
              Compare products
            </Button>
          }
        />
      </div>
    </Container>
  );
}
