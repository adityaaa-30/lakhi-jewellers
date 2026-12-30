import { test, expect } from "@playwright/test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { Directory } from "../src/components/Directory";
import { site } from "../src/config/site";
import type { Business } from "../src/types/business";

test("only the first page is rendered before See more", () => {
  // Test fixtures never enter the public business dataset.
  const businesses: Business[] = Array.from({ length: 25 }, (_, index) => ({
    id: "test-" + index, name: "Test fixture " + index, category: "salon", address: "Test area",
  }));
  const html = renderToStaticMarkup(createElement(Directory, { businesses }));
  expect((html.match(/class="business-card"/g) ?? []).length).toBe(site.listingsPerPage);
  expect(html).toContain("See more");
  expect(html).toContain("Showing 10 of 25 listings");
});

test("See more is hidden when all listings fit", () => {
  const html = renderToStaticMarkup(createElement(Directory, {
    businesses: [{ id: "test", name: "Test fixture", category: "salon", address: "Test area" }],
  }));
  expect(html).not.toContain(">See more<");
});
