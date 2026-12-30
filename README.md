# Lakhi Jewellers Beauty Directory

A public, mobile-first salon and beauty parlour directory built with Next.js App Router, TypeScript, Tailwind CSS and Lucide React.

## Start locally

Install Node.js 22 or newer, then run these commands from the project folder.

```bash
npm ci
npm run dev
```

Open http://localhost:3000. One salon record is currently configured in `src/data/businesses.ts`. Verify all business, phone, offer and location details before publishing.

## Verify

```bash
npm run typecheck
npm test
npm run build
npm start
```

The browser tests use an installed Google Chrome. They run desktop and iPhone-sized Chromium emulation. Unit tests include 120 test-only records. For the production server, run `npm start` after building.

## Project structure

```text
src/
  app/
    layout.tsx           Root layout, metadata and brand tokens
    page.tsx             Public directory entry point
    globals.css          Shared styles and responsive layouts
    icon.png             Browser tab icon
    robots.ts            Crawler access and optional sitemap URL
    sitemap.ts           Root sitemap (requires a configured public origin)
    loading.tsx          Loading view
    error.tsx            Retry view for data loading errors
  components/
    Brand.tsx            Brand name and mark
    Header.tsx           Navigation
    HeroSection.tsx      Heading, search and listing count
    SalonArtwork.tsx     Original vector interior illustration
    SearchBar.tsx        Search input
    Directory.tsx        Search, sorting and incremental listing display
    SortControl.tsx      Alphabetical sorting
    BusinessCard.tsx     Listing details and actions
    BusinessGrid.tsx     Responsive card grid
    EmptyState.tsx       Empty and no-match messages
    Footer.tsx           Visitor guide and footer
    CampaignBanner.tsx   Lakhi Jewellers offer and partner CTA
    CampaignDetails.tsx  Offer steps and terms
  config/
    site.ts              Brand, text, colors, fonts and defaults
    campaign.ts          Campaign copy, logo and offer terms
    categories.ts        Category definitions
  data/
    businesses.ts        Business listings
  types/
    business.ts          Listing shape
  lib/
    directory.ts         Validation, search, sort, distance and map links
    public-origin.ts     Optional public URL for SEO metadata
    business-repository.ts  Data access boundary
public/images/           Local listing photos
public/logo/             Custom brand logo files
tests/
  directory.unit.ts      Data and scale tests
  card.unit.ts           Card action tests
  loading.unit.ts        Loading skeleton tests
  home.browser.ts        Responsive interaction tests
playwright.config.ts     Test setup
next.config.ts           Next.js settings
postcss.config.mjs       Tailwind integration
tsconfig.json            TypeScript settings
package.json             Commands and dependencies
package-lock.json        Locked dependency versions
AGENTS.md                Next.js-generated guidance for coding agents
.gitignore               Files excluded from Git
CUSTOMIZATION.md         Editing and deployment guide
```

## Customize and deploy

See [CUSTOMIZATION.md](./CUSTOMIZATION.md) for step-by-step instructions on branding, listings, design, Vercel deployment, custom domains and printed QR codes.

## Architecture

The server loads and validates listings through `src/lib/business-repository.ts`. That repository currently reads a local TypeScript array; no database or API is connected. The directory uses client-side state for search, sorting, automatic browser geolocation and See more. The current application has no admin dashboard, authentication, or QR coupon redemption service.

Set `NEXT_PUBLIC_SITE_URL` to the verified HTTPS production origin at deployment time to enable canonical, Open Graph image URLs and the sitemap reference. No production origin is configured in this repository.

