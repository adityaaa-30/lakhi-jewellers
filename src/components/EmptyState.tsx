import { SearchX } from "lucide-react";

export function EmptyState({ hasFilters, onClear }: { hasFilters: boolean; onClear: () => void }) {
  return <div className="empty-state">
    <div className="empty-icon"><SearchX size={29} strokeWidth={1.4} aria-hidden="true"/></div>
    <h3>{hasFilters ? "No matching businesses" : "No listings yet"}</h3>
    <p>{hasFilters ? "Try a different search or clear it to see the full directory." :
      "The directory is ready for its first salon or beauty parlour."}</p>
    {hasFilters && <button type="button" className="reset-button" onClick={onClear}>Clear search</button>}
  </div>;
}

