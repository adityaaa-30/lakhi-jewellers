import { test, expect } from "@playwright/test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import Loading from "../src/app/loading";

test("loading UI has a hidden, accessible navbar/hero and exactly three salon placeholders", () => {
  const html = renderToStaticMarkup(createElement(Loading));
  expect(html).toContain('class="site-header loading-header" aria-hidden="true"');
  expect(html).toContain('class="hero loading-hero" aria-hidden="true"');
  expect((html.match(/class="business-card loading-card"/g) ?? []).length).toBe(3);
  expect(html).toContain('aria-busy="true"');
  expect(html).toContain("Loading salon directory");
  expect(html).toContain("Three simple steps to your exclusive beauty experience.");
});
