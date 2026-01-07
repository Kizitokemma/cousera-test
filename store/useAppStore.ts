import { create } from "zustand";
import { persist } from "zustand/middleware";
import { Plan, Review } from "@/lib/types";

export type Collection = {
  id: string;
  name: string;
  spotIds: string[];
};

type Onboarding = {
  interests: string[];
  vibes: string[];
  city: string;
};

type AppState = {
  favorites: string[];
  collections: Collection[];
  reviews: Review[];
  plans: Plan[];
  onboarding: Onboarding;
  toggleFavorite: (spotId: string) => void;
  addToCollection: (collectionId: string, spotId: string) => void;
  addCollection: (name: string) => void;
  setOnboarding: (onboarding: Partial<Onboarding>) => void;
  addReview: (review: Review) => void;
  editReview: (review: Review) => void;
  deleteReview: (reviewId: string) => void;
  addPlan: (plan: Plan) => void;
};

const defaultCollections: Collection[] = [
  { id: "collection-1", name: "Shoot locations", spotIds: [] },
  { id: "collection-2", name: "Late-night writing", spotIds: [] },
  { id: "collection-3", name: "Client meetings", spotIds: [] }
];

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      favorites: [],
      collections: defaultCollections,
      reviews: [],
      plans: [],
      onboarding: { interests: [], vibes: [], city: "Lagos" },
      toggleFavorite: (spotId) =>
        set((state) => ({
          favorites: state.favorites.includes(spotId)
            ? state.favorites.filter((id) => id !== spotId)
            : [...state.favorites, spotId]
        })),
      addToCollection: (collectionId, spotId) =>
        set((state) => ({
          collections: state.collections.map((collection) =>
            collection.id === collectionId
              ? {
                  ...collection,
                  spotIds: collection.spotIds.includes(spotId)
                    ? collection.spotIds
                    : [...collection.spotIds, spotId]
                }
              : collection
          )
        })),
      addCollection: (name) =>
        set((state) => ({
          collections: [
            ...state.collections,
            {
              id: `collection-${state.collections.length + 1}`,
              name,
              spotIds: []
            }
          ]
        })),
      setOnboarding: (onboarding) =>
        set((state) => ({ onboarding: { ...state.onboarding, ...onboarding } })),
      addReview: (review) =>
        set((state) => ({ reviews: [review, ...state.reviews] })),
      editReview: (review) =>
        set((state) => ({
          reviews: state.reviews.map((item) =>
            item.id === review.id ? review : item
          )
        })),
      deleteReview: (reviewId) =>
        set((state) => ({
          reviews: state.reviews.filter((review) => review.id !== reviewId)
        })),
      addPlan: (plan) => set((state) => ({ plans: [plan, ...state.plans] }))
    }),
    { name: "chillride-storage" }
  )
);
