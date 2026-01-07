"use client";

import { useQuery } from "@tanstack/react-query";
import { useMemo, useState } from "react";
import { Spot } from "@/lib/types";
import { MapPlaceholder } from "@/components/features/MapPlaceholder";
import { SpotCard } from "@/components/features/SpotCard";
import { SearchFilters } from "@/components/features/SearchFilters";
import { Tabs } from "@/components/ui/tabs";
import { useAppStore } from "@/store/useAppStore";
import { Card } from "@/components/ui/card";
import Link from "next/link";
import { cn } from "@/lib/utils/cn";

async function fetchSpots(query: string) {
  const response = await fetch(`/api/spots?${query}`);
  if (!response.ok) {
    throw new Error("Failed to fetch spots");
  }
  return response.json() as Promise<{ spots: Spot[] }>;
}

export default function HomePage() {
  const [tab, setTab] = useState("Map");
  const [search, setSearch] = useState("");
  const [filters, setFilters] = useState<Record<string, string>>({});
  const onboarding = useAppStore((state) => state.onboarding);

  const query = new URLSearchParams({
    search,
    ...Object.fromEntries(
      Object.entries(filters).filter(([_, value]) => value)
    )
  }).toString();

  const { data, isLoading, isError } = useQuery({
    queryKey: ["spots", query],
    queryFn: () => fetchSpots(query)
  });

  const spots = data?.spots ?? [];
  const forYou = useMemo(() => {
    if (!onboarding.vibes.length) return spots.slice(0, 4);
    return spots
      .filter((spot) =>
        onboarding.vibes.some((vibe) => spot.vibeTags.includes(vibe))
      )
      .slice(0, 4);
  }, [onboarding.vibes, spots]);

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 pb-10 pt-6 md:px-8">
      <header className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
              ChillRide
            </p>
            <h1 className="text-3xl font-semibold text-ink md:text-4xl">
              Discover cool spots for creatives.
            </h1>
          </div>
          <Link
            href="/onboarding"
            className="hidden rounded-full border border-frost px-4 py-2 text-sm font-semibold text-slate-500 transition hover:text-ink md:inline-flex"
          >
            Update preferences
          </Link>
        </div>
        <SearchFilters
          search={search}
          onSearch={setSearch}
          filters={filters}
          onFilterChange={(key, value) =>
            setFilters((prev) => ({ ...prev, [key]: value }))
          }
        />
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Tabs options={["Map", "List"]} value={tab} onChange={setTab} />
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <span className="rounded-full bg-lime/10 px-3 py-1 text-lime-600">
              {spots.length} spots
            </span>
            <span className="rounded-full bg-coral/10 px-3 py-1 text-coral">
              Lagos
            </span>
          </div>
        </div>
      </header>

      {isLoading && (
        <Card className="text-center text-sm text-slate-500">
          Loading chill spots...
        </Card>
      )}
      {isError && (
        <Card className="text-center text-sm text-coral">
          We hit a snag loading spots. Please try again.
        </Card>
      )}

      {!isLoading && !isError && (
        <section className="space-y-6">
          {spots.length === 0 ? (
            <Card className="text-center text-sm text-slate-500">
              No spots match your filters yet. Try adjusting your search.
            </Card>
          ) : tab === "Map" ? (
            <MapPlaceholder spots={spots} />
          ) : (
            <div className="grid gap-6 md:grid-cols-2">
              {spots.map((spot) => (
                <SpotCard key={spot.id} spot={spot} />
              ))}
            </div>
          )}
          <button
            type="button"
            onClick={() => setTab("Map")}
            className={cn(
              "fixed bottom-28 right-6 rounded-full bg-electric px-4 py-3 text-sm font-semibold text-white shadow-lift transition hover:-translate-y-1",
              tab === "Map" ? "hidden" : "flex"
            )}
          >
            Open map
          </button>
        </section>
      )}

      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold text-ink">For you</h2>
          <span className="text-xs text-slate-400">
            Based on your vibes & interests
          </span>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {forYou.map((spot) => (
            <SpotCard key={spot.id} spot={spot} />
          ))}
        </div>
      </section>
    </main>
  );
}
