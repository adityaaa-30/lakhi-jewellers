"use client";
import { Search, X } from "lucide-react";

export function SearchBar({ value, onChange, id = "directory-search" }: { value: string; onChange: (value: string) => void; id?: string }) {
  return <form className="search-bar" role="search" onSubmit={(event) => {
    event.preventDefault();
    document.getElementById("directory")?.scrollIntoView({ behavior: "smooth" });
  }}>
    <Search size={21} aria-hidden="true" className="search-icon"/>
    <label className="sr-only" htmlFor={id}>Search by salon name or location</label>
    <input id={id} type="search" value={value} onChange={(event) => onChange(event.target.value)}
      placeholder="Search name or location" autoComplete="off"/>
    {value && <button type="button" className="clear-search" aria-label="Clear search" onClick={() => onChange("")}><X size={16}/></button>}
    <button className="search-submit" type="submit">Search</button>
  </form>;
}

