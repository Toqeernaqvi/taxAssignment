import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

export function ComparisonCtaSection() {
  return (
    <Card className="bg-brand-700 text-white">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-semibold tracking-tight">Need help choosing between products?</h2>
          <p className="mt-3 leading-7 text-brand-50">
            Use the guided questionnaire to get a recommendation with matched answers, reasons,
            warnings, and a product-guidance disclaimer.
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row lg:shrink-0">
          <Button href="/recommend" variant="secondary">
            Start Recommendation
          </Button>
          <Button href="/products" variant="secondary">
            Browse Products
          </Button>
          <Button href="/assistant" className="bg-white/10 text-white hover:bg-white/20">
            Ask Assistant
          </Button>
        </div>
      </div>
    </Card>
  );
}
