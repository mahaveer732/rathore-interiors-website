import Link from "next/link";
import { LeadForm } from "@/components/LeadForm";
import { Section } from "@/components/Section";
import { siteConfig } from "@/lib/site";

export default function ContactPage() {
  return (
    <Section title="Book a Consultation" subtitle="Tell us your project goals and budget range.">
      <div className="grid gap-6 md:grid-cols-2">
        <LeadForm />
        <div className="rounded-xl border border-stone-200 bg-white p-6">
          <p className="text-sm uppercase tracking-widest text-brand-accent">Instant Response</p>
          <h3 className="mt-2 text-xl font-semibold text-brand-primary">WhatsApp Us</h3>
          <p className="mt-2 text-stone-600">
            For faster discussion, share your floor plan and inspiration images directly on WhatsApp.
          </p>
          <Link
            href={`https://wa.me/${siteConfig.whatsapp}?text=Hi%20Rathore%20Interiors%2C%20I%20want%20a%20consultation.`}
            target="_blank"
            rel="noreferrer"
            className="mt-4 inline-block rounded-md bg-brand-accent px-4 py-2 text-white"
          >
            Open WhatsApp
          </Link>
        </div>
      </div>
    </Section>
  );
}
