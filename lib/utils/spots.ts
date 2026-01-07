import { Spot } from "@/lib/types";

type SpotFilters = {
  search?: string;
  openNow?: string;
  price?: string;
  noise?: string;
  wifi?: string;
  outlets?: string;
  crowd?: string;
  bestTime?: string;
  sort?: string;
};

export function filterSpots(spots: Spot[], filters: SpotFilters) {
  let results = [...spots];
  const search = filters.search?.toLowerCase();

  if (search) {
    results = results.filter((spot) =>
      [
        spot.name,
        spot.address,
        spot.category,
        ...spot.vibeTags,
        ...spot.features
      ]
        .join(" ")
        .toLowerCase()
        .includes(search)
    );
  }

  if (filters.openNow === "true") {
    results = results.filter((spot) => spot.openNow);
  }

  if (filters.price) {
    results = results.filter((spot) => spot.priceLevel === filters.price);
  }

  if (filters.noise) {
    results = results.filter((spot) => spot.noiseLevel === filters.noise);
  }

  if (filters.wifi) {
    results = results.filter((spot) => spot.wifiQuality === filters.wifi);
  }

  if (filters.outlets) {
    results = results.filter((spot) => spot.powerOutlets === filters.outlets);
  }

  if (filters.crowd) {
    results = results.filter((spot) => spot.crowdLevel === filters.crowd);
  }

  if (filters.bestTime) {
    results = results.filter((spot) => spot.bestTimeOfDay === filters.bestTime);
  }

  if (filters.sort === "rating") {
    results.sort((a, b) => b.rating - a.rating);
  }

  if (filters.sort === "creativeScore") {
    results.sort((a, b) => b.creativeScore - a.creativeScore);
  }

  if (filters.sort === "distance") {
    results.sort((a, b) => a.geo.lat - b.geo.lat);
  }

  return results;
}

export function getWhyYoullLikeIt(spot: Spot) {
  return `Perfect for ${spot.vibeTags[0].toLowerCase()} creators who love ${spot.lighting.toLowerCase()} light, ${spot.wifiQuality.toLowerCase()} wifi, and ${spot.powerOutlets.toLowerCase()} outlets.`;
}
