"use client";

import { useQuery } from "@tanstack/react-query";
import { Card } from "@/components/ui/card";
import { useAppStore } from "@/store/useAppStore";
import { Spot } from "@/lib/types";
import { SpotCard } from "@/components/features/SpotCard";
import { Button } from "@/components/ui/button";
import { useState } from "react";

async function fetchSpots() {
  const response = await fetch("/api/spots");
  return response.json() as Promise<{ spots: Spot[] }>;
}

export default function SavedPage() {
  const { data } = useQuery({ queryKey: ["spots"], queryFn: fetchSpots });
  const favorites = useAppStore((state) => state.favorites);
  const collections = useAppStore((state) => state.collections);
  const addCollection = useAppStore((state) => state.addCollection);
  const [newCollection, setNewCollection] = useState("");

  const spots = data?.spots ?? [];
  const savedSpots = spots.filter((spot) => favorites.includes(spot.id));

  return (
    <main className="mx-auto flex w-full max-w-5xl flex-col gap-8 px-4 pb-24 pt-6 md:px-8">
      <header>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
          Saved
        </p>
        <h1 className="mt-2 text-3xl font-semibold text-ink">
          Your collections & favorites.
        </h1>
      </header>

      <Card>
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-lg font-semibold text-ink">Collections</h2>
            <p className="text-sm text-slate-500">
              Curate mood-based lists for every creative mission.
            </p>
          </div>
          <div className="flex gap-2">
            <input
              value={newCollection}
              onChange={(event) => setNewCollection(event.target.value)}
              placeholder="New collection"
              className="rounded-full border border-frost px-4 py-2 text-sm focus:outline-none"
            />
            <Button
              type="button"
              onClick={() => {
                if (!newCollection.trim()) return;
                addCollection(newCollection);
                setNewCollection("");
              }}
            >
              Add
            </Button>
          </div>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {collections.map((collection) => (
            <Card key={collection.id} className="border-dashed">
              <h3 className="text-sm font-semibold text-ink">{collection.name}</h3>
              <p className="mt-2 text-xs text-slate-500">
                {collection.spotIds.length} spots saved
              </p>
              <div className="mt-3 space-y-1 text-xs text-slate-400">
                {collection.spotIds.length === 0 && (
                  <p>Add spots from any detail page.</p>
                )}
                {collection.spotIds.slice(0, 2).map((spotId) => (
                  <p key={spotId}>
                    {spots.find((spot) => spot.id === spotId)?.name ?? spotId}
                  </p>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </Card>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-ink">Favorites</h2>
        {savedSpots.length === 0 ? (
          <Card className="text-sm text-slate-500">
            No favorites yet. Save a spot to see it here.
          </Card>
        ) : (
          <div className="grid gap-6 md:grid-cols-2">
            {savedSpots.map((spot) => (
              <SpotCard key={spot.id} spot={spot} />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
