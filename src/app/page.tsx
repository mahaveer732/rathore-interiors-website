import Link from "next/link";
import Image from "next/image";
import { Section } from "@/components/Section";
import { imageAssets } from "@/lib/assets";
import { services } from "@/lib/site";

const stats = [
  { label: "Years Experience", value: "20+" },
  { label: "Projects Delivered", value: "500+" },
  { label: "On-Time Focus", value: "95%" }
];

export default function HomePage() {
  return (
    <>
      <section className="mx-auto grid max-w-6xl gap-6 px-4 py-10 md:gap-8 md:py-16 md:grid-cols-2">
        <div>
          <p className="text-sm uppercase tracking-widest text-brand-accent">Rathore Interiors</p>
          <h1 className="mt-3 text-3xl font-semibold text-brand-primary sm:text-4xl md:text-5xl">
            Giving life to spaces in Bangalore.
          </h1>
          <p className="mt-4 text-stone-700">
            End-to-end residential and commercial interiors designed for comfort, elegance, and daily function.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/contact" className="rounded-md bg-brand-primary px-5 py-3 text-white">
              Book Consultation
            </Link>
            <Link href="/portfolio" className="rounded-md border border-brand-primary px-5 py-3">
              View Portfolio
            </Link>
          </div>
        </div>
        <div className="space-y-3">
          <Image
            src={`/api/assets?name=${encodeURIComponent(imageAssets.hero)}`}
            alt="Rathore Interiors featured project"
            width={1200}
            height={700}
            unoptimized
            className="h-48 w-full rounded-xl object-cover sm:h-56 md:h-64"
          />
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {stats.map((s) => (
              <div key={s.label} className="rounded-xl bg-white p-4 text-center shadow-sm">
                <p className="text-2xl font-semibold text-brand-primary">{s.value}</p>
                <p className="text-sm text-stone-600">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Section title="Our Services">
        <div className="grid gap-4 md:grid-cols-3">
          {services.map((service) => (
            <Link
              key={service}
              href="/services"
              className="group rounded-xl border border-stone-200 bg-white p-5 transition hover:-translate-y-0.5 hover:border-brand-accent"
            >
              <h3 className="text-lg font-medium">{service}</h3>
              <p className="mt-2 text-sm text-stone-600">Tailored designs with transparent execution.</p>
              <p className="mt-3 text-sm text-brand-accent group-hover:underline">Explore this service</p>
            </Link>
          ))}
        </div>
        <div className="mt-6">
          <Link href="/portfolio" className="rounded-md bg-brand-primary px-5 py-3 text-white">
            Explore Completed Projects
          </Link>
        </div>
      </Section>
    </>
  );
}
