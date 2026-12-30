# Customization guide

All paths below are relative to the project root. Save your changes and refresh the local site to see them. Run `npm run typecheck` and `npm test` before publishing.

## 1. Change the website name

Open `src/config/site.ts` and edit `name`.

```ts
name: "Your Salon Directory",
```

The header, footer and page title use this value. Keep the name short enough to fit on a phone.

## 2. Change the logo

Put a logo file in `public/logo/brand.svg`. In `src/config/site.ts`, edit the logo setting.

```ts
logo: { image: "/logo/brand.svg", alt: "Your Salon Directory logo" },
```

Use a square image for the mark because the header places the name beside it. Set `image` to an empty string to restore the built-in mark. The current browser tab icon is `src/app/icon.png`.

## 3. Change brand colors

Open `src/config/site.ts` and edit the `colors` values.

```ts
accent: "#242A85",
accentDark: "#11145C",
gold: "#D9AD32",
champagne: "#E8CE83",
paper: "#FAF8F1",
```

The accent is used for icons and emphasis. The darker accent is used for primary buttons. `navy` controls the footer, `goldText` controls gold text on light surfaces, and the `art` tokens color the existing illustration. Keep text and button colors easy to read. Styles in `src/app/globals.css` reference these tokens.

## 4. Change fonts

Edit `fonts` in `src/config/site.ts`.

```ts
fonts: {
  serif: 'Georgia, "Times New Roman", serif',
  sans: 'Arial, Helvetica, sans-serif',
},
```

The serif font is used for headings and the brand. The sans font is used for controls and body text. Keep a fallback font at the end of each list. These settings use fonts already available on the visitor’s device.

## 5. Edit homepage headings and descriptions

Open `src/config/site.ts`. Edit `heroHeading`, `heroHeadingAccent`, `heroSecondaryHeading` and `description`.

```ts
heroHeading: "Find Your Perfect Salon",
heroHeadingAccent: "An Exclusive Experience.",
heroSecondaryHeading: "Bringing Jewellery & Beauty Together.",
```

The accent heading is italic and appears on its own line. The site description is used in page metadata. Keep headings concise for small screens.

## 6. Add a salon

Open `src/data/businesses.ts`. Add an object inside the `businesses` array. Replace every placeholder below with verified business information before publishing.

```ts
export const businesses: Business[] = [
  {
    id: "your-unique-id",
    name: "REPLACE WITH BUSINESS NAME",
    category: "unisex",
    address: "REPLACE WITH FULL ADDRESS",
    phone: "+911234567890",
    googleMapsUrl: "https://www.google.com/maps?cid=REPLACE_WITH_REAL_ID",
    openingHours: "REPLACE WITH OPENING HOURS",
    image: "/images/your-salon.jpg",
    description: "REPLACE WITH SERVICE DESCRIPTION",
  },
];
```

The phone and Maps link above are placeholders. Use the real international phone number and a Google Maps link for the exact location. Only `id`, `name`, `category` and `address` are required. Each ID must be unique. Remove optional fields you do not have. Use a category ID from `src/config/categories.ts`.

## 7. Edit a salon

In `src/data/businesses.ts`, find the object by its ID and change the relevant value.

```ts
openingHours: "10 AM – 8 PM",
```

Keep the ID the same when updating a listing. Check the business’s current details before publishing.

## 8. Delete a salon

In `src/data/businesses.ts`, remove the entire object for the business, including its surrounding braces and the comma after it if present. For example, remove the object whose `id` is `"your-unique-id"`. Leave the array brackets in place. Confirm that you selected the intended listing before saving.

## 9. Update a phone number

In `src/data/businesses.ts`, change the listing’s `phone` value to the verified number with country code.

```ts
phone: "+911234567890", // Replace with the real number.
```

The Call now button uses a `tel:` link. Remove the `phone` field to hide the button. Check the country code and digits carefully.

## 10. Update a Google Maps location

In Google Maps, open the correct business and copy its share link. Paste the Google Maps HTTPS link into `googleMapsUrl` in `src/data/businesses.ts`.

```ts
googleMapsUrl: "https://maps.app.goo.gl/REPLACE_WITH_REAL_LINK",
```

Alternatively, remove `googleMapsUrl` and provide the verified latitude and longitude.

```ts
coordinates: { lat: 22.5, lng: 88.3 }, // Replace with the exact coordinates.
```

A Maps URL takes priority when both fields exist. Directions fall back to the listing address if no map URL or coordinates exist. Open the published link and confirm it points to the correct entrance. Verified coordinates are required for accurate nearest-salon distances.

## 11. Add a category

Edit `src/config/categories.ts` and add an entry to the array.

```ts
{ id: "bridal", label: "Bridal Salon" },
```

Category IDs are validated as listing metadata. Category chips and category filters are not currently shown in the directory. Keep IDs unique and avoid changing an existing ID without updating its listings.

## 12. Replace a business image

Copy a photo you have permission to use to `public/images/your-salon.jpg`. In `src/data/businesses.ts`, set the listing’s image path.

```ts
image: "/images/your-salon.jpg",
```

Use a compressed landscape image for faster mobile loading. File names and letter case must match. Remove the field to show a card without a photo.

## 13. Modify card designs

Edit `src/components/BusinessCard.tsx` for the card content and `src/app/globals.css` for its appearance.

```css
.business-card {
  border-radius: 17px;
}
```

Change the radius to adjust the corners. Card details and actions are conditionally shown. Keep the call and directions links usable when changing the layout.

## 14. Customize the layout

Edit `src/app/globals.css` for spacing, grid columns and responsive breakpoints. For example, adjust the desktop grid gap.

```css
.business-grid {
  gap: 20px;
}
```

Edit `src/app/page.tsx` to change the order of page sections and `src/components/HeroSection.tsx` for the hero content layout. Test changes at narrow phone widths as well as desktop widths. Avoid fixed widths that can cause horizontal scrolling.

## 15. Run locally

Install Node.js 22 or newer. In the folder containing `package.json`, run

```bash
npm ci
npm run dev
```

Visit http://localhost:3000. If the port is in use, Next.js may display a different address in the terminal. To check changes, run `npm run typecheck`, `npm test` and `npm run build`. The browser tests require Google Chrome installed locally. Run `npm start` after building to preview the production build. The scripts are defined in `package.json`.

## 16. Set the public site URL for SEO

Set `NEXT_PUBLIC_SITE_URL` to the verified HTTPS production origin (for example, `https://your-owned-domain.example`) in the deployment environment. The app uses it for the canonical URL, absolute social image URLs, and sitemap. If it is absent or invalid, those absolute URLs are omitted; the app does not invent a production domain.

## 17. Deploy updates on Vercel

Commit the project files, including `package-lock.json`, to a Git repository. Do not commit `node_modules` or `.next`. In Vercel, choose New Project, import the repository, select the Next.js framework preset and deploy. Use the folder containing `package.json` as the root. The default build command is `npm run build`. `NEXT_PUBLIC_SITE_URL` is optional at build time and recommended after the production domain is verified.

After editing `src/data/businesses.ts` or any other file, run the local checks and push the changes to the production branch. Vercel normally deploys the new version automatically. Check the production URL after each update. See the official [Vercel Git guide](https://vercel.com/docs/git) and [Next.js guide](https://vercel.com/docs/frameworks/full-stack/nextjs).

## Connect a custom domain

In your Vercel project, open Settings, then Domains. Add the domain you own and follow the DNS records Vercel recommends at your domain provider. Wait for verification and check the HTTPS address. If you add both the root domain and a www subdomain, choose one as the primary address and configure a redirect. See the [Vercel domain guide](https://vercel.com/docs/domains/working-with-domains/add-a-domain).

## Use the URL in a printed QR code

Choose the stable production address, preferably your custom domain, such as `https://your-domain.example/`. Use a separate QR code tool to encode that exact URL. Scan a test print on a phone and verify that it opens the public directory before printing in quantity. Keep the same domain and root path after printing. Listing updates can then go live without changing the QR code. Avoid using a temporary preview deployment URL.

## Lakhi Jewellers campaign

The directory is branded Lakhi Jewellers. Campaign text and participation are managed separately.

### Change the campaign logo

Replace `public/logo/lakhi-jewellers.webp` with an approved logo file, or update `logo` in `src/config/site.ts`. The header, footer and hero use this shared logo.

```ts
logo: { image: "/logo/lakhi-jewellers.webp", alt: "Lakhi Jewellers logo" },
```

Keep the original proportions and use a transparent image. The included file was cropped from the supplied logo screenshot. Update the image dimensions in `src/components/Brand.tsx` and `src/components/HeroSection.tsx` if the replacement has a different aspect ratio.

### Edit campaign headings and offer details

Edit `src/config/campaign.ts` for the offer and steps. The campaign panel shows the offer and call to action only. The shared Lakhi Jewellers logo appears in the hero eyebrow.

```ts
offer: "Enjoy complimentary beauty services",
offerQualifier: "worth up to",
offerValue: "₹5,000",
```

Keep the offer value consistent in the offer, step descriptions and terms. Change commercial details only when approved by Lakhi Jewellers.

### Change offer terms

Edit the `terms` array in `src/config/campaign.ts`.

```ts
terms: [
  "Physical coupon must be presented at the participating salon.",
  // Keep the other approved terms here as well.
],
```

Each string appears as one bullet. Add only approved conditions. Check the full list before publishing.

### Add a salon

Add a real listing to `src/data/businesses.ts` as described in section 6. For example, replace these placeholders with verified details.

```ts
{
  id: "replace-with-unique-id",
  name: "REPLACE WITH BUSINESS NAME",
  category: "unisex",
  address: "REPLACE WITH FULL ADDRESS",
},
```

Add phone, Maps link and other optional fields when available. Every listing is a Lakhi Jewellers partner, so add only participating businesses.

### Add eligible services

In `src/data/businesses.ts`, add these optional fields to the existing business object.

```ts
eligibleServices: ["REPLACE WITH APPROVED SERVICE"],
partnerDescription: "REPLACE WITH OPTIONAL COUPON INFORMATION",
```

Partner chips are not shown on cards. Services and the description can still appear in the offer section. Use only information confirmed for that business.

### Remove a participating salon

Remove the salon’s entire object from `src/data/businesses.ts` when it no longer participates. All directory listings are partners.

### Update a partner’s Maps link

In `src/data/businesses.ts`, replace the listing’s link with the verified Google Maps share URL.

```ts
googleMapsUrl: "https://maps.app.goo.gl/REPLACE_WITH_REAL_LINK",
```

Open the link and confirm the location before publishing. A Maps URL takes priority over coordinates.

### Change the number of visible listings

Edit `listingsPerPage` in `src/config/site.ts`.

```ts
listingsPerPage: 10,
```

Set it to 5 to show five cards at a time. See more reveals the next group. Searching starts again with the first group.

