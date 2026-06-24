import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

type ProductCatalogEmptyStateProps = {
  onReset: () => void;
};

export function ProductCatalogEmptyState({ onReset }: ProductCatalogEmptyStateProps) {
  return (
    <Card className="border-dashed bg-slate-50 text-center">
      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-white text-xl font-semibold text-slate-500 ring-1 ring-slate-200">
        0
      </div>
      <h2 className="mt-4 text-lg font-semibold text-slate-950">No products match your filters.</h2>
      <p className="mx-auto mt-2 max-w-xl text-sm leading-6 text-slate-600">
        Try clearing the search term or selecting a different category or supported feature.
      </p>
      <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
        <Button type="button" variant="secondary" onClick={onReset}>
          Reset filters
        </Button>
        <Button href="/recommend">Use recommendation wizard</Button>
      </div>
    </Card>
  );
}
