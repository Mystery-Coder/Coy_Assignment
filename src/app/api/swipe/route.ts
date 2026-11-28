import { NextRequest, NextResponse } from "next/server";
import profilesData from "@/data/profiles.json";
import { swipedIds, likedIds, PRESEEDED_LIKERS } from "@/lib/store";
import type { Profile } from "@/lib/types";

const profiles = profilesData as Profile[];

export async function POST(req: NextRequest) {
  try {
    const { targetId, direction } = (await req.json()) as {
      targetId: number;
      direction: "like" | "pass";
    };

    if (!targetId || !direction) {
      return NextResponse.json(
        { error: "Missing targetId or direction" },
        { status: 400 }
      );
    }

    swipedIds.add(targetId);

    let matched = false;
    let matchedProfile: Profile | null = null;

    if (direction === "like") {
      likedIds.add(targetId);

      // Only reveal a match if the target already liked Alex (Coy's privacy rule)
      if (PRESEEDED_LIKERS.has(targetId)) {
        matched = true;
        matchedProfile = profiles.find((p) => p.id === targetId) ?? null;
      }
    }

    return NextResponse.json({ matched, matchedProfile });
  } catch (error) {
    console.error("[POST /api/swipe]", error);
    return NextResponse.json(
      { error: "Failed to record swipe" },
      { status: 500 }
    );
  }
}
