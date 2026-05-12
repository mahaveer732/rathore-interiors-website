import type { ProjectEntry, ServiceEntry, TestimonialEntry } from "@/content/config/schema";
import { services } from "@/lib/site";

// Placeholder adapter for future Sanity/Contentful integration.
export async function getServices(): Promise<ServiceEntry[]> {
  return services.map((title) => ({
    title,
    slug: title.toLowerCase().replace(/\s+/g, "-"),
    summary: "Customized design and execution tailored to client requirements."
  }));
}

export async function getProjects(): Promise<ProjectEntry[]> {
  return [
    {
      title: "Modern 3BHK",
      category: "residential",
      location: "Whitefield",
      budgetRange: "15L-25L"
    }
  ];
}

export async function getTestimonials(): Promise<TestimonialEntry[]> {
  return [
    {
      client: "Homeowner, Whitefield",
      quote: "Clear communication and beautiful execution.",
      segment: "homeowner"
    }
  ];
}
