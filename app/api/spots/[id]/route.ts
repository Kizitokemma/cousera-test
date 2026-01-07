import { NextResponse } from "next/server";
import { spots } from "@/lib/data/spots";

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  const spot = spots.find((item) => item.id === params.id);
  if (!spot) {
    return NextResponse.json({ message: "Spot not found" }, { status: 404 });
  }
  return NextResponse.json({ spot });
}
