import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { swipes, preseededLikes, profiles } from "@/db/schema";
import { eq } from "drizzle-orm";

const LOGGED_IN_USER_ID = 1;

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { targetId, direction } = body as {
      targetId: number;
      direction: "like" | "pass";
    };

    if (!targetId || !direction) {
      return NextResponse.json(
        { error: "Missing targetId or direction" },
        { status: 400 }
      );
    }

    // Record the swipe
    db.insert(swipes)
      .values({ swiperId: LOGGED_IN_USER_ID, targetId, direction })
      .run();

    let matched = false;
    let matchedProfile = null;

    if (direction === "like") {
      // Check if this profile pre-liked user 1 (Coy's privacy rule: only reveal on mutual match)
      const preseeded = db
        .select()
        .from(preseededLikes)
        .where(eq(preseededLikes.fromProfileId, targetId))
        .get();

      if (preseeded) {
        matched = true;
        matchedProfile =
          db.select().from(profiles).where(eq(profiles.id, targetId)).get() ??
          null;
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
