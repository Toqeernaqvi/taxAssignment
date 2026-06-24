import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { formatCategoryLabel, formatPrice, getCategoryBadgeTone } from "@/lib/productUtils";
import type { Product } from "@/types/product";

type ProductColumnHeaderProps = {
  product: Product;
};

export function ProductColumnHeader({ product }: ProductColumnHeaderProps) {
  return (
    <div className="min-w-44">
      <div className="flex items-start justify-between gap-2">
        <p className="text-sm font-semibold leading-5 text-slate-950">{product.name}</p>
        <Badge tone={getCategoryBadgeTone(product.category)} className="shrink-0 px-2 py-0.5">
          {formatCategoryLabel(product.category)}
        </Badge>
      </div>
      <p className="mt-2 text-lg font-semibold text-slate-950">{formatPrice(product)}</p>
      <p className="mt-2 line-clamp-2 text-xs font-normal leading-5 text-slate-600">
        {product.shortDescription}
      </p>
      <Button href="/recommend" size="sm" variant="secondary" className="mt-3 w-full">
        Check fit
      </Button>
    </div>
  );
}
