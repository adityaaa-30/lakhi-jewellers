import { Brand } from "./Brand";
import { site } from "@/config/site";
import { Search, Phone, Navigation } from "lucide-react";

export function Footer({ count }: { count: number }) {
  return <footer className="site-footer" id="how-it-works">
    <div className="page-shell footer-inner">
      <section className="how-section" aria-labelledby="how-title">
        <div className="eyebrow"><span className="eyebrow-line"/> A simple guide</div>
        <h2 id="how-title">How it works</h2>
        <div className="guide-steps">
          <div><Search size={20}/><span><strong>Discover</strong>Search by name or area and choose a category.</span></div>
          <div><Phone size={20}/><span><strong>Connect</strong>Call a listed business directly from its card.</span></div>
          <div><Navigation size={20}/><span><strong>Visit</strong>Open directions to its location in Google Maps.</span></div>
        </div>
      </section>
      <div className="footer-bottom">
        <div><Brand/></div>
        <div className="footer-meta">
          {site.contactEmail && <a href={"mailto:" + site.contactEmail}>Contact</a>}
          {site.socialLinks.map((link) => <a key={link.label} href={link.url}>{link.label}</a>)}
          <span>{count} businesses listed</span><span>© {new Date().getFullYear()} {site.name}</span>
        </div>
      </div>
    </div>
  </footer>;
}

