import { Spot } from "@/lib/types";
import { Badge } from "@/components/ui/badge";

export function MapPlaceholder({ spots }: { spots: Spot[] }) {
  return (
    <div className="relative h-[420px] w-full overflow-hidden rounded-2xl border border-frost bg-gradient-to-br from-cloud via-white to-frost shadow-soft">
      <div className="absolute inset-0 opacity-50">
        <div className="absolute left-10 top-16 h-24 w-24 rounded-full bg-electric/15 blur-2xl" />
        <div className="absolute right-12 top-24 h-28 w-28 rounded-full bg-coral/20 blur-2xl" />
        <div className="absolute bottom-10 left-1/2 h-32 w-32 -translate-x-1/2 rounded-full bg-lime/20 blur-2xl" />
      </div>
      <div className="relative z-10 flex h-full flex-col justify-between p-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
            Live map preview
          </p>
          <h3 className="mt-2 text-2xl font-semibold text-ink">
            Map placeholder ready for Mapbox / Google Maps
          </h3>
          <p className="mt-2 text-sm text-slate-500">
            {spots.length} creative spots pinned across the city grid.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {spots.slice(0, 5).map((spot) => (
            <Badge key={spot.id} className="bg-white shadow-soft">
              {spot.name}
            </Badge>
          ))}
        </div>
      </div>
    </div>
  );
}
