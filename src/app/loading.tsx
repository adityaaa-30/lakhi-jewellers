import { CampaignDetails } from "@/components/CampaignDetails";
import { CampaignBanner } from "@/components/CampaignBanner";

function LoadingCard() {
  return <article className="business-card loading-card" aria-hidden="true">
    <div className="card-content">
      <div className="skeleton-block loading-card-title" />
      <div className="skeleton-block loading-card-offer" />
      <div className="skeleton-block loading-card-detail" />
      <div className="skeleton-block loading-card-detail loading-card-detail-short" />
      <div className="loading-card-actions"><span className="skeleton-block"/><span className="skeleton-block"/></div>
    </div>
  </article>;
}

export default function Loading() {
  return <div className="loading-page" aria-busy="true">
    <header className="site-header loading-header" aria-hidden="true">
      <div className="header-inner page-shell">
        <div className="loading-brand"><span className="skeleton-block loading-brand-mark"/><span className="skeleton-block loading-brand-name"/></div>
        <div className="loading-nav"><span className="skeleton-block"/><span className="skeleton-block"/></div>
      </div>
    </header>
    <main className="page-shell loading-main">
      <div className="hero-campaign">
        <section className="hero loading-hero" aria-hidden="true">
          <div className="hero-copy">
            <span className="skeleton-block loading-eyebrow"/>
            <div className="loading-headline"><span className="skeleton-block"/><span className="skeleton-block"/></div>
            <span className="skeleton-block loading-support"/>
            <span className="skeleton-block loading-description"/>
            <span className="skeleton-block loading-description loading-description-short"/>
            <span className="skeleton-block loading-search"/>
            <span className="skeleton-block loading-count"/>
          </div>
          <div className="hero-art loading-art"><span className="skeleton-block loading-art-surface"/></div>
        </section>
        <CampaignBanner />
      </div>
      <section className="directory-section" aria-label="Salon listings loading" aria-hidden="true">
        <div className="loading-mobile-tools"><span className="skeleton-block loading-search"/><div><span className="skeleton-block"/><span className="skeleton-block loading-sort"/></div></div>
        <div className="loading-directory-summary"><span className="skeleton-block"/><span className="skeleton-block loading-sort"/></div>
        <div className="business-grid loading-business-grid"><LoadingCard/><LoadingCard/><LoadingCard/></div>
      </section>
      <span className="sr-only" role="status">Loading salon directory</span>
      <CampaignDetails />
    </main>
  </div>;
}
