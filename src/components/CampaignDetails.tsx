import type { CSSProperties } from "react";
import { ShoppingBag, Compass, Sparkles, FileText } from "lucide-react";
import { campaign } from "@/config/campaign";

const stepIcons = [ShoppingBag, Compass, Sparkles];

export function CampaignDetails() {
  return <section className="campaign-details" aria-labelledby="offer-steps-title">
    <div className="eyebrow"><span className="eyebrow-line"/> {campaign.identity}</div>
    <h2 id="offer-steps-title" data-scroll-reveal>{campaign.stepsHeading}</h2>
    <p className="campaign-intro" data-scroll-reveal="fade" style={{ "--reveal-delay": "60ms" } as CSSProperties}>Three simple steps to your exclusive beauty experience.</p>
    <div className="guide-steps campaign-steps">
      {campaign.steps.map((step, index) => {
        const Icon = stepIcons[index] ?? Sparkles;
        return <article className="campaign-step" data-scroll-reveal style={{ "--reveal-delay": `${index * 100}ms` } as CSSProperties} key={step.title}>
          <div className="step-icon"><Icon size={20} aria-hidden="true"/></div>
          <div className="step-copy"><span className="step-number">Step {String(index + 1).padStart(2, "0")}</span>
            <h3>{step.title}</h3><p>{step.description}</p></div>
        </article>;
      })}
    </div>
    <div className="campaign-information">
      <section className="campaign-info-block" data-scroll-reveal style={{ "--reveal-delay": "80ms" } as CSSProperties}>
        <h3><FileText size={20} aria-hidden="true"/>{campaign.termsHeading}</h3>
        <ol>{campaign.terms.map((term) => <li key={term}>{term}</li>)}</ol>
      </section>
    </div>
  </section>;
}

