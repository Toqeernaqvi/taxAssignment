import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";

const valueProps = [
  {
    title: "Guided questionnaire",
    description:
      "Collects filing type, income sources, deductions, and help preference through a focused step-by-step flow.",
  },
  {
    title: "Rule-based recommendation",
    description:
      "Uses transparent product rules and priority order so users can understand why a product was selected.",
  },
  {
    title: "Product comparison",
    description: "Shows supported features across plans so users can compare products before choosing.",
  },
  {
    title: "Safe assistant guidance",
    description:
      "Answers product-selection questions while avoiding tax, legal, financial, or accounting advice.",
  },
];

export function ValuePropsSection() {
  return (
    <section className="bg-paper-50 py-16 sm:py-20">
      <Container>
        <SectionHeader
          eyebrow="Why TaxWise AI"
          title="Product guidance for users who need a clear next step."
          description="The platform keeps product selection structured, explainable, and grounded in the same configuration across the wizard, catalog, comparison table, and assistant."
          headingLevel="h2"
        />
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {valueProps.map((item) => (
            <Card key={item.title} title={item.title} description={item.description} hover />
          ))}
        </div>
      </Container>
    </section>
  );
}
