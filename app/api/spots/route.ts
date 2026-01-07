import { NextResponse } from "next/server";
import { spots } from "@/lib/data/spots";
import { filterSpots } from "@/lib/utils/spots";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const filters = Object.fromEntries(searchParams.entries());
  const results = filterSpots(spots, filters);
  return NextResponse.json({ spots: results });
}
