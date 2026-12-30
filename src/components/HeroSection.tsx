import { MapPin } from "lucide-react";
import Image from "next/image";
import { site } from "@/config/site";
import { SalonArtwork } from "./SalonArtwork";
import { SearchBar } from "./SearchBar";
import type { CSSProperties } from "react";

type Props = { count: number; query: string; onQuery: (value: string) => void };

export function HeroSection({ count, query, onQuery }: Props) {
  return <section className="hero" aria-labelledby="hero-title">
    <div className="hero-copy">
      <div className="eyebrow hero-brand" aria-label="Lakhi Jewellers" data-load-reveal style={{ "--load-delay": "0ms" } as CSSProperties}>
        <Image src={site.logo.image} alt={site.logo.alt} width={326} height={324} sizes="30px"/>
      </div>
      <h1 id="hero-title" data-load-reveal style={{ "--load-delay": "100ms" } as CSSProperties}>{site.heroHeading} <em>{site.heroHeadingAccent}</em></h1>
      <div className="hero-subtitle" data-load-reveal style={{ "--load-delay": "200ms" } as CSSProperties}>
        <h2>{site.heroSecondaryHeading}</h2>
      </div>
      <SearchBar value={query} onChange={onQuery} id="hero-directory-search"/>
      <div className="listing-count" data-load-reveal style={{ "--load-delay": "390ms" } as CSSProperties}><MapPin size={16} aria-hidden="true"/><span><strong>{count}</strong> {count === 1 ? "business" : "businesses"} listed</span></div>
    </div>
    <div className="hero-art"><SalonArtwork /><span className="art-caption">Interior study <span> / </span> 01</span></div>
  </section>;
}

