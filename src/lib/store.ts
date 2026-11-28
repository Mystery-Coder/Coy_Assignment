/**
 * In-memory swipe state.
 *
 * Module-level Sets persist across requests within the same Node.js process
 * (i.e. the same warm Vercel instance), giving us session-scoped persistence
 * without any database. Resets on cold start — fine for a demo.
 */

/** IDs the logged-in user (Alex) has already swiped on */
export const swipedIds = new Set<number>();

/** IDs the logged-in user liked (subset of swipedIds) */
export const likedIds = new Set<number>();

/**
 * Profiles that have already liked Alex.
 * Profiles 1–10 are pre-seeded likers — swiping right on any of them triggers a match.
 * Never revealed to Alex unless the like is mutual (Coy's core privacy promise).
 */
export const PRESEEDED_LIKERS = new Set<number>([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
