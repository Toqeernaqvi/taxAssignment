import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import {
  formatCategoryLabel,
  formatPrice,
  getCategoryBadgeTone,
  getSupportedFeatureCount,
  getSupportedFeatureLabels,
  getUnsupportedFeatureCount,
  getUnsupportedFeatureLabels,
} from "@/lib/productUtils";
import type { Product } from "@/types/product";

type AdminProductConfigCardProps = {
  product: Product;
};

export function AdminProductConfigCard({ product }: AdminProductConfigCardProps) {
  const supportedFeatureLabels = getSupportedFeatureLabels(product);
  const unsupportedFeatureLabels = getUnsupportedFeatureLabels(product);

  return (
    <Card className="flex flex-col">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <Badge tone={getCategoryBadgeTone(product.category)}>{formatCategoryLabel(product.category)}</Badge>
            <Badge tone="slate">{product.currency}</Badge>
          </div>
          <h3 className="mt-4 text-xl font-semibold text-slate-950">{product.name}</h3>
          <p className="mt-2 text-sm leading-6 text-slate-600">{product.shortDescription}</p>
        </div>
        <p className="text-lg font-semibold text-slate-950 sm:text-right">{formatPrice(product)}</p>
      </div>

      <dl className="mt-5 grid gap-3 rounded-lg bg-slate-50 p-4 text-sm sm:grid-cols-2">
        <div>
          <dt className="font-medium text-slate-500">Product ID</dt>
          <dd className="mt-1 font-mono text-xs text-slate-800">{product.id}</dd>
        </div>
        <div>
          <dt className="font-medium text-slate-500">Slug</dt>
          <dd className="mt-1 font-mono text-xs text-slate-800">{product.slug}</dd>
        </div>
        <div>
          <dt className="font-medium text-slate-500">Supported features</dt>
          <dd className="mt-1 text-slate-800">{getSupportedFeatureCount(product)}</dd>
        </div>
        <div>
          <dt className="font-medium text-slate-500">Unsupported features</dt>
          <dd className="mt-1 text-slate-800">{getUnsupportedFeatureCount(product)}</dd>
        </div>
      </dl>

      <ConfigList title="Best for" items={product.bestFor} />
      <ConfigList title="Highlights" items={product.highlights} />
      <ConfigList title="Limitations" items={product.limitations} />

      <div className="mt-5 border-t border-slate-100 pt-5">
        <p className="text-sm font-semibold text-slate-950">Supported feature labels</p>
        <FeatureChips labels={supportedFeatureLabels} tone="green" marker="+" />
      </div>
      <div className="mt-5 border-t border-slate-100 pt-5">
        <p className="text-sm font-semibold text-slate-950">Unsupported feature labels</p>
        <FeatureChips labels={unsupportedFeatureLabels} tone="slate" marker="-" />
      </div>
    </Card>
  );
}

function ConfigList({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="mt-5">
      <p className="text-sm font-semibold text-slate-950">{title}</p>
      {items.length > 0 ? (
        <ul className="mt-2 space-y-1.5 text-sm leading-6 text-slate-600">
          {items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      ) : (
        <p className="mt-2 text-sm text-slate-500">No items configured.</p>
      )}
    </div>
  );
}

function FeatureChips({
  labels,
  tone,
  marker,
}: {
  labels: string[];
  tone: "green" | "slate";
  marker: string;
}) {
  return (
    <div className="mt-3 flex flex-wrap gap-2">
      {labels.map((label) => (
        <Badge key={label} tone={tone} className="gap-1.5">
          <span aria-hidden="true">{marker}</span>
          {label}
        </Badge>
      ))}
    </div>
  );
}
