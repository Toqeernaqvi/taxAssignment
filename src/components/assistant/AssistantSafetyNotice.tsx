import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { assistantDisclaimer } from "@/lib/constants";

export function AssistantSafetyNotice() {
  return (
    <Card className="border-amber-200 bg-amber-50 p-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start">
        <Badge tone="amber" className="w-fit">
          Guidance only
        </Badge>
        <p className="text-sm leading-6 text-amber-950">
          {assistantDisclaimer} The assistant cannot guarantee tax outcomes.
        </p>
      </div>
    </Card>
  );
}
