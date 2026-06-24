import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { adminConfigNotice, adminFutureConfigNotice } from "@/lib/constants";

export function AdminConfigNotice() {
  return (
    <Card className="border-brand-100 bg-brand-50">
      <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
        <div>
          <Badge>Configuration source</Badge>
          <p className="mt-4 text-sm leading-6 text-slate-700">{adminConfigNotice}</p>
          <p className="mt-2 text-sm leading-6 text-slate-600">{adminFutureConfigNotice}</p>
        </div>
        <Badge tone="slate" className="md:shrink-0">
          Read-only
        </Badge>
      </div>
    </Card>
  );
}
