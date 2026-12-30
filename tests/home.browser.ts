import { test, expect } from "@playwright/test";

test("homepage search and reset", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "A Beautiful Partnership. An Exclusive Experience." })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Bringing Jewellery & Beauty Together." })).toBeVisible();
  await page.getByRole("searchbox").fill("no-match-test-query-xyz");
  await expect(page.getByRole("group", { name: "Filter by category" })).toHaveCount(0);
  await expect(page.getByRole("heading", { name: "No matching businesses" })).toBeVisible();
  await page.getByRole("button", { name: "Clear search", exact: true }).last().click();
  await expect(page.getByRole("searchbox")).toHaveValue("");
  await page.getByRole("link", { name: "How it works" }).click();
  await expect(page.getByRole("heading", { name: "How it works" })).toBeVisible();
  expect(errors).toEqual([]);
});

test("layout fits the viewport", async ({ page }) => {
  await page.goto("/");
  for (const width of [320, 360, 375, 390, 393, 414, 430, 480, 600, 768, 820, 1024, 1280, 1366, 1440, 1600, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    const layout = await page.evaluate(() => ({ viewport: innerWidth, document: document.documentElement.scrollWidth }));
    expect(layout.document, `horizontal overflow at ${width}px`).toBeLessThanOrEqual(layout.viewport);
  }
});

test("mobile hero stays compact and headlines fit", async ({ page }) => {
  for (const width of [320, 360, 375, 390, 393, 414, 430, 480]) {
    await page.setViewportSize({ width, height: 852 });
    await page.goto("/");
    await expect(page.locator(".hero")).toBeVisible();
    const layout = await page.evaluate(() => {
      const heading = document.querySelector(".hero h1")!;
      const accent = heading.querySelector("em")!;
      const range = document.createRange();
      range.selectNodeContents(accent);
      const lines = Array.from(range.getClientRects());
      const copy = document.querySelector(".hero-copy")!.getBoundingClientRect();
      return {
        overflow: document.documentElement.scrollWidth > window.innerWidth,
        accentLines: lines.length,
        accentFits: lines.every((line) => line.left >= copy.left && line.right <= copy.right),
        artHeight: document.querySelector(".hero-art")!.getBoundingClientRect().height,
        searchWidth: document.querySelector(".search-bar")!.getBoundingClientRect().width,
        copyWidth: document.querySelector(".hero-copy")!.getBoundingClientRect().width,
      };
    });
    expect(layout.overflow).toBe(false);
    expect(layout.accentLines).toBe(1);
    expect(layout.accentFits).toBe(true);
    expect(layout.artHeight).toBeLessThanOrEqual(140);
    expect(layout.searchWidth).toBeLessThan(layout.copyWidth);
  }
});

test("sticky header remains visible after scrolling", async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  const header = await page.locator(".site-header").boundingBox();
  expect(header?.y).toBe(0);
});

test("SEO endpoints and conservative security headers are present", async ({ page }) => {
  const response = await page.goto("/");
  const headers = response?.headers() ?? {};
  expect(headers["x-content-type-options"]).toBe("nosniff");
  expect(headers["x-frame-options"]).toBe("DENY");
  expect(headers["referrer-policy"]).toBe("strict-origin-when-cross-origin");
  expect(headers["permissions-policy"]).toBe("camera=(), microphone=(), geolocation=(self)");
  await expect(page.locator('meta[property="og:type"]')).toHaveAttribute("content", "website");
  await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute("content", "summary");
  const robots = await page.request.get("/robots.txt");
  const sitemap = await page.request.get("/sitemap.xml");
  expect(robots.ok()).toBeTruthy();
  expect(await robots.text()).toContain("Allow: /");
  expect(sitemap.ok()).toBeTruthy();
  expect(await sitemap.text()).toContain("<urlset");
});

test("denied geolocation preserves the default directory", async ({ page, context }) => {
  await context.grantPermissions([]);
  await page.goto("/");
  await expect(page.getByRole("status").filter({ hasText: "Location permission was not granted" })).toBeVisible();
  await expect(page.locator(".business-card")).toHaveCount(1);
  await expect(page.locator(".nearest-heading")).toHaveCount(0);
});

test("granted geolocation does not fabricate missing salon distances", async ({ page, context }) => {
  await context.grantPermissions(["geolocation"]);
  await context.setGeolocation({ latitude: 22.57, longitude: 88.36 });
  await page.goto("/");
  await expect(page.getByText("Add verified map coordinates to salon listings to calculate distances. Showing the full directory.")).toBeVisible();
  await expect(page.locator(".card-distance")).toHaveCount(0);
});

test("reduced motion keeps page content visible without entrance animation", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator(".hero h1")).toBeVisible();
  await expect(page.locator(".business-card")).toBeVisible();
  const motion = await page.evaluate(() => ({
    readyClass: document.documentElement.classList.contains("landing-motion-ready"),
    headerAnimation: getComputedStyle(document.querySelector(".site-header")!).animationName,
    cardOpacity: getComputedStyle(document.querySelector(".business-card")!).opacity,
  }));
  expect(motion.readyClass).toBe(false);
  expect(motion.headerAnimation).toBe("none");
  expect(motion.cardOpacity).toBe("1");
});

test("campaign opens partner results and displays offer details", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("banner").getByAltText("Lakhi Jewellers logo")).toBeVisible();
  await expect(page.locator(".campaign-banner").getByAltText("Lakhi Jewellers logo")).toHaveCount(0);
  await page.getByRole("searchbox").fill("test");
  await page.getByRole("button", { name: "Explore partner salons" }).click();
  await expect(page.getByRole("searchbox")).toHaveValue("");
  await expect(page.getByRole("group", { name: "Filter by offer participation" })).toHaveCount(0);
  await expect(page.getByRole("heading", { name: "How the offer works" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Offer terms & conditions" })).toBeVisible();
});

