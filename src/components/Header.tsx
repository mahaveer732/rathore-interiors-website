"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { imageAssets } from "@/lib/assets";
import { siteConfig } from "@/lib/site";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/process", label: "Process" },
  { href: "/testimonials", label: "Testimonials" },
  { href: "/faqs", label: "FAQs" },
  { href: "/contact", label: "Contact" }
];

export function Header() {
  const [isOpen, setIsOpen] = useState(false);

  function closeMenu() {
    setIsOpen(false);
  }

  return (
    <header className="sticky top-0 z-20 border-b border-stone-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 md:py-4">
        <Link href="/" className="min-w-0 text-lg font-semibold text-brand-primary">
          <span className="flex items-center gap-2">
            <Image
              src={`/api/assets?name=${encodeURIComponent(imageAssets.logo)}`}
              alt={`${siteConfig.name} logo`}
              width={42}
              height={42}
              unoptimized
              className="h-10 w-10 object-contain"
            />
            <span className="truncate text-base sm:text-lg">{siteConfig.name}</span>
          </span>
        </Link>
        <nav className="hidden gap-5 text-sm md:flex">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="hover:text-brand-accent">
              {item.label}
            </Link>
          ))}
        </nav>
        <button
          type="button"
          className="rounded border border-stone-300 px-3 py-1 text-sm md:hidden"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          aria-label="Toggle menu"
        >
          Menu
        </button>
      </div>
      {isOpen ? (
        <nav className="border-t border-stone-200 bg-white px-4 py-3 md:hidden">
          <div className="mx-auto grid max-w-6xl gap-2 text-sm">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded px-2 py-2 hover:bg-stone-100"
                onClick={closeMenu}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </nav>
      ) : null}
    </header>
  );
}
