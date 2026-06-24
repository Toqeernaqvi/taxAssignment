import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { landingFaqItems } from "@/lib/constants";

export function FaqSection() {
  return (
    <section className="border-t border-slate-200 bg-slate-50 py-16 sm:py-20">
      <Container>
        <SectionHeader
          eyebrow="FAQ"
          title="Common questions about product guidance."
          description="Short answers about recommendations, comparison, the assistant, and the safety boundary around advice."
          align="center"
          headingLevel="h2"
        />

        <div className="mx-auto mt-10 grid max-w-4xl gap-4">
          {landingFaqItems.map((item) => (
            <Card key={item.question} className="p-5">
              <h3 className="text-base font-semibold text-slate-950">{item.question}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">{item.answer}</p>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
