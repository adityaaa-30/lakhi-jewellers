# Optimization Report

## Summary

The audit improved browser compatibility, SEO metadata readiness, response hardening, responsive regression coverage, and directory distance-sort coverage without changing the brand layout or adding dependencies. The app remains a static local-data directory; it is not a production database-backed or QR redemption service.

## Original findings

- The route-level loading fallback already provided a section-shaped skeleton, and the error boundary already had a Retry button. Local business data resolves immediately, so the skeleton correctly does not flash for the current static/cached route.
- Responsive CSS was already present. Automated coverage initially checked a smaller mobile set; the wider tablet/desktop matrix was missing.
- Canonical/Open Graph/Twitter metadata, a sitemap, and robots route were absent.
- No application security response headers were configured.
- Browser test assumptions for address-based directions were stale and produced two baseline failures. Baseline suite result: 14 passed, 2 failed.
- No verified salon coordinates are configured, so actual nearest distances cannot be measured against current production data.
- There was no previous Core Web Vitals/Lighthouse measurement to compare against.

## Changes implemented

### Responsive layout and regression coverage

- Expanded layout checks to 320, 360, 375, 390, 393, 414, 430, 480, 600, 768, 820, 1024, 1280, 1366, 1440, 1600, and 1920px.
- Added sticky-header, granted/denied geolocation, reduced-motion, loading skeleton, metadata endpoint, and security-header coverage.
- Added unit coverage for non-mutating distance ordering and updated address-based directions expectations.

### Compatibility and performance

- Added an opaque ivory navbar fallback when both standard and WebKit `backdrop-filter` are unavailable.
- Added breakpoint-aware responsive image `sizes` hints for salon images. The current business data has no salon photos, so this does not currently change a downloaded listing image.
- Existing artwork remains inline SVG; no remote font or script request was introduced.
- No new animation/dependency package was added. Existing reveal motion remains transform/opacity based, one-shot, and reduced-motion aware.

### SEO and discoverability

- Added Open Graph and Twitter summary metadata and explicit index/follow directives.
- Added conditional canonical URLs and social image URLs. They require `NEXT_PUBLIC_SITE_URL` to be set to the verified production origin.
- Added `robots.txt` and `sitemap.xml` handlers. The sitemap is empty and robots omits a sitemap URL until a verified origin is configured; no domain was invented.

### Security and reliability

- Added `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, and `Permissions-Policy: camera=(), microphone=(), geolocation=(self)`.
- No CSP was added because Next.js streaming and inline framework scripts need a deliberate nonce/hash strategy before a safe restrictive policy can be set.
- Verified that full `npm audit` reports 0 vulnerabilities.
- Kept error retry behavior and loading fallback. No user location is written to storage or sent to a server.

### Documentation

- Corrected README/customization claims that did not match the current icon, listing data, hero fields, badge UI, and directions fallback.
- Documented `NEXT_PUBLIC_SITE_URL` as an optional deployment setting required for canonical and populated sitemap output.

## Files changed

- `next.config.ts`
- `src/app/globals.css`
- `src/app/layout.tsx`
- `src/app/robots.ts`
- `src/app/sitemap.ts`
- `src/lib/public-origin.ts`
- `src/lib/directory.ts`
- `src/components/Directory.tsx`
- `src/components/BusinessCard.tsx`
- `tests/card.unit.ts`
- `tests/directory.unit.ts`
- `tests/home.browser.ts`
- `tests/loading.unit.ts`
- `README.md`
- `CUSTOMIZATION.md`
- `docs/TECHNICAL_AUDIT_REPORT.md`
- `docs/OPTIMIZATION_REPORT.md`

No package was added, removed, or upgraded. The logo is already WebP (65,048 bytes); the browser icon is PNG (8,662 bytes). No salon photos currently exist to convert or lazy-load.

## Validation performed

- `npm test`: 28 passed. The Playwright web server performs a production build, then runs unit tests and desktop/iPhone-sized Chromium tests.
- Responsive matrix passed with no document horizontal overflow at all 17 listed viewport widths.
- Sticky header remained at the viewport top in both desktop and mobile Chromium tests.
- Permission denial preserved the default directory. Permission grant with the current ungeocoded record displayed the coordinate limitation without fabricating a distance.
- Reduced-motion test confirmed visible content and no entrance animation.
- SEO endpoint and security response-header tests passed.
- `npm audit`: 0 vulnerabilities.
- Lighthouse CLI was not installed; no Lighthouse score is reported.

## Performance measurements

Local production-build sample, one unthrottled headless Chrome run per viewport, served from `127.0.0.1`. These numbers are lab observations, not real-user monitoring, and can vary by host load.

| Metric | Before audit | After audit sample: 393px | After audit sample: 1440px | Target |
| --- | ---: | ---: | ---: | ---: |
| TTFB | Not measured | 5 ms | 5 ms | As low as practical |
| FCP | Not measured | 1,180 ms | 372 ms | As low as practical |
| LCP | Not measured | 1,180 ms | 488 ms | ≤ 2.5 s |
| CLS | Not measured | 0.0133 | 0.0011 | ≤ 0.1 |
| INP | Not measured | Not measured | Not measured | ≤ 200 ms |

No pre-audit Core Web Vitals sample existed, so a before/after delta cannot be calculated. These local measurements do not establish field performance on low-end Android hardware or slower networks. INP requires representative interactions/field data and was not measured. No Lighthouse scores were available.

## Accessibility and security notes

- Existing semantic landmarks, form labels, image alternatives, focus outlines, status messaging, and reduced-motion support remain in place.
- The skeleton is marked busy, hidden from screen readers, and paired with a status announcement. Static campaign content stays real content while the directory fallback is active.
- Manual contrast checks of the primary token pairs recorded 6.79:1 muted-on-ivory, 5.25:1 gold-text-on-ivory, 15.46:1 navy-on-ivory, and 11.59:1 footer-muted-on-navy. A full axe/WCAG scanner was unavailable.
- HSTS was intentionally not set because HTTPS termination is controlled by the unknown deployment host. No CSP was introduced without a Next.js nonce/hash plan.

## Completion checklist

- [x] Inspect project architecture, dependencies, data, assets, and existing tests.
- [x] Write the technical audit report.
- [x] Add responsive checks across the requested mobile/tablet/desktop width matrix.
- [x] Add metadata readiness, robots, and conditional sitemap.
- [x] Add conservative security headers and a backdrop-filter fallback.
- [x] Preserve existing search, sorting, geolocation, cards, campaign, and animation behavior in passing regression tests.
- [x] Run the available dependency audit and record actual results.
- [x] Write this optimization report.
- [ ] Configure the verified public domain in `NEXT_PUBLIC_SITE_URL`.
- [ ] Add verified coordinates for each listed salon before relying on nearest-distance output.
- [ ] Measure Lighthouse and real-user Core Web Vitals after deployment.
- [ ] Test physical Safari, Firefox, Edge, Android Chrome, Samsung Internet, and Firefox Android devices.
- [ ] Implement a QR coupon redemption service only when an authorized backend/workflow exists.

## Remaining limitations

There is one local salon record, no database/API/authentication, no QR redemption flow, no production origin, and no verified salon coordinates. Modern browsers were exercised through Chromium automation only; other browser engines and physical devices were not available. These limitations are recorded rather than represented as completed functionality.
