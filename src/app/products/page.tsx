import type { Metadata } from "next";
import { ProductCatalog } from "@/components/products/ProductCatalog";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { appDisclaimer } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Products",
  description: "Browse configured tax software products and supported features.",
};

export default function ProductsPage() {
  return (
    <Container className="py-12 sm:py-16">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <SectionHeader
          eyebrow="Product catalog"
          title="Explore tax software products."
          description="Review all available product configurations, compare supported features, and choose a product based on your filing situation."
          align="left"
          className="max-w-3xl"
        />
        <div className="flex flex-col gap-3 sm:flex-row lg:shrink-0">
          <Button href="/recommend" size="lg">
            Find My Product
          </Button>
          <Button href="/compare" variant="secondary" size="lg">
            Compare Products
          </Button>
        </div>
      </div>

      <ProductCatalog />

      <Card className="mt-10 border-2 border-brand-900 bg-brand-50 shadow-crisp">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-lg font-semibold text-slate-950">Need help choosing?</p>
            <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-600">
              Start with the recommendation wizard for rule-based guidance, compare products side by side,
              or ask the assistant questions grounded in the same product configuration.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:shrink-0">
            <Button href="/recommend">Find My Product</Button>
            <Button href="/assistant" variant="secondary">
              Ask assistant
            </Button>
          </div>
        </div>
      </Card>

      <p className="mt-6 text-sm leading-6 text-slate-500">{appDisclaimer}</p>
    </Container>
  );
}
