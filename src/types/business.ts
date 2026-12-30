import type { CategoryId } from "@/config/categories";

// One object represents one public directory listing.
export type Business = {
  id: string;
  name: string;
  category: CategoryId;
  address: string;
  phone?: string;
  googleMapsUrl?: string;
  coordinates?: { lat: number; lng: number };
  openingHours?: string;
  image?: string; // Use a path inside public/, for example /images/salon.jpg.
  description?: string;
  // Every listing in this directory is a Lakhi Jewellers partner.
  eligibleServices?: string[];
  partnerDescription?: string;
};

