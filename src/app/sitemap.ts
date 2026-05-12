import type { MetadataRoute } from "next";

const routes = [
  "",
  "/about",
  "/services",
  "/portfolio",
  "/process",
  "/testimonials",
  "/faqs",
  "/contact",
  "/city/whitefield",
  "/city/koramangala",
  "/city/indiranagar"
];

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://www.rathoreinteriors.com";
  const now = new Date();

  return routes.map((route) => ({
    url: `${base}${route}`,
    lastModified: now
  }));
}
