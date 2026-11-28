import { NextResponse } from "next/server";
import { db } from "@/db";
import { profiles, swipes } from "@/db/schema";
import { notInArray, eq } from "drizzle-orm";

const LOGGED_IN_USER_ID = 1;

export async function GET() {
  try {
    const swiped = db
      .select({ id: swipes.targetId })
      .from(swipes)
      .where(eq(swipes.swiperId, LOGGED_IN_USER_ID))
      .all();

    const swipedIds = swiped.map((s) => s.id);

    const feed =
      swipedIds.length > 0
        ? db
            .select()
            .from(profiles)
            .where(notInArray(profiles.id, swipedIds))
            .all()
        : db.select().from(profiles).all();

    return NextResponse.json({ profiles: feed });
  } catch (error) {
    console.error("[GET /api/feed]", error);
    return NextResponse.json(
      { error: "Failed to fetch feed" },
      { status: 500 }
    );
  }
}
