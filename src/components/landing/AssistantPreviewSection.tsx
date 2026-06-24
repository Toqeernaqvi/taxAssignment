import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { assistantExampleQuestions } from "@/lib/constants";

export function AssistantPreviewSection() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <Container className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
        <div>
          <SectionHeader
            eyebrow="AI assistant"
            title="Ask product-selection questions in plain language."
            description="The assistant helps interpret product rules and explain differences between products using the same structured configuration as the recommendation engine."
            headingLevel="h2"
          />
          <p className="mt-5 max-w-2xl text-sm leading-6 text-slate-500">
            The assistant is limited to product guidance and should not provide tax, legal, financial, or accounting
            advice.
          </p>
          <div className="mt-8">
            <Button href="/assistant">Open Assistant</Button>
          </div>
        </div>

        <Card className="overflow-hidden p-0">
          <div className="border-b border-slate-100 px-5 py-4">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="font-semibold text-slate-950">Product guidance chat</p>
                <p className="mt-1 text-sm text-slate-500">Example questions and grounded response preview</p>
              </div>
              <Badge tone="green">Preview</Badge>
            </div>
          </div>

          <div className="space-y-4 bg-slate-50 p-5">
            {assistantExampleQuestions.map((question) => (
              <div key={question} className="ml-auto max-w-[88%] rounded-lg bg-brand-700 px-4 py-3 text-sm leading-6 text-white">
                {question}
              </div>
            ))}
            <div className="max-w-[88%] rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm leading-6 text-slate-700 shadow-sm">
              Based on the provided product rules, Self-Employed appears suitable when freelance income or home-office
              expenses apply.
            </div>
          </div>
        </Card>
      </Container>
    </section>
  );
}
