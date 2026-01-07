export type Spot = {
  id: string;
  name: string;
  category: string;
  vibeTags: string[];
  priceLevel: "$" | "$$" | "$$$" | "₦" | "₦₦";
  noiseLevel: "Quiet" | "Low" | "Moderate" | "Lively";
  lighting: "Soft" | "Bright" | "Moody";
  seating: "Solo" | "Group" | "Mixed";
  powerOutlets: "Plenty" | "Some" | "Limited";
  wifiQuality: "Excellent" | "Good" | "Fair";
  crowdLevel: "Low" | "Medium" | "High";
  bestTimeOfDay: string;
  address: string;
  geo: { lat: number; lng: number };
  images: string[];
  rating: number;
  reviewCount: number;
  openNow: boolean;
  hours: string;
  features: string[];
  creativeScore: number;
};

export type Review = {
  id: string;
  spotId: string;
  name: string;
  rating: number;
  note: string;
  createdAt: string;
};

export type Plan = {
  id: string;
  spotId: string;
  time: string;
  purpose: string;
  groupSize: string;
  createdAt: string;
};
