# Technical Audit Report

## Audit scope and evidence

This report records the repository as inspected for the requested audit. Findings come from the checked-in source, project configuration, documentation, installed package tree, and the existing Playwright configuration. It does not infer an unconfigured production host, database, QR redemption service, or authentication provider.

## Project overview

The project is a single-page Lakhi Jewellers salon directory. Its current business repository imports a local TypeScript array and validates it on the server. The repository function is asynchronous in shape but does not call a database or remote API. The current array contains one salon record.

## Technology stack

| Area | Verified implementation |
| --- | --- |
| Framework | Next.js 16.5.3, App Router |
| UI/runtime | React and React DOM 19.3.1 |
| Languages | TypeScript/TSX and CSS |
| CSS | One global stylesheet, CSS custom properties, Tailwind CSS 4.3.5 through `@tailwindcss/postcss` 4.3.5, and a small number of Tailwind `@apply` rules |
| Icons | Lucide React 1.96.0 |
| Tests | Playwright Test 1.66.1; unit-style server-rendering tests and browser tests |
| Type checker | TypeScript 7.1.2 |
| Runtime used during review | Node.js 22.19.0 and npm 10.9.3 |
| Image processing | Next.js Image component and its installed image optimizer dependencies; no separate image-processing application or workflow |

The dependency manifest contains no UI component framework, animation library, QR library, analytics package, database client, authentication library, or payment provider. `npm ls` also reports `@emnapi/runtime`, `@img/sharp-wasm32`, and `tslib` as extraneous installed packages; they are not declared direct dependencies.

## Frontend architecture

- `src/app/layout.tsx` provides the root document, global CSS, title/description metadata, and brand tokens as CSS custom properties.
- `src/app/page.tsx` is an async App Router page. It awaits `getBusinesses()` before returning the header, directory, and footer. The build can statically prerender the current local data.
- `src/components/Directory.tsx` is the main client component. It owns search, sorting, incremental listing display, automatic browser geolocation, distance sorting, and the shared Intersection Observer/Mutation Observer reveal setup.
- The header, hero, banner, listing cards, campaign details, and footer are componentized in `src/components/`.
- Salon artwork is an inline SVG. The logo is a local WebP loaded through `next/image`; optional business photos use local paths and `next/image` dimensions.

## Backend and data

There is no backend service in this repository. `src/lib/business-repository.ts` is a data-access seam that currently calls `validateBusinesses()` on `src/data/businesses.ts`. No API routes, server actions, database schema, migrations, ORM, database credentials, admin interface, or authentication/authorization implementation were found.

The current salon record is `Royal Beauty Salon`, category `unisex`, address `Kolkata, West Bengal`, with a phone number and eligible services. It has no verified map link or coordinates. Its broad city-level address is not sufficient for accurate distance calculation; the nearest-three feature requires verified coordinates per listing. The code does not store customer location beyond in-memory client state.

## API integrations and functionality

- Search normalizes accents, case, whitespace, and matches salon name/address in the client.
- Sorting is client-side A–Z/Z–A. Listing pagination uses the configured page size.
- Geolocation uses the browser's native `navigator.geolocation` after page load. Distances use a Haversine calculation when a business has coordinates. The current public record does not, so the nearest distance mode cannot currently produce a verified distance.
- Google Maps links are generated from a configured map URL, coordinates, or address. Configured map links are validated as HTTPS and against an allowlist of Google Maps hosts.
- Phone calls use `tel:` links after stripping non-phone characters.
- Campaign text describes a physical coupon and its terms. There is no QR scanner, QR coupon route, coupon code storage, redemption API, payment flow, or redemption workflow in this codebase.
- No runtime `fetch()`/Axios integration or external API call was found. Google Maps is opened as a user-initiated external link.

## Hosting and deployment

Before this audit, `next.config.ts` only disabled the dev indicator; the audit added response security headers. No Docker, Netlify, Firebase, Cloudflare, Vercel project, deployment workflow, custom server, or deployment environment configuration was found. `CUSTOMIZATION.md` documents Vercel as a possible deployment path; this is documentation, not evidence of an existing deployment. No `.env` file or required environment variable is present. The current `next build` output prerenders `/` as static content.

## Images, fonts, and animation

- Local assets found: `public/logo/lakhi-jewellers.webp` (65,048 bytes) and `src/app/icon.png` (8,662 bytes). The salon interior artwork is inline SVG. No salon photos are currently in the business dataset.
- Georgia/Times and Arial/Helvetica are system font stacks; no remote font requests are configured.
- Motion uses CSS transforms/opacity, one Intersection Observer for scroll reveals, and a Mutation Observer to register subsequently rendered cards. Reduced-motion users skip the observer and see content immediately. The loading skeleton shimmer uses a short CSS transform animation and is disabled for reduced motion.

## Responsive design

Responsive rules live in `src/app/globals.css` at 1200px, 900px, 650px, and 360px. The card grid changes from three to two to one columns. The mobile hero moves its illustration below text and relocates search/count controls into the directory. Existing Playwright browser coverage tests mobile widths 360, 375, 393, 414, and 430px, but does not cover the full requested tablet/desktop matrix or physical mobile browsers.

## SEO audit

At baseline, the root layout set a title and meta description, and a local `src/app/icon.png` supplied the app icon. The audit added Open Graph/Twitter metadata and robots/sitemap routes. Canonical and absolute social image URLs are conditional because a production domain is not known. Business ratings/reviews are absent, so review structured data would be inappropriate.

## Accessibility audit

Positive findings: semantic header/nav/main/section/footer elements; heading levels for major content; explicit search labels; descriptive logo/business-image alt text; hidden decorative icons/artwork; visible `:focus-visible` outline; 44px minimum action/control targets in core controls; `aria-live` listing status; reduced-motion handling; skeleton content marked hidden from assistive technology with a status announcement.

Remaining items to validate with a dedicated accessibility scanner and manual assistive-technology testing: computed color contrast across all token combinations, keyboard flow through the sticky header and sort controls, screen-reader behavior during route streaming, and focus behavior after search/empty-state updates. No axe/Lighthouse accessibility package is installed.

## Security audit

No authentication, customer records, API endpoints, environment secrets, database access policy, payment provider, or server-side coupon data was found. React renders data as text and no `dangerouslySetInnerHTML` usage was found. Maps links are protocol/host validated and outbound directions links use `rel="noopener noreferrer"`. Search is client-side. No CSRF-protected mutation endpoint exists. The baseline Next.js config had no response security headers; the audit added conservative headers. The full dependency audit was run during this audit and found zero vulnerabilities.

## Performance audit

Positive findings: static local data can be prerendered, no remote fonts/scripts are configured, hero artwork is inline SVG, local images use `next/image`, and animations avoid continuous loops. The directory currently has one listing and its filtering cost is negligible; 120 synthetic test records are covered by the existing unit test.

Potential costs/limitations: `Directory` is a client component containing most interactive sections; current data does not exercise real network loading or cache behavior; there are no measured Core Web Vitals or Lighthouse scores; the configured mobile browser is Chromium device emulation rather than a physical iOS/Android browser. No Lighthouse executable or axe dependency is declared/installed.

## Documentation and reliability findings

- The README says the public directory starts empty, while the current data file contains one listing.
- README/CUSTOMIZATION examples mention older or missing fields and imply a partner badge that was removed from the current card UI.
- `src/app/loading.tsx` provides a route-level fallback and `src/app/error.tsx` provides a Retry action. The current local repository resolves immediately, so the skeleton is intentionally not shown for this cached/static path.
- Existing tests cover validation/search/sort, card actions, incremental listings, and a subset of homepage/mobile behavior. They do not cover real DB/API failure, geolocation success with verified salon coordinates, cross-browser engines, or coupon redemption (which is absent).

## Priority recommendations

1. Supply verified salon coordinates before presenting real nearest-distance results.
2. Establish the production origin before adding canonical and social metadata.
3. Add automated responsive/layout checks for the full requested viewport matrix and run browser tests only in browsers actually available.
4. Add baseline Lighthouse/Core Web Vitals measurements from a production build and a representative throttled mobile profile.
5. Add baseline security headers and periodically review dependency audit output.
6. Reconcile README and customization instructions with the current one-record dataset, removed badges, and actual component names.

## Changes implemented during this audit

- Added browser-safe sticky-header fallback styling when neither standard nor WebKit `backdrop-filter` is supported.
- Added `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, and a `Permissions-Policy` that permits geolocation only for this origin and blocks camera/microphone.
- Added Open Graph, Twitter summary, and explicit index/follow metadata. Canonical and absolute social image URLs are only emitted when a valid `NEXT_PUBLIC_SITE_URL` is configured. Added `robots.txt` and a root sitemap that stays empty until that origin is configured.
- Improved responsive salon-image `sizes` hints for the existing one-, two-, and three-column grid breakpoints.
- Extracted non-mutating distance ordering into a tested utility and corrected card tests/documentation to cover address-based Maps directions.
- Expanded browser coverage to 320–1920px, sticky behavior, denied/granted geolocation, reduced motion, SEO endpoints, and response headers. Added loading-skeleton structure coverage.
- Reconciled README/customization documentation with the actual icon, data repository, current hero fields, removed badge UI, address directions fallback, and optional public origin.
- `npm audit` found 0 vulnerabilities. No dependency was added or removed.

## Final validation results

- `npm test`: 28 passed across the Playwright unit, desktop Chromium, and iPhone-sized Chromium emulation projects. The suite builds the production app before browser tests.
- Responsive checks passed at 320, 360, 375, 390, 393, 414, 430, 480, 600, 768, 820, 1024, 1280, 1366, 1440, 1600, and 1920 CSS pixels with no document-width overflow. These are local Chromium checks, not physical-device tests.
- Local headless Chrome production-build sample (one run, unthrottled, 127.0.0.1): 393px viewport: TTFB 5ms, FCP 1,180ms, LCP 1,180ms, CLS 0.0133; 1440px viewport: TTFB 5ms, FCP 372ms, LCP 488ms, CLS 0.0011. These are local lab samples, not field data; no pre-audit baseline was captured, and INP was not measured.
- Lighthouse was unavailable in the installed toolchain, so no Lighthouse score is claimed.
- Manual token-pair contrast calculations: muted `#53566B` on ivory `#FAF8F1` 6.79:1; gold text `#86620C` on ivory 5.25:1; navy `#11145C` on ivory 15.46:1; footer muted `#C8C9DE` on navy `#080B35` 11.59:1. This is not a complete automated contrast audit.

## Remaining limitations

Physical Safari, Firefox, Edge, Samsung Internet, Chrome for Android, and Firefox for Android were not tested. The browser automation used Google Chrome/Chromium, including an iPhone-sized emulation profile. No production domain, database, QR redemption system, or verified salon coordinates are present to audit or exercise. A public origin must be configured before canonical URLs and populated sitemap output are available. Lighthouse and real-user Core Web Vitals remain unmeasured.
