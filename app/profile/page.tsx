"use client";

import { Card } from "@/components/ui/card";
import { useAppStore } from "@/store/useAppStore";
import { cn } from "@/lib/utils/cn";
import { useState } from "react";

export default function ProfilePage() {
  const onboarding = useAppStore((state) => state.onboarding);
  const plans = useAppStore((state) => state.plans);
  const [notifications, setNotifications] = useState({
    reminders: true,
    friends: true,
    drops: false
  });

  const creatorLevel = onboarding.interests.length * 20 + plans.length * 10;

  return (
    <main className="mx-auto flex w-full max-w-4xl flex-col gap-8 px-4 pb-24 pt-6 md:px-8">
      <header>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
          Profile
        </p>
        <h1 className="mt-2 text-3xl font-semibold text-ink">
          Your creative control room.
        </h1>
      </header>

      <Card>
        <h2 className="text-lg font-semibold text-ink">Creator level</h2>
        <div className="mt-4 flex items-center justify-between">
          <div>
            <p className="text-3xl font-semibold text-ink">{creatorLevel}</p>
            <p className="text-sm text-slate-500">Spots visited: {plans.length}</p>
          </div>
          <div className="rounded-2xl bg-electric/10 px-4 py-2 text-sm font-semibold text-electric">
            Rising creative
          </div>
        </div>
      </Card>

      <Card>
        <h2 className="text-lg font-semibold text-ink">Preferences</h2>
        <p className="mt-2 text-sm text-slate-500">
          Interests: {onboarding.interests.join(", ") || "Not set"}
        </p>
        <p className="mt-2 text-sm text-slate-500">
          Vibes: {onboarding.vibes.join(", ") || "Not set"}
        </p>
        <p className="mt-2 text-sm text-slate-500">City: {onboarding.city}</p>
      </Card>

      <Card>
        <h2 className="text-lg font-semibold text-ink">Notifications</h2>
        <div className="mt-4 space-y-3 text-sm text-slate-500">
          {Object.entries(notifications).map(([key, value]) => (
            <button
              key={key}
              type="button"
              onClick={() =>
                setNotifications((prev) => ({ ...prev, [key]: !value }))
              }
              className="flex w-full items-center justify-between rounded-2xl border border-frost px-4 py-3"
            >
              <span className="capitalize">{key}</span>
              <span
                className={cn(
                  "rounded-full px-3 py-1 text-xs font-semibold",
                  value ? "bg-lime/10 text-lime-600" : "bg-frost text-slate-400"
                )}
              >
                {value ? "On" : "Off"}
              </span>
            </button>
          ))}
        </div>
      </Card>
    </main>
  );
}
