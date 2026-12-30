"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { site } from "@/config/site";
import { distanceInKm, selectBusinesses, sortBusinessesByDistance, type Coordinates, type SortOrder } from "@/lib/directory";
import type { Business } from "@/types/business";
import { HeroSection } from "./HeroSection";
import { SortControl } from "./SortControl";
import { BusinessGrid } from "./BusinessGrid";
import { EmptyState } from "./EmptyState";
import { CampaignBanner } from "./CampaignBanner";
import { CampaignDetails } from "./CampaignDetails";
import { SearchBar } from "./SearchBar";

export function Directory({ businesses }: { businesses: Business[] }) {
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<SortOrder>(site.defaultSort);
  const [sortSelected, setSortSelected] = useState(false);
  const [visibleCount, setVisibleCount] = useState<number>(site.listingsPerPage);
  const [customerLocation, setCustomerLocation] = useState<Coordinates | null>(null);
  const [locationMessage, setLocationMessage] = useState("");
  const locationRequested = useRef(false);
  const motionRootRef = useRef<HTMLDivElement>(null);
  const [expanded, setExpanded] = useState(false);
  const distances = useMemo(() => {
    const map = new Map<string, number>();
    if (customerLocation) {
      for (const business of businesses) {
        if (business.coordinates) map.set(business.id, distanceInKm(customerLocation, business.coordinates));
      }
    }
    return map;
  }, [businesses, customerLocation]);
  // Apply the requested name sort first, then use distance unless the customer chose a sort order.
  const results = useMemo(() => {
    const matches = selectBusinesses(businesses, query, "all", sort);
    if (!customerLocation || sortSelected) return matches;
    return sortBusinessesByDistance(matches, distances);
  }, [businesses, customerLocation, distances, query, sort, sortSelected]);
  const hasFilters = Boolean(query.trim());
  const hasDistanceData = distances.size > 0;
  const nearestMode = Boolean(customerLocation && hasDistanceData && !sortSelected && !hasFilters);
  const visibleBusinesses = hasFilters ? results : nearestMode ? results.slice(0, expanded ? results.length : 3) : results.slice(0, visibleCount);
  useEffect(() => {
    const root = motionRootRef.current;
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;

    let observer: IntersectionObserver;
    let additions: MutationObserver | undefined;
    try {
      observer = new IntersectionObserver((entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("is-revealed");
          observer.unobserve(entry.target);
        }
      }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });

      const observeNewTargets = (container: ParentNode) => {
        const observe = (target: Element) => {
          if (target.classList.contains("is-revealed")) return;
          target.classList.add("reveal-observed");
          observer.observe(target);
        };
        if (container instanceof Element && container.matches("[data-scroll-reveal]")) observe(container);
        container.querySelectorAll("[data-scroll-reveal]:not(.is-revealed)").forEach(observe);
      };
      observeNewTargets(root);
      if ("MutationObserver" in window) {
        additions = new MutationObserver((records) => {
          for (const record of records) {
            record.removedNodes.forEach((node) => {
              if (!(node instanceof Element) || root.contains(node)) return;
              if (node.matches("[data-scroll-reveal]")) {
                observer.unobserve(node);
                node.classList.remove("reveal-observed");
              }
              node.querySelectorAll("[data-scroll-reveal]").forEach((target) => {
                observer.unobserve(target);
                target.classList.remove("reveal-observed");
              });
            });
            record.addedNodes.forEach((node) => {
              if (node instanceof Element) observeNewTargets(node);
            });
          }
        });
        additions.observe(root, { childList: true, subtree: true });
      }
      document.documentElement.classList.add("landing-motion-ready");
      return () => {
        observer.disconnect();
        additions?.disconnect();
        document.documentElement.classList.remove("landing-motion-ready");
      };
    } catch {
      document.documentElement.classList.remove("landing-motion-ready");
    }
  }, []);
  useEffect(() => {
    if (locationRequested.current) return;
    locationRequested.current = true;
    if (!navigator.geolocation) return;
    setLocationMessage("Finding nearby salons…");
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        setCustomerLocation({ lat: coords.latitude, lng: coords.longitude });
        setSortSelected(false);
        setExpanded(false);
        setLocationMessage("");
      },
      () => setLocationMessage("Location permission was not granted. Showing the full directory."),
      { enableHighAccuracy: false, timeout: 10000, maximumAge: 300000 },
    );
  }, []);
  function chooseSort(value: SortOrder) {
    setSort(value);
    setSortSelected(true);
    setExpanded(false);
    setVisibleCount(site.listingsPerPage);
  }
  function updateQuery(value: string) {
    setQuery(value);
    setExpanded(false);
    setVisibleCount(site.listingsPerPage);
  }
  function clearFilters() { updateQuery(""); }
  function explorePartners() {
    clearFilters();
    document.getElementById("directory")?.scrollIntoView({ behavior: "smooth" });
  }
  return <div className="landing-motion-root" ref={motionRootRef}>
    <div className="hero-campaign">
      <HeroSection count={businesses.length} query={query} onQuery={updateQuery}/>
      <CampaignBanner onExplore={explorePartners}/>
    </div>
    <section id="directory" className="directory-section" aria-label="Salon listings">
      <div className="mobile-directory-tools">
        <SearchBar value={query} onChange={updateQuery} id="mobile-directory-search"/>
        <div className="directory-summary">
          <p role="status" aria-live="polite">{query.trim() ? `${results.length} matching salons` : `${businesses.length} salons listed`}</p>
          <SortControl value={sort} onChange={chooseSort}/>
        </div>
      </div>
      <div className="desktop-directory-summary">
        <p role="status" aria-live="polite">{query.trim() ? `${results.length} matching salons` : `${businesses.length} salons listed`}</p>
        <SortControl value={sort} onChange={chooseSort}/>
      </div>
      {locationMessage && <p className="location-message" role="status">{locationMessage}</p>}
      {customerLocation && !hasDistanceData && <p className="location-message" role="status">Add verified map coordinates to salon listings to calculate distances. Showing the full directory.</p>}
      {nearestMode && <div className="nearest-heading"><h2>Nearest Partner Salons</h2><p>Top 3 salons closest to your location</p></div>}
      {customerLocation && hasDistanceData && distances.size < businesses.length && <p className="location-message">Distance is shown where verified salon coordinates are available.</p>}
      {results.length ? <>
        <BusinessGrid businesses={visibleBusinesses} distances={distances}/>
        {!hasFilters && <div className={`listing-controls${nearestMode ? " nearest-controls" : ""}`}>
          <p>{nearestMode ? `Showing ${visibleBusinesses.length} of ${results.length} salons` : `Showing ${visibleBusinesses.length} of ${results.length} listings`}</p>
          {nearestMode && results.length > 3 && <button type="button" className="see-more nearest-toggle" aria-expanded={expanded} aria-controls="salon-results" onClick={() => setExpanded((open) => !open)}>{expanded ? "Show Less" : "See More Salons"}</button>}
          {!nearestMode && visibleCount < results.length && <button type="button" className="see-more"
            onClick={() => setVisibleCount((count) => count + site.listingsPerPage)}>See more</button>}
        </div>}
      </> : <EmptyState hasFilters={hasFilters} onClear={clearFilters}/>}
    </section>
    <CampaignDetails/>
  </div>;
}

