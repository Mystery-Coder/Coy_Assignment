// Force dynamic rendering — this route reads live in-memory state
export const dynamic = "force-dynamic";

import { NextResponse } from "next/server";
import profilesData from "@/data/profiles.json";
import { swipedIds } from "@/lib/store";
import type { Profile } from "@/lib/types";

const profiles = profilesData as Profile[];

export async function GET() {
  const feed = profiles.filter((p) => !swipedIds.has(p.id));
  return NextResponse.json({ profiles: feed });
}
