import { Section } from "@/components/Section";
import Link from "next/link";

const testimonials = [
  { quote: "Professional team and excellent finish quality.", author: "Homeowner, HSR Layout" },
  { quote: "They delivered on schedule and stayed transparent on costs.", author: "Office Owner, Koramangala" }
];

export default function TestimonialsPage() {
  return (
    <Section title="Testimonials" subtitle="What clients say about working with us.">
      <div className="grid gap-4 md:grid-cols-2">
        {testimonials.map((item) => (
          <blockquote key={item.author} className="rounded-xl border border-stone-200 bg-white p-5">
            <p className="text-stone-700">&ldquo;{item.quote}&rdquo;</p>
            <footer className="mt-3 text-sm text-stone-500">{item.author}</footer>
          </blockquote>
        ))}
      </div>
      <Link href="/portfolio" className="mt-5 inline-block rounded-md bg-brand-primary px-4 py-2 text-white">
        View More Project Outcomes
      </Link>
    </Section>
  );
}
