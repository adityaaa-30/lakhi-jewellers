import { test, expect } from "@playwright/test";
import { directionsUrl, distanceInKm, selectBusinesses, sortBusinessesByDistance, validateBusinesses } from "../src/lib/directory";
import type { Business } from "../src/types/business";

// Synthetic records exist only in tests and never appear in the public directory.
const records: Business[] = Array.from({ length: 120 }, (_, index) => ({
  id: "fixture-" + index,
  name: "Test fixture " + String(index).padStart(3, "0"),
  category: index % 2 ? "beauty" : "salon",
  address: index % 2 ? "North test area" : "South test area",
}));

test("validates and filters a directory of 120 entries", () => {
  expect(validateBusinesses(records)).toHaveLength(120);
  expect(selectBusinesses(records, "NORTH", "beauty", "asc")).toHaveLength(60);
  expect(selectBusinesses(records, "north", "salon", "asc")).toHaveLength(0);
  expect(selectBusinesses(records, "fixture 001", "all", "asc")[0].id).toBe("fixture-1");
  expect(selectBusinesses(records, "", "all", "desc")[0].id).toBe("fixture-119");
  expect(records[0].id).toBe("fixture-0");
});

test("rejects invalid records and handles optional fields", () => {
  expect(() => validateBusinesses([records[0], records[0]])).toThrow();
  expect(() => validateBusinesses([{ ...records[0], address: "" }])).toThrow();
  expect(() => validateBusinesses([{ ...records[0], phone: "abc" }])).toThrow();
  expect(() => validateBusinesses([{ ...records[0], coordinates: { lat: 91, lng: 0 } }])).toThrow();
  expect(directionsUrl(records[0])).toContain("destination=South%20test%20area");
  expect(directionsUrl({ ...records[0], coordinates: { lat: 22.5, lng: 88.3 } })).toContain("22.5%2C88.3");
});

test("orders geocoded businesses by distance without mutating input", () => {
  const input = [records[2], records[0], records[1]];
  const distances = new Map([["fixture-0", 8.4], ["fixture-1", 2.1]]);
  const sorted = sortBusinessesByDistance(input, distances);
  expect(sorted.map((item) => item.id)).toEqual(["fixture-1", "fixture-0", "fixture-2"]);
  expect(input.map((item) => item.id)).toEqual(["fixture-2", "fixture-0", "fixture-1"]);
  expect(distanceInKm({ lat: 0, lng: 0 }, { lat: 0, lng: 1 })).toBeGreaterThan(111);
  expect(distanceInKm({ lat: 0, lng: 0 }, { lat: 0, lng: 1 })).toBeLessThan(112);
});

test("validates optional eligible services", () => {
  expect(() => validateBusinesses([{ ...records[0], eligibleServices: [""] }])).toThrow();
});

