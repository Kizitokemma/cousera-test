import { NextResponse } from "next/server";
import { Review } from "@/lib/types";

const reviews: Review[] = [];

export async function POST(request: Request) {
  const body = (await request.json()) as Review;
  reviews.unshift(body);
  return NextResponse.json({ review: body });
}

export async function GET() {
  return NextResponse.json({ reviews });
}
