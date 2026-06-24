import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";

const steps = [
  {
    title: "Select your filing type",
    description:
      "Choose whether you are filing a personal return, self-employed return, or incorporated company return.",
  },
  {
    title: "Add income and expenses",
    description:
      "Tell the wizard which income sources, deductions, and business expenses apply to your situation.",
  },
  {
    title: "Choose your help level",
    description: "Decide whether you want to file yourself, get expert help, or have an expert file for you.",
  },
  {
    title: "Review the recommendation",
    description:
      "See the recommended product, price, matched answers, reasons, optional upgrade, and safety disclaimer.",
  },
];

export function HowItWorksSection() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <Container>
        <SectionHeader
          eyebrow="How it works"
          title="A guided flow from filing needs to product match."
          description="The wizard breaks product selection into practical questions, then shows the product and reasoning that matched the answers."
          align="center"
          headingLevel="h2"
        />

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <Card key={step.title} className="relative">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-700 text-sm font-bold text-white">
                {index + 1}
              </span>
              <h3 className="mt-5 text-lg font-semibold text-slate-950">{step.title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">{step.description}</p>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
