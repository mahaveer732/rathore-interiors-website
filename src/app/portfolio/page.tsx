import { Section } from "@/components/Section";
import Link from "next/link";
import Image from "next/image";
import { imageAssets } from "@/lib/assets";

const projects = [
  { title: "Living Hall & Dining", type: "Residential", area: "Bangalore", image: imageAssets.portfolio[0] },
  { title: "Modular Kitchen", type: "Kitchen", area: "Bangalore", image: imageAssets.portfolio[1] },
  { title: "Bedroom", type: "Residential", area: "Bangalore", image: imageAssets.portfolio[2] },
  { title: "Modular Kitchen Premium", type: "Kitchen", area: "Bangalore", image: imageAssets.portfolio[3] },
  { title: "Commercial Interiors", type: "Commercial", area: "Bangalore", image: imageAssets.portfolio[4] },
  { title: "Wardrobe", type: "Modular Furniture", area: "Bangalore", image: imageAssets.portfolio[5] },
  { title: "Bedroom Concept", type: "Residential", area: "Bangalore", image: imageAssets.portfolio[6] },
  { title: "Cabin Table", type: "Office Interior", area: "Bangalore", image: imageAssets.portfolio[7] },
  { title: "Dining Space", type: "Interior Designing", area: "Bangalore", image: imageAssets.portfolio[8] }
];

export default function PortfolioPage() {
  return (
    <Section title="Portfolio" subtitle="Selected projects across Bangalore.">
      <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
        {projects.map((project) => (
          <article key={project.title} className="rounded-xl border border-stone-200 bg-white p-4 sm:p-5">
            <Image
              src={`/api/assets?name=${encodeURIComponent(project.image)}`}
              alt={project.title}
              width={1200}
              height={700}
              unoptimized
              className="h-48 w-full rounded-xl object-cover sm:h-44 md:h-48"
            />
            <p className="text-sm uppercase tracking-wide text-brand-accent">{project.type}</p>
            <h3 className="mt-2 text-lg font-semibold">{project.title}</h3>
            <p className="mt-1 text-sm text-stone-600">{project.area}</p>
            <Link href="/services" className="mt-3 inline-block text-sm text-brand-accent hover:underline">
              See matching services
            </Link>
          </article>
        ))}
      </div>
      <div className="mt-6">
        <Link href="/contact" className="rounded-md bg-brand-primary px-4 py-2 text-white">
          Discuss Your Similar Project
        </Link>
      </div>
    </Section>
  );
}
