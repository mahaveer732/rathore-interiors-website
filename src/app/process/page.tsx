import { Section } from "@/components/Section";
import Link from "next/link";

const steps = ["Consultation", "Design", "Estimate", "Execution", "Handover"];

export default function ProcessPage() {
  return (
    <Section title="Our Process" subtitle="A transparent, milestone-driven delivery model.">
      <ol className="grid gap-3 md:grid-cols-5">
        {steps.map((step, index) => (
          <li key={step} className="rounded-xl border border-stone-200 bg-white p-4 text-center">
            <p className="text-sm text-brand-accent">Step {index + 1}</p>
            <p className="mt-1 font-medium">{step}</p>
          </li>
        ))}
      </ol>
      <Link href="/services" className="mt-5 inline-block rounded-md bg-brand-primary px-4 py-2 text-white">
        Choose Your Service First
      </Link>
    </Section>
  );
}
