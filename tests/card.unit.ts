import { test, expect } from "@playwright/test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { BusinessCard } from "../src/components/BusinessCard";
import type { Business } from "../src/types/business";

const fixture: Business = {
  id: "test-only", name: "Test fixture", category: "salon", address: "Test area",
};

test("card renders available contact and directions actions", () => {
  const html = renderToStaticMarkup(createElement(BusinessCard, {
    business: { ...fixture, phone: "+91 1234567890", coordinates: { lat: 22.5, lng: 88.3 } },
  }));
  expect(html).toContain('href="tel:+911234567890"');
  expect(html).toContain("https://www.google.com/maps/dir/?api=1");
});

test("card omits missing contact information while retaining address-based directions", () => {
  const html = renderToStaticMarkup(createElement(BusinessCard, { business: fixture }));
  expect(html).not.toContain("tel:");
  expect(html).toContain("Get directions");
  expect(html).toContain("destination=Test%20area");
  expect(html).not.toContain("card-image");
});

test("cards omit category and partner badges while keeping available offer details", () => {
  const partner = renderToStaticMarkup(createElement(BusinessCard, {
    business: { ...fixture, eligibleServices: ["Facial"], partnerDescription: "Coupon details" },
  }));
  const regular = renderToStaticMarkup(createElement(BusinessCard, {
    business: fixture,
  }));
  expect(partner).not.toContain("Lakhi Jewellers Partner");
  expect(partner).not.toContain("card-category");
  expect(partner).toContain("Exclusive Offer Available Here");
  expect(partner).toContain("Facial");
  expect(regular).not.toContain("partner-badge");
  expect(regular).not.toContain("Facial");
});
