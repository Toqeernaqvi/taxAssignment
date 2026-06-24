import { Button } from "@/components/ui/Button";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function ComparisonHeader() {
  return (
    <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
      <SectionHeader
        eyebrow="Product comparison"
        title="Compare product features side by side."
        description="Review pricing, filing support, expert-help options, and corporate features across all available product configurations."
      />
      <div className="flex flex-col gap-3 sm:flex-row lg:shrink-0">
        <Button href="/recommend" size="lg">
          Find My Product
        </Button>
        <Button href="/products" size="lg" variant="secondary">
          Browse Products
        </Button>
      </div>
    </div>
  );
}
