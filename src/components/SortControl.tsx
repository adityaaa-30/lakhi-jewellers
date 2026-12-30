import { ArrowDownUp, ChevronDown } from "lucide-react";
import type { SortOrder } from "@/lib/directory";

export function SortControl({ value, onChange }: { value: SortOrder; onChange: (value: SortOrder) => void }) {
  return <label className="sort-control">
    <ArrowDownUp size={16} aria-hidden="true"/>
    <span className="sr-only">Sort businesses</span>
    <select value={value} onChange={(event) => onChange(event.target.value as SortOrder)}>
      <option value="asc">A to Z</option><option value="desc">Z to A</option>
    </select>
    <ChevronDown size={14} aria-hidden="true"/>
  </label>;
}

