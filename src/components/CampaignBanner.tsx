"use client";

import { ArrowRight } from "lucide-react";
import { campaign } from "@/config/campaign";

export function CampaignBanner({ onExplore }: { onExplore?: () => void }) {
  const explore = onExplore ?? (() => document.getElementById("directory")?.scrollIntoView({ behavior: "smooth" }));
  return <section className="campaign-banner" aria-labelledby="campaign-title" data-scroll-reveal>
    <div className="campaign-main">
      <h2 id="campaign-title">{campaign.offer}{" "}
        <span className="offer-value">{campaign.offerQualifier} <em>{campaign.offerValue}</em></span>
      </h2>
    </div>
    <button type="button" className="campaign-cta" onClick={explore}>
      {campaign.exploreLabel}<ArrowRight size={17} aria-hidden="true"/>
    </button>
  </section>;
}

