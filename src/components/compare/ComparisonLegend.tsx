import { Card } from "@/components/ui/Card";

export function ComparisonLegend() {
  return (
    <Card className="bg-slate-50 shadow-none">
      <div className="grid gap-4 text-sm text-slate-700 md:grid-cols-3">
        <div>
          <p className="font-semibold text-slate-950">Included</p>
          <p className="mt-1 leading-6">The product configuration supports that feature.</p>
        </div>
        <div>
          <p className="font-semibold text-slate-950">Not included</p>
          <p className="mt-1 leading-6">The feature is not part of that product configuration.</p>
        </div>
        <div>
          <p className="font-semibold text-slate-950">Product guidance only</p>
          <p className="mt-1 leading-6">
            This comparison does not determine tax eligibility or provide professional advice.
          </p>
        </div>
      </div>
    </Card>
  );
}
