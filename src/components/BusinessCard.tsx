import Image from "next/image";
import type { CSSProperties } from "react";
import { MapPin, Phone, Navigation, Clock } from "lucide-react";
import { campaign } from "@/config/campaign";
import { directionsUrl } from "@/lib/directory";
import type { Business } from "@/types/business";

export function BusinessCard({ business, distanceKm, revealDelay = 0 }: { business: Business; distanceKm?: number; revealDelay?: number }) {
  const directions = directionsUrl(business);
  return <article className="business-card" data-scroll-reveal style={{ "--reveal-delay": `${revealDelay}ms` } as CSSProperties}>
    <div className="card-content">
      {business.image ? <div className="card-heading">
        <div className="card-image"><Image src={business.image} alt={`${business.name} salon`} width={120} height={120} sizes="76px"/></div>
        <h3>{business.name}</h3>
      </div> : <h3>{business.name}</h3>}
      <div className="partner-offer">
        <strong>{campaign.availabilityLabel}</strong>
        {business.eligibleServices?.length ? <p>Eligible services · {business.eligibleServices.join(", ")}</p> : null}
        {business.partnerDescription && <p>{business.partnerDescription}</p>}
      </div>
      {distanceKm !== undefined && <p className="card-distance"><MapPin size={15} aria-hidden="true"/>{distanceKm < 0.1 ? "Less than 0.1 km away" : `${distanceKm.toFixed(1)} km away`}</p>}
      <p className="card-detail"><MapPin size={17} aria-hidden="true"/>{business.address}</p>
      {business.phone && <p className="card-detail"><Phone size={17} aria-hidden="true"/>{business.phone}</p>}
      {business.openingHours && <p className="card-detail"><Clock size={17} aria-hidden="true"/>{business.openingHours}</p>}
      {business.description && <p className="card-description">{business.description}</p>}
      {(business.phone || directions) && <div className="card-actions">
        {business.phone && <a href={"tel:" + business.phone.replace(/[^+\d]/g, "")}><Phone size={16}/>Call now</a>}
        {directions && <a href={directions} target="_blank" rel="noopener noreferrer"><Navigation size={16}/>Get directions</a>}
      </div>}
    </div>
  </article>;
}

