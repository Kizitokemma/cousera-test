"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils/cn";
import Link from "next/link";
import { useAppStore } from "@/store/useAppStore";
import { useQuery } from "@tanstack/react-query";
import { Spot } from "@/lib/types";

async function fetchSpot(id: string) {
  const response = await fetch(`/api/spots/${id}`);
  if (!response.ok) {
    throw new Error("Failed to fetch spot");
  }
  return response.json() as Promise<{ spot: Spot }>;
}

const times = ["Now", "Later"];
const purposes = ["Work session", "Meet-up", "Shoot", "Brainstorm"];
const groupSizes = ["Solo", "2-4", "5-8", "9+"];

export default function PlanPage() {
  const searchParams = useSearchParams();
  const spotId = searchParams.get("spot") ?? "spot-1";
  const [time, setTime] = useState("Now");
  const [purpose, setPurpose] = useState("Work session");
  const [groupSize, setGroupSize] = useState("Solo");
  const [confirmed, setConfirmed] = useState(false);
  const addPlan = useAppStore((state) => state.addPlan);
  const { data } = useQuery({
    queryKey: ["spot", spotId],
    queryFn: () => fetchSpot(spotId)
  });
  const spot = data?.spot;

  const handleConfirm = async () => {
    const plan = {
      id: `plan-${Date.now()}`,
      spotId,
      time,
      purpose,
      groupSize,
      createdAt: new Date().toISOString()
    };
    addPlan(plan);
    await fetch("/api/plans", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(plan)
    });
    setConfirmed(true);
  };

  return (
    <main className="mx-auto flex w-full max-w-4xl flex-col gap-6 px-4 pb-24 pt-6 md:px-8">
      <header>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
          ChillRide plan
        </p>
        <h1 className="mt-2 text-3xl font-semibold text-ink">
          Reserve your creative chill.
        </h1>
      </header>

      {!confirmed ? (
        <div className="grid gap-6 md:grid-cols-[1.1fr_0.9fr]">
          <Card>
            <h2 className="text-lg font-semibold text-ink">Choose time</h2>
            <div className="mt-4 flex gap-3">
              {times.map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => setTime(option)}
                  className={cn(
                    "rounded-full border px-4 py-2 text-sm font-semibold transition",
                    time === option
                      ? "border-electric bg-electric/10 text-electric"
                      : "border-frost text-slate-500"
                  )}
                >
                  {option}
                </button>
              ))}
            </div>

            <h2 className="mt-6 text-lg font-semibold text-ink">Purpose</h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {purposes.map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => setPurpose(option)}
                  className={cn(
                    "rounded-full border px-4 py-2 text-sm font-semibold transition",
                    purpose === option
                      ? "border-coral bg-coral/10 text-coral"
                      : "border-frost text-slate-500"
                  )}
                >
                  {option}
                </button>
              ))}
            </div>

            <h2 className="mt-6 text-lg font-semibold text-ink">Group size</h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {groupSizes.map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => setGroupSize(option)}
                  className={cn(
                    "rounded-full border px-4 py-2 text-sm font-semibold transition",
                    groupSize === option
                      ? "border-lime bg-lime/10 text-lime-600"
                      : "border-frost text-slate-500"
                  )}
                >
                  {option}
                </button>
              ))}
            </div>
          </Card>

          <Card className="flex flex-col justify-between">
            <div>
              <h2 className="text-lg font-semibold text-ink">Plan summary</h2>
              <ul className="mt-4 space-y-2 text-sm text-slate-500">
                <li>Spot: {spot?.name ?? spotId}</li>
                <li>Address: {spot?.address ?? "Loading address..."}</li>
                <li>Time: {time}</li>
                <li>Purpose: {purpose}</li>
                <li>Group size: {groupSize}</li>
              </ul>
            </div>
            <Button onClick={handleConfirm} className="mt-6 w-full">
              Confirm plan
            </Button>
          </Card>
        </div>
      ) : (
        <Card className="space-y-4 text-center">
          <h2 className="text-2xl font-semibold text-ink">Plan confirmed!</h2>
          <p className="text-sm text-slate-500">
            You&apos;re all set. Share your plan or head to directions.
          </p>
          <div className="flex flex-col items-center justify-center gap-3 md:flex-row">
            <Link
              href={`https://maps.google.com/?q=${encodeURIComponent(
                spot?.address ?? spotId
              )}`}
              className="rounded-full border border-frost px-5 py-2 text-sm font-semibold text-slate-500 transition hover:text-ink"
            >
              Route
            </Link>
            <Link
              href={`/spot/${spotId}?ref=share`}
              className="rounded-full border border-frost px-5 py-2 text-sm font-semibold text-slate-500 transition hover:text-ink"
            >
              Share plan
            </Link>
          </div>
        </Card>
      )}
    </main>
  );
}
