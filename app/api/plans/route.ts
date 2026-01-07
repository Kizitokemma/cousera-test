import { NextResponse } from "next/server";
import { Plan } from "@/lib/types";

const plans: Plan[] = [];

export async function POST(request: Request) {
  const body = (await request.json()) as Plan;
  plans.unshift(body);
  return NextResponse.json({ plan: body });
}

export async function GET() {
  return NextResponse.json({ plans });
}
