import type { Business } from "@/types/business";
import { BusinessCard } from "./BusinessCard";

export function BusinessGrid({ businesses, distances }: { businesses: Business[]; distances?: ReadonlyMap<string, number> }) {
  return <div id="salon-results" className="business-grid">{businesses.map((business, index) => <BusinessCard key={business.id} business={business} distanceKm={distances?.get(business.id)} revealDelay={Math.min(index, 5) * 50}/>)}</div>;
}

