import { Section } from "@/components/Section";
import Link from "next/link";
import { faqs } from "@/lib/site";

export default function FaqPage() {
  return (
    <Section title="FAQs">
      <div className="space-y-3">
        {faqs.map((item) => (
          <details key={item.q} className="rounded-xl border border-stone-200 bg-white p-4">
            <summary className="cursor-pointer font-medium">{item.q}</summary>
            <p className="mt-2 text-stone-600">{item.a}</p>
          </details>
        ))}
      </div>
      <Link href="/contact" className="mt-5 inline-block rounded-md bg-brand-primary px-4 py-2 text-white">
        Submit Your Project Query
      </Link>
    </Section>
  );
}
