import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import {
  formatCategoryLabel,
  formatPrice,
  getCategoryBadgeTone,
  getSupportedFeatureCount,
  getUnsupportedFeatureCount,
} from "@/lib/productUtils";
import type { Product } from "@/types/product";

type AdminProductConfigTableProps = {
  products: Product[];
};

export function AdminProductConfigTable({ products }: AdminProductConfigTableProps) {
  return (
    <Card className="overflow-hidden p-0">
      <div className="border-b border-slate-100 px-6 py-4">
        <h2 className="font-semibold text-slate-950">Product configuration table</h2>
        <p className="mt-1 text-sm leading-6 text-slate-500">
          Compact read-only overview generated from the shared product records.
        </p>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[1040px] border-collapse text-left text-sm">
          <thead className="bg-slate-50 text-slate-600">
            <tr>
              {[
                "Product",
                "ID",
                "Slug",
                "Category",
                "Price",
                "Supported",
                "Unsupported",
                "Best for",
              ].map((heading) => (
                <th key={heading} className="border-b border-slate-200 px-5 py-4 font-semibold">
                  {heading}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 bg-white">
            {products.map((product) => (
              <tr key={product.id} className="align-top hover:bg-slate-50">
                <td className="px-5 py-4 font-semibold text-slate-950">{product.name}</td>
                <td className="px-5 py-4 font-mono text-xs text-slate-600">{product.id}</td>
                <td className="px-5 py-4 font-mono text-xs text-slate-600">{product.slug}</td>
                <td className="px-5 py-4">
                  <Badge tone={getCategoryBadgeTone(product.category)}>
                    {formatCategoryLabel(product.category)}
                  </Badge>
                </td>
                <td className="px-5 py-4 font-medium text-slate-900">{formatPrice(product)}</td>
                <td className="px-5 py-4 text-slate-700">{getSupportedFeatureCount(product)}</td>
                <td className="px-5 py-4 text-slate-700">{getUnsupportedFeatureCount(product)}</td>
                <td className="px-5 py-4">
                  <p className="max-w-xs leading-6 text-slate-700">{product.bestFor.join(", ")}</p>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
