import { NextResponse } from "next/server";
import { db } from "@/db";
import { swipes, preseededLikes, profiles } from "@/db/schema";
import { eq, and, inArray } from "drizzle-orm";

const LOGGED_IN_USER_ID = 1;

export async function GET() {
  try {
    // All profiles user 1 has liked
    const liked = db
      .select({ id: swipes.targetId })
      .from(swipes)
      .where(
        and(
          eq(swipes.swiperId, LOGGED_IN_USER_ID),
          eq(swipes.direction, "like")
        )
      )
      .all();

    const likedIds = liked.map((l) => l.id);
    if (!likedIds.length) return NextResponse.json({ matches: [] });

    // Cross-reference: which of those profiles already liked user 1?
    // (Never reveal who liked user unless it's mutual — Coy's core promise)
    const mutual = db
      .select({ id: preseededLikes.fromProfileId })
      .from(preseededLikes)
      .where(inArray(preseededLikes.fromProfileId, likedIds))
      .all();

    const mutualIds = mutual.map((m) => m.id);
    if (!mutualIds.length) return NextResponse.json({ matches: [] });

    const matchedProfiles = db
      .select()
      .from(profiles)
      .where(inArray(profiles.id, mutualIds))
      .all();

    return NextResponse.json({ matches: matchedProfiles });
  } catch (error) {
    console.error("[GET /api/matches]", error);
    return NextResponse.json(
      { error: "Failed to fetch matches" },
      { status: 500 }
    );
  }
}
