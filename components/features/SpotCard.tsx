import Image from "next/image";
import Link from "next/link";
import { Spot } from "@/lib/types";
import { Badge } from "@/components/ui/badge";
import { useAppStore } from "@/store/useAppStore";
import { cn } from "@/lib/utils/cn";

export function SpotCard({ spot }: { spot: Spot }) {
  const toggleFavorite = useAppStore((state) => state.toggleFavorite);
  const favorites = useAppStore((state) => state.favorites);
  const isFavorite = favorites.includes(spot.id);

  return (
    <div className="flex flex-col gap-4 rounded-2xl border border-frost bg-white p-4 shadow-soft transition hover:-translate-y-1 hover:shadow-lift">
      <div className="relative h-44 w-full overflow-hidden rounded-2xl">
        <Image src={spot.images[0]} alt={spot.name} fill className="object-cover" />
        <div className="absolute right-3 top-3">
          <button
            type="button"
            aria-label={isFavorite ? "Remove from favorites" : "Save spot"}
            onClick={() => toggleFavorite(spot.id)}
            className={cn(
              "rounded-full bg-white/90 px-3 py-1 text-xs font-semibold shadow-soft",
              isFavorite ? "text-coral" : "text-slate-600"
            )}
          >
            {isFavorite ? "Saved" : "Save"}
          </button>
        </div>
      </div>
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-ink">{spot.name}</h3>
          <span className="text-sm font-semibold text-slate-500">
            {spot.rating} ★
          </span>
        </div>
        <p className="text-sm text-slate-500">
          {spot.category} • {spot.address}
        </p>
        <div className="flex flex-wrap gap-2">
          {spot.vibeTags.map((tag) => (
            <Badge key={tag}>{tag}</Badge>
          ))}
        </div>
      </div>
      <div className="flex items-center justify-between">
        <div className="text-xs text-slate-500">
          {spot.openNow ? "Open now" : "Closed"} • {spot.priceLevel}
        </div>
        <Link
          href={`/spot/${spot.id}`}
          className="inline-flex items-center justify-center rounded-full bg-electric px-4 py-2 text-xs font-semibold text-white shadow-soft transition hover:-translate-y-0.5"
        >
          View
        </Link>
      </div>
    </div>
  );
}
