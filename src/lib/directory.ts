import { categories } from "../config/categories";
import type { Business } from "../types/business";

export type SortOrder = "asc" | "desc";
export type Coordinates = { lat: number; lng: number };

// Normalize whitespace and accents so location and name searches are forgiving.
function normalize(value: string) {
  return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim().replace(/\s+/g, " ");
}

// Validate at the data boundary before sending listings to the interface.
export function validateBusinesses(items: readonly Business[]): Business[] {
  const ids = new Set<string>();
  const categoryIds = new Set<string>(categories.map((category) => category.id));
  for (const item of items) {
    if (!item.id?.trim() || ids.has(item.id)) throw new Error("Business IDs must be unique and non-empty: " + item.id);
    if (!item.name?.trim() || !item.address?.trim()) throw new Error("Business needs a name and address: " + item.id);
    if (!categoryIds.has(item.category)) throw new Error("Unknown category for " + item.id);
    if (item.phone && !/^\+?[\d\s().-]{7,25}$/.test(item.phone)) throw new Error("Invalid phone for " + item.id);
    if (item.googleMapsUrl) {
      const url = new URL(item.googleMapsUrl);
      if (url.protocol !== "https:" || !["google.com", "www.google.com", "maps.google.com", "maps.app.goo.gl"].includes(url.hostname)) {
        throw new Error("Use a Google Maps HTTPS URL for " + item.id);
      }
    }
    if (item.coordinates && (!Number.isFinite(item.coordinates.lat) || !Number.isFinite(item.coordinates.lng) ||
      Math.abs(item.coordinates.lat) > 90 || Math.abs(item.coordinates.lng) > 180)) {
      throw new Error("Invalid coordinates for " + item.id);
    }
    if (item.image && !item.image.startsWith("/images/")) throw new Error("Use a local /images/ path for " + item.id);
    if (item.eligibleServices && (!Array.isArray(item.eligibleServices) || item.eligibleServices.some((service) => typeof service !== "string" || !service.trim()))) {
      throw new Error("Invalid eligible services for " + item.id);
    }
    ids.add(item.id);
  }
  return [...items];
}

// Search and category selection are applied together, then sorted without mutating the source.
export function selectBusinesses(items: readonly Business[], query: string, category: string, sort: SortOrder): Business[] {
  const terms = normalize(query).split(" ").filter(Boolean);
  return items.filter((item) => {
    if (category !== "all" && item.category !== category) return false;
    const haystack = normalize(item.name + " " + item.address);
    return terms.every((term) => haystack.includes(term));
  }).sort((a, b) => (sort === "asc" ? 1 : -1) * a.name.localeCompare(b.name, undefined, { sensitivity: "base", numeric: true }));
}

export function directionsUrl(item: Business): string | undefined {
  if (item.googleMapsUrl) return item.googleMapsUrl;
  if (item.coordinates) return "https://www.google.com/maps/dir/?api=1&destination=" +
    encodeURIComponent(item.coordinates.lat + "," + item.coordinates.lng);
  if (item.address) return "https://www.google.com/maps/dir/?api=1&destination=" +
    encodeURIComponent(item.address);
}

export function distanceInKm(from: Coordinates, to: Coordinates): number {
  const radians = (degrees: number) => degrees * Math.PI / 180;
  const latitudeDelta = radians(to.lat - from.lat);
  const longitudeDelta = radians(to.lng - from.lng);
  const a = Math.sin(latitudeDelta / 2) ** 2 +
    Math.cos(radians(from.lat)) * Math.cos(radians(to.lat)) * Math.sin(longitudeDelta / 2) ** 2;
  return 6371 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export function sortBusinessesByDistance(items: readonly Business[], distances: ReadonlyMap<string, number>): Business[] {
  return [...items].sort((a, b) => {
    const distanceA = distances.get(a.id);
    const distanceB = distances.get(b.id);
    if (distanceA === undefined && distanceB === undefined) return a.name.localeCompare(b.name);
    if (distanceA === undefined) return 1;
    if (distanceB === undefined) return -1;
    return distanceA - distanceB;
  });
}

