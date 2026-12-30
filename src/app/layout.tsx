import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { site } from "@/config/site";
import { getPublicOrigin } from "@/lib/public-origin";
import "./globals.css";

const origin = getPublicOrigin();
const title = site.name + " | Salon & Beauty Directory";

export const metadata: Metadata = {
  metadataBase: origin,
  title,
  description: site.description,
  alternates: origin ? { canonical: origin } : undefined,
  openGraph: {
    title,
    description: site.description,
    type: "website",
    siteName: site.name,
    ...(origin ? { url: origin, images: [new URL(site.logo.image, origin)] } : {}),
  },
  twitter: {
    card: "summary",
    title,
    description: site.description,
    ...(origin ? { images: [new URL(site.logo.image, origin)] } : {}),
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  // Brand colors are shared with CSS through custom properties.
  const colors = Object.fromEntries(Object.entries(site.colors).map(([key, value]) => ["--" + key, value])) as CSSProperties;
  const fonts = { "--serif": site.fonts.serif, "--sans": site.fonts.sans } as CSSProperties;
  return <html lang="en"><body style={{ ...colors, ...fonts }}>{children}</body></html>;
}

