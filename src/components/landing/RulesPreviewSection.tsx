import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { recommendationPriorityLabels } from "@/lib/constants";

export function RulesPreviewSection() {
  return (
    <section className="border-y-2 border-brand-900 bg-paper-50 py-16 sm:py-20">
      <Container className="grid gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:items-center">
        <div>
          <SectionHeader
            eyebrow="Recommendation rules"
            title="Recommendations are based on clear priority rules."
            description="The recommendation engine applies higher-priority rules first. For example, incorporated company answers override personal tax products, and expert-help preferences override lower self-file plans."
            headingLevel="h2"
          />
          <div className="mt-8">
            <Button href="/recommend">Try the recommendation wizard</Button>
          </div>
        </div>

        <Card className="border-2 border-brand-900 bg-white shadow-crisp">
          <h3 className="text-lg font-semibold text-slate-950">Priority order preview</h3>
          <ol className="mt-5 space-y-3">
            {recommendationPriorityLabels.map((label, index) => (
              <li key={label} className="flex items-center gap-4 rounded-md border border-brand-100 bg-brand-50 p-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-brand-900 bg-white text-sm font-semibold text-brand-900">
                  {index + 1}
                </span>
                <span className="font-medium text-slate-800">{label}</span>
              </li>
            ))}
          </ol>
        </Card>
      </Container>
    </section>
  );
}
