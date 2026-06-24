import { Card } from "@/components/ui/Card";
import { allProductFeatureKeys, productFeatureLabels } from "@/lib/productFeatures";
import { productSupportsFeature } from "@/lib/productUtils";
import type { Product } from "@/types/product";

type AdminFeatureMatrixProps = {
  products: Product[];
};

export function AdminFeatureMatrix({ products }: AdminFeatureMatrixProps) {
  return (
    <Card className="overflow-hidden p-0">
      <div className="border-b border-slate-100 px-6 py-4">
        <h2 className="font-semibold text-slate-950">Feature support matrix</h2>
        <p className="mt-1 text-sm leading-6 text-slate-500">
          Technical view of every configured feature key across every product.
        </p>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[1160px] border-collapse text-left text-sm">
          <thead className="bg-slate-50 text-slate-600">
            <tr>
              <th className="sticky left-0 z-10 w-64 border-b border-r border-slate-200 bg-slate-50 px-5 py-4 font-semibold">
                Feature
              </th>
              {products.map((product) => (
                <th key={product.id} className="border-b border-slate-200 px-4 py-4 font-semibold">
                  {product.name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 bg-white">
            {allProductFeatureKeys.map((featureKey) => (
              <tr key={featureKey} className="hover:bg-slate-50">
                <th className="sticky left-0 z-10 border-r border-slate-100 bg-white px-5 py-4 font-semibold text-slate-950">
                  {productFeatureLabels[featureKey]}
                </th>
                {products.map((product) => {
                  const supported = productSupportsFeature(product, featureKey);

                  return (
                    <td key={`${product.id}-${featureKey}`} className="px-4 py-4">
                      <span
                        aria-label={
                          supported
                            ? `${product.name} supports ${productFeatureLabels[featureKey]}`
                            : `${product.name} does not support ${productFeatureLabels[featureKey]}`
                        }
                        className={
                          supported
                            ? "inline-flex items-center gap-2 font-medium text-emerald-700"
                            : "inline-flex items-center gap-2 text-slate-500"
                        }
                      >
                        <span
                          aria-hidden="true"
                          className={
                            supported
                              ? "flex h-5 w-5 items-center justify-center rounded-full bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200"
                              : "flex h-5 w-5 items-center justify-center rounded-full bg-slate-100 text-slate-500 ring-1 ring-slate-200"
                          }
                        >
                          {supported ? "+" : "-"}
                        </span>
                        {supported ? "Supported" : "Not supported"}
                      </span>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
