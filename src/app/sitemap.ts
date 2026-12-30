import type { MetadataRoute } from "next";
import { getPublicOrigin } from "@/lib/public-origin";

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = getPublicOrigin();
  return origin ? [{ url: origin.toString() }] : [];
}
