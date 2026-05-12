import { Section } from "@/components/Section";
import Link from "next/link";
import Image from "next/image";
import { imageAssets } from "@/lib/assets";
import { services } from "@/lib/site";

export default function ServicesPage() {
  return (
    <Section title="Services" subtitle="Design-led execution for home and business spaces.">
      <div className="grid gap-4 md:grid-cols-2">
        {services.map((service) => (
          <article key={service} className="rounded-xl border border-stone-200 bg-white p-4 sm:p-5">
            <Image
              src={`/api/assets?name=${encodeURIComponent(imageAssets.services[service as keyof typeof imageAssets.services])}`}
              alt={service}
              width={1200}
              height={700}
              unoptimized
              className="h-48 w-full rounded-xl object-cover sm:h-52"
            />
            <h3 className="text-xl font-semibold text-brand-primary">{service}</h3>
            <p className="mt-2 text-stone-600">
              Consultation, design iterations, material planning, project management, and turnkey handover.
            </p>
            <Link href="/portfolio" className="mt-4 inline-block text-sm text-brand-accent hover:underline">
              View related projects
            </Link>
          </article>
        ))}
      </div>
      <div className="mt-6">
        <Link href="/contact" className="rounded-md bg-brand-primary px-4 py-2 text-white">
          Request Service Consultation
        </Link>
      </div>
    </Section>
  );
}
