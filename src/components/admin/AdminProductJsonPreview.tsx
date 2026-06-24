import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import type { Product } from "@/types/product";

type AdminProductJsonPreviewProps = {
  products: Product[];
};

export function AdminProductJsonPreview({ products }: AdminProductJsonPreviewProps) {
  return (
    <Card>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h2 className="font-semibold text-slate-950">JSON preview</h2>
          <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-600">
            This preview reflects the same product configuration consumed by the catalog, comparison page,
            recommendation engine, and assistant.
          </p>
        </div>
        <Badge tone="slate">Raw config</Badge>
      </div>
      <pre className="mt-5 max-h-[32rem] overflow-auto rounded-lg border border-slate-800 bg-slate-950 p-4 text-xs leading-6 text-slate-100">
        {JSON.stringify(products, null, 2)}
      </pre>
    </Card>
  );
}
