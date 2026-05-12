import { Section } from "@/components/Section";
import Link from "next/link";
import Image from "next/image";
import { imageAssets } from "@/lib/assets";

export default function AboutPage() {
  return (
    <Section
      title="About Rathore Interiors"
      subtitle="Founded in 2005, delivering distinctive interior solutions across Bangalore."
    >
      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <p className="max-w-3xl text-stone-700">
            We combine extraordinary talent and execution discipline to build timeless residential, commercial, and modular interiors. Every project balances aesthetics, utility, and lifecycle durability.
          </p>
          <Link href="/process" className="mt-4 inline-block rounded-md bg-brand-primary px-4 py-2 text-white">
            See How We Work
          </Link>
        </div>
        <Image
          src={`/api/assets?name=${encodeURIComponent(imageAssets.about)}`}
          alt="Rathore Interiors logo"
          width={1200}
          height={700}
          unoptimized
          className="h-52 w-full rounded-xl bg-white p-3 object-contain sm:h-56 md:h-64"
        />
      </div>
    </Section>
  );
}
