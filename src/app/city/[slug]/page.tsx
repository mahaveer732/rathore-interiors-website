import { notFound } from "next/navigation";
import { Section } from "@/components/Section";

const areaPages: Record<string, string> = {
  whitefield: "Interior design services in Whitefield with turnkey execution and clear timelines.",
  koramangala: "Premium home and office interiors in Koramangala from concept to handover.",
  indiranagar: "Customized modular and full-home interiors for Indiranagar clients."
};

export function generateStaticParams() {
  return Object.keys(areaPages).map((slug) => ({ slug }));
}

export default async function CityPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const description = areaPages[slug];
  if (!description) notFound();

  return (
    <Section title={`Interiors in ${slug[0].toUpperCase()}${slug.slice(1)}`}>
      <p className="max-w-3xl text-stone-700">{description}</p>
    </Section>
  );
}
