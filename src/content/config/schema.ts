export type ServiceEntry = {
  title: string;
  slug: string;
  summary: string;
};

export type ProjectEntry = {
  title: string;
  category: "residential" | "commercial" | "kitchen" | "furniture";
  location: string;
  budgetRange: string;
};

export type TestimonialEntry = {
  client: string;
  quote: string;
  segment: "homeowner" | "office";
};
