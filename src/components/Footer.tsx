import Link from "next/link";
import { siteConfig } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-stone-200 bg-white">
      <div className="mx-auto grid max-w-6xl gap-6 px-4 py-8 md:grid-cols-3">
        <div>
          <p className="text-lg font-semibold text-brand-primary">{siteConfig.name}</p>
          <p className="mt-2 text-sm text-stone-600">
            Interior design and execution services for homes and businesses in Bangalore.
          </p>
        </div>
        <div className="text-sm text-stone-600">
          <p>
            <a href={`mailto:${siteConfig.email}`} className="hover:text-brand-accent">
              {siteConfig.email}
            </a>
          </p>
          <p>
            <a href={`tel:${siteConfig.phone}`} className="hover:text-brand-accent">
              {siteConfig.phone}
            </a>
          </p>
          <p>{siteConfig.city}</p>
          <p className="mt-2">{siteConfig.address}</p>
        </div>
        <div className="text-sm">
          <Link
            href={`https://wa.me/${siteConfig.whatsapp}`}
            target="_blank"
            rel="noreferrer"
            className="inline-block rounded-md bg-brand-accent px-4 py-2 text-white"
          >
            Chat on WhatsApp
          </Link>
        </div>
      </div>
    </footer>
  );
}
