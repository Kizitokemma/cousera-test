"use client";

import Image from "next/image";
import { useParams, useSearchParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Spot } from "@/lib/types";
import { getWhyYoullLikeIt } from "@/lib/utils/spots";
import { useAppStore } from "@/store/useAppStore";
import { cn } from "@/lib/utils/cn";

async function fetchSpot(id: string) {
  const response = await fetch(`/api/spots/${id}`);
  if (!response.ok) {
    throw new Error("Failed to fetch spot");
  }
  return response.json() as Promise<{ spot: Spot }>;
}

export default function SpotDetailsPage() {
  const params = useParams<{ id: string }>();
  const searchParams = useSearchParams();
  const shareRef = searchParams.get("ref") === "share";
  const { data, isLoading } = useQuery({
    queryKey: ["spot", params.id],
    queryFn: () => fetchSpot(params.id)
  });

  const spot = data?.spot;
  const toggleFavorite = useAppStore((state) => state.toggleFavorite);
  const favorites = useAppStore((state) => state.favorites);
  const collections = useAppStore((state) => state.collections);
  const addToCollection = useAppStore((state) => state.addToCollection);
  const addReview = useAppStore((state) => state.addReview);
  const editReview = useAppStore((state) => state.editReview);
  const deleteReview = useAppStore((state) => state.deleteReview);
  const reviews = useAppStore((state) => state.reviews);

  const [note, setNote] = useState("");
  const [rating, setRating] = useState(5);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [shareUrl, setShareUrl] = useState("");
  const [copied, setCopied] = useState(false);

  const spotReviews = useMemo(
    () => reviews.filter((review) => review.spotId === params.id),
    [reviews, params.id]
  );

  useEffect(() => {
    if (!spot) return;
    setShareUrl(`${window.location.origin}/spot/${spot.id}?ref=share`);
  }, [spot]);

  if (isLoading || !spot) {
    return (
      <main className="mx-auto max-w-4xl px-4 py-10">
        <Card>Loading spot details...</Card>
      </main>
    );
  }

  const handleReview = () => {
    if (!note.trim()) return;
    if (editingId) {
      editReview({
        id: editingId,
        spotId: spot.id,
        name: "You",
        rating,
        note,
        createdAt: new Date().toISOString()
      });
    } else {
      addReview({
        id: `review-${Date.now()}`,
        spotId: spot.id,
        name: "You",
        rating,
        note,
        createdAt: new Date().toISOString()
      });
    }
    setNote("");
    setRating(5);
    setEditingId(null);
  };

  return (
    <main className="mx-auto flex w-full max-w-5xl flex-col gap-8 px-4 pb-24 pt-6 md:px-8">
      {shareRef && (
        <Card className="border-electric bg-electric/5">
          <p className="text-sm text-ink">
            Shared by a friend — tap Save to add this spot to your list.
          </p>
        </Card>
      )}
      <div className="grid gap-6 md:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-4">
          <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2">
            {spot.images.map((image, index) => (
              <div
                key={image}
                className="relative h-64 min-w-[80%] snap-center overflow-hidden rounded-2xl md:min-w-[60%]"
              >
                <Image src={image} alt={`${spot.name} ${index + 1}`} fill className="object-cover" />
              </div>
            ))}
          </div>
          <p className="text-xs text-slate-400">Swipe for more photos</p>
        </div>
        <div className="space-y-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
              {spot.category}
            </p>
            <h1 className="text-3xl font-semibold text-ink">{spot.name}</h1>
            <p className="mt-2 text-sm text-slate-500">{spot.address}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Badge className="bg-electric/10 text-electric">{spot.priceLevel}</Badge>
            <Badge>{spot.openNow ? "Open now" : "Closed"}</Badge>
            <Badge className="bg-coral/10 text-coral">{spot.noiseLevel}</Badge>
            <Badge className="bg-lime/10 text-lime-600">WiFi {spot.wifiQuality}</Badge>
            <Badge>Outlets {spot.powerOutlets}</Badge>
          </div>
          <Card>
            <h2 className="text-lg font-semibold text-ink">Why you&apos;ll like this</h2>
            <p className="mt-2 text-sm text-slate-500">{getWhyYoullLikeIt(spot)}</p>
          </Card>
          <div className="flex flex-wrap gap-2">
            {spot.vibeTags.map((tag) => (
              <Badge key={tag}>{tag}</Badge>
            ))}
          </div>
          <div className="flex flex-wrap gap-3">
            <Button onClick={() => toggleFavorite(spot.id)} className="bg-coral">
              {favorites.includes(spot.id) ? "Saved" : "Save"}
            </Button>
            <Link
              href={`/plan?spot=${spot.id}`}
              className="inline-flex items-center justify-center rounded-full border border-frost px-5 py-2 text-sm font-semibold text-slate-500 transition hover:text-ink"
            >
              Reserve / Plan
            </Link>
            <Link
              href={`https://maps.google.com/?q=${encodeURIComponent(spot.address)}`}
              className="inline-flex items-center justify-center rounded-full border border-frost px-5 py-2 text-sm font-semibold text-slate-500 transition hover:text-ink"
            >
              Get directions
            </Link>
            <Link
              href={`/spot/${spot.id}?ref=share`}
              className="inline-flex items-center justify-center rounded-full border border-frost px-5 py-2 text-sm font-semibold text-slate-500 transition hover:text-ink"
            >
              Share
            </Link>
          </div>
        </div>
      </div>

      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold text-ink">Reviews</h2>
          <span className="text-xs text-slate-400">{spotReviews.length} reviews</span>
        </div>
        <Card className="space-y-3">
          <div className="flex items-center gap-3">
            {[1, 2, 3, 4, 5].map((value) => (
              <button
                key={value}
                type="button"
                onClick={() => setRating(value)}
                className={cn(
                  "text-lg",
                  rating >= value ? "text-electric" : "text-slate-300"
                )}
                aria-label={`Rate ${value} stars`}
              >
                ★
              </button>
            ))}
          </div>
          <textarea
            value={note}
            onChange={(event) => setNote(event.target.value)}
            placeholder="Share your thoughts (mock review)."
            className="min-h-[90px] w-full rounded-2xl border border-frost p-3 text-sm focus:outline-none focus:ring-2 focus:ring-electric/40"
          />
          <Button onClick={handleReview}>{editingId ? "Save" : "Add review"}</Button>
        </Card>
        <div className="grid gap-4">
          {spotReviews.length === 0 && (
            <Card className="text-sm text-slate-500">No reviews yet.</Card>
          )}
          {spotReviews.map((review) => (
            <Card key={review.id}>
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold text-ink">{review.name}</p>
                <p className="text-xs text-slate-400">{review.rating} ★</p>
              </div>
              <p className="mt-2 text-sm text-slate-500">{review.note}</p>
              {review.name === "You" && (
                <div className="mt-3 flex gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setEditingId(review.id);
                      setNote(review.note);
                      setRating(review.rating);
                    }}
                    className="text-xs font-semibold text-electric"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteReview(review.id)}
                    className="text-xs font-semibold text-coral"
                  >
                    Delete
                  </button>
                </div>
              )}
            </Card>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-ink">Save to a collection</h2>
        <Card className="space-y-3">
          <p className="text-sm text-slate-500">
            Organize this spot by your creative mission.
          </p>
          <div className="flex flex-wrap gap-2">
            {collections.map((collection) => (
              <button
                key={collection.id}
                type="button"
                onClick={() => addToCollection(collection.id, spot.id)}
                className="rounded-full border border-frost px-4 py-2 text-xs font-semibold text-slate-500 transition hover:text-ink"
              >
                {collection.name}
              </button>
            ))}
          </div>
        </Card>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-ink">Share this spot</h2>
        <Card className="space-y-3">
          <p className="text-sm text-slate-500">
            Share this ChillRide location with friends.
          </p>
          <div className="flex flex-col gap-3 md:flex-row md:items-center">
            <input
              value={shareUrl}
              readOnly
              className="w-full rounded-full border border-frost px-4 py-2 text-sm text-slate-500"
              aria-label="Share link"
            />
            <Button
              type="button"
              onClick={async () => {
                if (!shareUrl) return;
                await navigator.clipboard.writeText(shareUrl);
                setCopied(true);
                setTimeout(() => setCopied(false), 2000);
              }}
            >
              {copied ? "Copied" : "Copy link"}
            </Button>
          </div>
        </Card>
      </section>

      <div className="fixed bottom-24 left-0 right-0 z-40 mx-auto flex w-full max-w-3xl items-center justify-between gap-3 rounded-2xl border border-frost bg-white/90 px-4 py-3 shadow-soft backdrop-blur md:hidden">
        <button
          type="button"
          onClick={() => toggleFavorite(spot.id)}
          className="rounded-full border border-frost px-4 py-2 text-xs font-semibold text-slate-500"
        >
          {favorites.includes(spot.id) ? "Saved" : "Save"}
        </button>
        <Link
          href={`/plan?spot=${spot.id}`}
          className="flex-1 rounded-full bg-electric px-4 py-2 text-center text-xs font-semibold text-white shadow-soft"
        >
          Reserve / Plan
        </Link>
        <Link
          href={`/spot/${spot.id}?ref=share`}
          className="rounded-full border border-frost px-4 py-2 text-xs font-semibold text-slate-500"
        >
          Share
        </Link>
      </div>
    </main>
  );
}
