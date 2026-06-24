import { Badge } from "@/components/ui/Badge";
import type { ComparisonSection } from "@/lib/comparisonConfig";

type ComparisonFeatureGroupProps = {
  section: ComparisonSection;
  columnCount: number;
};

export function ComparisonFeatureGroup({ section, columnCount }: ComparisonFeatureGroupProps) {
  return (
    <tr id={section.id} className="scroll-mt-24 bg-slate-100">
      <th
        scope="colgroup"
        colSpan={columnCount}
        className="sticky left-0 z-10 border-y border-slate-200 bg-slate-100 px-5 py-4 text-left"
      >
        <div className="flex flex-col gap-1">
          <Badge tone="slate" className="w-fit bg-white">
            {section.title}
          </Badge>
          {section.description ? (
            <span className="text-xs font-normal leading-5 text-slate-600">{section.description}</span>
          ) : null}
        </div>
      </th>
    </tr>
  );
}
