"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useAppStore } from "@/store/useAppStore";
import Link from "next/link";
import { cn } from "@/lib/utils/cn";

const interests = [
  "Photography",
  "Writing",
  "Music",
  "Design",
  "Film",
  "Coding",
  "Fashion",
  "Art"
];

const vibes = [
  "Quiet",
  "Social",
  "Aesthetic",
  "Nature",
  "Night",
  "Minimal",
  "Afrocentric",
  "Experimental"
];

const cities = ["Lagos", "Nairobi", "Cape Town", "Accra"];

export default function OnboardingPage() {
  const onboarding = useAppStore((state) => state.onboarding);
  const setOnboarding = useAppStore((state) => state.setOnboarding);
  const [selectedInterests, setSelectedInterests] = useState(
    onboarding.interests
  );
  const [selectedVibes, setSelectedVibes] = useState(onboarding.vibes);
  const [city, setCity] = useState(onboarding.city);

  const toggleSelection = (
    value: string,
    current: string[],
    setter: (values: string[]) => void
  ) => {
    setter(
      current.includes(value)
        ? current.filter((item) => item !== value)
        : [...current, value]
    );
  };

  const handleSave = () => {
    setOnboarding({ interests: selectedInterests, vibes: selectedVibes, city });
  };

  return (
    <main className="mx-auto flex w-full max-w-4xl flex-col gap-8 px-4 pb-24 pt-6 md:px-8">
      <header>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
          Welcome to ChillRide
        </p>
        <h1 className="mt-2 text-3xl font-semibold text-ink">
          Let&apos;s tune your creative vibe.
        </h1>
        <p className="mt-2 text-sm text-slate-500">
          Select your interests and the vibe you want for your next chill session.
        </p>
      </header>

      <Card>
        <h2 className="text-lg font-semibold text-ink">Pick your interests</h2>
        <div className="mt-4 flex flex-wrap gap-2">
          {interests.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => toggleSelection(item, selectedInterests, setSelectedInterests)}
              className={cn(
                "rounded-full border px-4 py-2 text-sm font-semibold transition",
                selectedInterests.includes(item)
                  ? "border-electric bg-electric/10 text-electric"
                  : "border-frost text-slate-500 hover:text-ink"
              )}
            >
              {item}
            </button>
          ))}
        </div>
      </Card>

      <Card>
        <h2 className="text-lg font-semibold text-ink">Choose vibe preferences</h2>
        <div className="mt-4 flex flex-wrap gap-2">
          {vibes.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => toggleSelection(item, selectedVibes, setSelectedVibes)}
              className={cn(
                "rounded-full border px-4 py-2 text-sm font-semibold transition",
                selectedVibes.includes(item)
                  ? "border-coral bg-coral/10 text-coral"
                  : "border-frost text-slate-500 hover:text-ink"
              )}
            >
              {item}
            </button>
          ))}
        </div>
      </Card>

      <Card>
        <h2 className="text-lg font-semibold text-ink">Location permission</h2>
        <p className="mt-2 text-sm text-slate-500">
          We&apos;ll use your location to show spots near you. Tap to grant
          permission (mock).
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {cities.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setCity(item)}
              className={cn(
                "rounded-full border px-4 py-2 text-sm font-semibold transition",
                city === item
                  ? "border-lime bg-lime/10 text-lime-600"
                  : "border-frost text-slate-500 hover:text-ink"
              )}
            >
              {item}
            </button>
          ))}
        </div>
      </Card>

      <div className="flex flex-col gap-3 md:flex-row md:items-center">
        <Button onClick={handleSave} className="w-full md:w-auto">
          Save preferences
        </Button>
        <Link
          href="/"
          className="text-sm font-semibold text-slate-500 hover:text-ink"
        >
          Skip for now
        </Link>
      </div>
    </main>
  );
}
