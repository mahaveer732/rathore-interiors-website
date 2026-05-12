import Link from "next/link";
import { siteConfig } from "@/lib/site";

export function FloatingActions() {
  return (
    <div className="fixed bottom-4 right-4 z-30 grid gap-2">
      <Link
        href={`https://wa.me/${siteConfig.whatsapp}?text=Hi%20Rathore%20Interiors%2C%20I%20need%20details.`}
        target="_blank"
        rel="noreferrer"
        className="rounded-full bg-brand-accent px-4 py-2 text-sm font-medium text-white shadow"
      >
        WhatsApp
      </Link>
      <a
        href={`tel:${siteConfig.phone}`}
        className="rounded-full bg-brand-primary px-4 py-2 text-center text-sm font-medium text-white shadow"
      >
        Call Now
      </a>
    </div>
  );
}
