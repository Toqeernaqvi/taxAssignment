import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { ProductFeatureList } from "@/components/products/ProductFeatureList";
import { formatCategoryLabel, formatPrice } from "@/lib/productUtils";
import type { Product } from "@/types/product";

type ProductCardProps = {
  product: Product;
};

const categoryToneByProductCategory = {
  personal: "blue",
  expert: "green",
  corporate: "amber",
} as const;

const categoryAccentByProductCategory = {
  personal: "border-t-brand-600",
  expert: "border-t-emerald-600",
  corporate: "border-t-amber-500",
} as const;

export function ProductCard({ product }: ProductCardProps) {
  const visibleLimitations = product.limitations.slice(0, 4);

  return (
    <Card
      hover
      className={`flex h-full flex-col border-t-4 ${categoryAccentByProductCategory[product.category]}`}
    >
      <div className="flex flex-1 flex-col">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="text-xl font-semibold text-slate-950">{product.name}</h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">{product.shortDescription}</p>
          </div>
          <Badge tone={categoryToneByProductCategory[product.category]}>
            {formatCategoryLabel(product.category)}
          </Badge>
        </div>

        <div className="mt-5 rounded-md bg-slate-50 p-4">
          <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            Starting at
          </span>
          <p className="mt-1 text-2xl font-semibold text-slate-950">{formatPrice(product)}</p>
        </div>

        <div className="mt-5">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Best for</p>
          <p className="mt-2 text-sm leading-6 text-slate-700">{product.bestFor.join(", ")}</p>
        </div>

        <div className="mt-5">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            Key supported features
          </p>
          <div className="mt-3">
            <ProductFeatureList product={product} limit={6} />
          </div>
        </div>

        <div className="mt-5">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Limitations</p>
          {visibleLimitations.length > 0 ? (
            <ul className="mt-3 space-y-2 text-sm leading-6 text-slate-700">
              {visibleLimitations.map((limitation) => (
                <li key={limitation} className="flex gap-2">
                  <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-300" />
                  <span>{limitation}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-3 text-sm leading-6 text-slate-700">
              No major limitations listed in the product configuration.
            </p>
          )}
        </div>
      </div>

      <div className="mt-6 grid gap-3 border-t border-slate-100 pt-4 sm:grid-cols-3">
        <Button href="/recommend" className="sm:col-span-3">
          Find out if this fits
        </Button>
        <Button href="/compare" variant="secondary">
          Compare
        </Button>
        <Button href="/assistant" variant="ghost" className="sm:col-span-2">
          Ask assistant
        </Button>
      </div>
    </Card>
  );
}
