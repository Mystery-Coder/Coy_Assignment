import { sqliteTable, text, integer } from "drizzle-orm/sqlite-core";

export const profiles = sqliteTable("profiles", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  name: text("name").notNull(),
  age: integer("age").notNull(),
  photo: text("photo").notNull(),
  bio: text("bio").notNull(),
  city: text("city").notNull(),
  college: text("college"),
  interests: text("interests").notNull(), // JSON string array
});

export const swipes = sqliteTable("swipes", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  swiperId: integer("swiper_id").notNull(),
  targetId: integer("target_id").notNull(),
  direction: text("direction", { enum: ["like", "pass"] }).notNull(),
  createdAt: text("created_at")
    .notNull()
    .$defaultFn(() => new Date().toISOString()),
});

export const preseededLikes = sqliteTable("preseeded_likes", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  fromProfileId: integer("from_profile_id").notNull().unique(),
});

export type Profile = typeof profiles.$inferSelect;
export type Swipe = typeof swipes.$inferSelect;
