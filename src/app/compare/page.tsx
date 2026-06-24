import type { Metadata } from "next";
import { ComparisonCtaSection } from "@/components/compare/ComparisonCtaSection";
import { ComparisonHeader } from "@/components/compare/ComparisonHeader";
import { ComparisonLegend } from "@/components/compare/ComparisonLegend";
import { ComparisonTable } from "@/components/compare/ComparisonTable";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { comparisonDisclaimer } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Compare Products",
  description: "Compare fictional tax software products by category, price, and supported features.",
};

export default function ComparePage() {
  return (
    <Container className="py-12 sm:py-16">
      <ComparisonHeader />
      <ComparisonTable />

      <div className="mt-8">
        <ComparisonLegend />
      </div>

      <Card className="mt-8">
        <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-lg font-semibold text-slate-950">Recommendation priority matters.</h2>
            <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-600">
              The wizard applies higher-priority rules first. Incorporated company answers override
              personal products, expert-service preferences override lower self-file plans, and
              self-employment signals override investment or deduction-only products.
            </p>
          </div>
          <Button href="/recommend" variant="secondary" className="md:shrink-0">
            Use the wizard
          </Button>
        </div>
      </Card>

      <div className="mt-8">
        <ComparisonCtaSection />
      </div>

      <p className="mt-6 rounded-lg border border-slate-200 bg-slate-50 p-4 text-sm leading-6 text-slate-600">
        {comparisonDisclaimer}
      </p>
    </Container>
  );
}
