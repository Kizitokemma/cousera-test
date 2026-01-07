import "./globals.css";
import type { Metadata } from "next";
import { Providers } from "@/components/layout/Providers";
import { BottomNav } from "@/components/layout/BottomNav";

export const metadata: Metadata = {
  title: "ChillRide — Discover creative chill spots",
  description: "Find cafes, studios, rooftops, galleries, and more with a premium Uber-like flow."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-white">
        <Providers>
          <div className="min-h-screen pb-24">
            {children}
          </div>
          <BottomNav />
        </Providers>
      </body>
    </html>
  );
}
