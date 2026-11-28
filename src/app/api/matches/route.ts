// Force dynamic rendering — this route reads live in-memory state
export const dynamic = "force-dynamic";

import { NextResponse } from "next/server";
import profilesData from "@/data/profiles.json";
import { likedIds, PRESEEDED_LIKERS } from "@/lib/store";
import type { Profile } from "@/lib/types";

const profiles = profilesData as Profile[];

export async function GET() {
  // Return profiles that Alex liked AND that had already liked Alex (mutual)
  const matches = profiles.filter(
    (p) => likedIds.has(p.id) && PRESEEDED_LIKERS.has(p.id)
  );
  return NextResponse.json({ matches });
}
