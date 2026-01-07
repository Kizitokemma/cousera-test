"use client";

import { cn } from "@/lib/utils/cn";

const quickFilters = [
  { label: "Open now", key: "openNow", value: "true" },
  { label: "Quiet", key: "noise", value: "Quiet" },
  { label: "Power outlets", key: "outlets", value: "Plenty" },
  { label: "Budget", key: "price", value: "$" },
  { label: "Late-night", key: "bestTime", value: "Late night" },
  { label: "Top creative", key: "sort", value: "creativeScore" }
];

const selectFilters = [
  { key: "price", label: "Price", options: ["$", "$$", "$$$", "₦", "₦₦"] },
  { key: "noise", label: "Noise", options: ["Quiet", "Low", "Moderate", "Lively"] },
  { key: "wifi", label: "WiFi", options: ["Excellent", "Good", "Fair"] },
  { key: "outlets", label: "Outlets", options: ["Plenty", "Some", "Limited"] },
  { key: "crowd", label: "Crowd", options: ["Low", "Medium", "High"] },
  { key: "bestTime", label: "Best time", options: ["Morning", "Afternoon", "Golden hour", "Late night"] },
  { key: "sort", label: "Sort", options: ["distance", "rating", "creativeScore"] }
];

export function SearchFilters({
  search,
  onSearch,
  filters,
  onFilterChange
}: {
  search: string;
  onSearch: (value: string) => void;
  filters: Record<string, string>;
  onFilterChange: (key: string, value: string) => void;
}) {
  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-frost bg-white px-4 py-3 shadow-soft">
        <label className="sr-only" htmlFor="search">
          Search spots
        </label>
        <input
          id="search"
          value={search}
          onChange={(event) => onSearch(event.target.value)}
          placeholder="Where are you going to chill?"
          className="w-full bg-transparent text-sm text-ink placeholder:text-slate-400 focus:outline-none"
        />
      </div>
      <div className="flex flex-wrap gap-2">
        {quickFilters.map((filter) => {
          const active = filters[filter.key] === filter.value;
          return (
            <button
              key={filter.label}
              type="button"
              onClick={() =>
                onFilterChange(filter.key, active ? "" : filter.value)
              }
              className={cn(
                "rounded-full border border-frost px-4 py-2 text-xs font-semibold transition",
                active
                  ? "border-electric bg-electric/10 text-electric"
                  : "text-slate-500 hover:text-ink"
              )}
            >
              {filter.label}
            </button>
          );
        })}
      </div>
      <div className="grid gap-3 md:grid-cols-3">
        {selectFilters.map((filter) => (
          <label key={filter.key} className="text-xs text-slate-500">
            {filter.label}
            <select
              value={filters[filter.key] ?? ""}
              onChange={(event) => onFilterChange(filter.key, event.target.value)}
              className="mt-1 w-full rounded-full border border-frost bg-white px-3 py-2 text-sm text-ink"
            >
              <option value="">Any</option>
              {filter.options.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>
        ))}
      </div>
    </div>
  );
}
