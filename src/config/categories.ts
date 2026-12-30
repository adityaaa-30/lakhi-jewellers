// Add a category here to make it available in listing forms and filters.
export const categories = [
  { id: "salon", label: "Salons" },
  { id: "beauty", label: "Beauty Parlours" },
  { id: "mens", label: "Men’s Salon" },
  { id: "womens", label: "Women’s Salon" },
  { id: "unisex", label: "Unisex Salon" },
] as const;

export type CategoryId = (typeof categories)[number]["id"];

