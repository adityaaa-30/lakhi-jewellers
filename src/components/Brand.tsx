import Image from "next/image";
import { site } from "@/config/site";

export function BrandMark() {
  return <svg viewBox="0 0 40 40" fill="none" aria-hidden="true" className="brand-mark">
    <path d="M20 3c0 9-4 13-12 17 8 4 12 8 12 17 0-9 4-13 12-17C24 16 20 12 20 3Z" stroke="currentColor" strokeWidth="1.5"/>
    <path d="M3 20c9 0 13-4 17-12 4 8 8 12 17 12-9 0-13 4-17 12C16 24 12 20 3 20Z" stroke="currentColor" strokeWidth="1.5"/>
    <circle cx="20" cy="20" r="2.3" fill="currentColor"/>
  </svg>;
}

export function Brand() {
  return <a className="brand" href="/" aria-label={site.name + " home"}>
    {site.logo.image ? <Image className="brand-logo" src={site.logo.image} alt={site.logo.alt} width={326} height={324} sizes="40px"/> : <BrandMark />}
    <span>{site.name}</span>
  </a>;
}

