/**
 * Seed script: populates the SQLite DB with 30 mock profiles
 * and marks 10 of them as having pre-liked Alex (user_id=1).
 *
 * Run AFTER: npx drizzle-kit push
 * Command:   npx tsx scripts/seed.ts
 */

import Database from "better-sqlite3";
import path from "path";
import fs from "fs";

const dbDirectory = path.join(process.cwd(), "data");
const dbPath = path.join(dbDirectory, "coy.db");

if (!fs.existsSync(dbDirectory)) {
  fs.mkdirSync(dbDirectory, { recursive: true });
}

const db = new Database(dbPath);
db.pragma("journal_mode = WAL");

// ── Clear existing data ───────────────────────────────────────────────────────
db.exec(
  "DELETE FROM swipes; DELETE FROM preseeded_likes; DELETE FROM profiles; DELETE FROM sqlite_sequence WHERE name IN ('profiles','swipes','preseeded_likes');"
);

// ── 30 Mock profiles ──────────────────────────────────────────────────────────
const PROFILE_DATA = [
  // ---- Women (15) ----
  {
    name: "Priya Sharma", age: 23,
    photo: "https://randomuser.me/api/portraits/women/1.jpg",
    bio: "Coffee addict & weekend hiker. Chasing sunsets one city at a time.",
    city: "Mumbai", college: "IIT Bombay",
    interests: JSON.stringify(["hiking", "coffee", "photography", "travel"]),
  },
  {
    name: "Anjali Mehta", age: 25,
    photo: "https://randomuser.me/api/portraits/women/2.jpg",
    bio: "Bookworm by day, stargazer by night. Ask me about astronomy!",
    city: "Bangalore", college: "IISc",
    interests: JSON.stringify(["astronomy", "books", "yoga", "cooking"]),
  },
  {
    name: "Kavya Nair", age: 22,
    photo: "https://randomuser.me/api/portraits/women/3.jpg",
    bio: "Aspiring chef. I make the best dosas south of the Vindhyas 🍳",
    city: "Chennai", college: "Anna University",
    interests: JSON.stringify(["cooking", "music", "dance", "travel"]),
  },
  {
    name: "Riya Joshi", age: 24,
    photo: "https://randomuser.me/api/portraits/women/4.jpg",
    bio: "Startup hustle by day, dance floor by night. Life is too short for bad playlists.",
    city: "Delhi", college: "Delhi University",
    interests: JSON.stringify(["dancing", "startups", "music", "fitness"]),
  },
  {
    name: "Meera Patel", age: 27,
    photo: "https://randomuser.me/api/portraits/women/5.jpg",
    bio: "UX designer with strong opinions about fonts. Dog mom. ☕",
    city: "Pune", college: "MIT Pune",
    interests: JSON.stringify(["design", "dogs", "coffee", "gaming"]),
  },
  {
    name: "Shreya Kapoor", age: 26,
    photo: "https://randomuser.me/api/portraits/women/6.jpg",
    bio: "Lawyer who watches legal dramas for fun. Catch me arguing about GoT endings.",
    city: "Mumbai", college: null,
    interests: JSON.stringify(["law", "tv-shows", "running", "wine"]),
  },
  {
    name: "Nandita Rao", age: 23,
    photo: "https://randomuser.me/api/portraits/women/7.jpg",
    bio: "Bharatanatyam dancer & ML researcher. The best kind of contradiction.",
    city: "Hyderabad", college: "IIIT Hyderabad",
    interests: JSON.stringify(["dance", "AI", "classical music", "hiking"]),
  },
  {
    name: "Pooja Iyer", age: 28,
    photo: "https://randomuser.me/api/portraits/women/8.jpg",
    bio: "Marathon runner, terrible cook, great taste in Netflix shows.",
    city: "Bangalore", college: null,
    interests: JSON.stringify(["running", "netflix", "travel", "yoga"]),
  },
  {
    name: "Divya Krishnan", age: 24,
    photo: "https://randomuser.me/api/portraits/women/9.jpg",
    bio: "Photographer who prefers film to digital. Slower, grainier, truer. 📷",
    city: "Kolkata", college: "Jadavpur University",
    interests: JSON.stringify(["photography", "art", "books", "coffee"]),
  },
  {
    name: "Sana Sheikh", age: 25,
    photo: "https://randomuser.me/api/portraits/women/10.jpg",
    bio: "Product manager, amateur poet. Building things that matter.",
    city: "Mumbai", college: "SP Jain",
    interests: JSON.stringify(["product", "poetry", "travel", "music"]),
  },
  {
    name: "Tanvi Desai", age: 22,
    photo: "https://randomuser.me/api/portraits/women/11.jpg",
    bio: "Architecture student who sketches strangers in cafes. It is art, not creepy 🎨",
    city: "Ahmedabad", college: "CEPT University",
    interests: JSON.stringify(["architecture", "sketching", "coffee", "cycling"]),
  },
  {
    name: "Ishita Ghosh", age: 26,
    photo: "https://randomuser.me/api/portraits/women/12.jpg",
    bio: "Finance by day, board games by night. I will destroy you at Catan.",
    city: "Delhi", college: "IIM Bangalore",
    interests: JSON.stringify(["board-games", "finance", "cooking", "reading"]),
  },
  {
    name: "Aishwarya Menon", age: 29,
    photo: "https://randomuser.me/api/portraits/women/13.jpg",
    bio: "Pediatric doctor, plant parent. 47 houseplants and counting 🌿",
    city: "Kochi", college: null,
    interests: JSON.stringify(["plants", "medicine", "hiking", "music"]),
  },
  {
    name: "Ritika Saxena", age: 23,
    photo: "https://randomuser.me/api/portraits/women/14.jpg",
    bio: "Gamer, coder, occasional memer. Currently speedrunning life.",
    city: "Pune", college: "COEP",
    interests: JSON.stringify(["gaming", "coding", "anime", "coffee"]),
  },
  {
    name: "Zara Ahmed", age: 25,
    photo: "https://randomuser.me/api/portraits/women/15.jpg",
    bio: "Fashion designer by passion, Swiggy connoisseur by night 🌙",
    city: "Delhi", college: "NIFT",
    interests: JSON.stringify(["fashion", "food", "travel", "art"]),
  },

  // ---- Men (15) ----
  {
    name: "Rahul Verma", age: 26,
    photo: "https://randomuser.me/api/portraits/men/1.jpg",
    bio: "Cricket fan who actually plays. Weekend chef, weekday coder.",
    city: "Delhi", college: "Delhi University",
    interests: JSON.stringify(["cricket", "cooking", "travel", "coding"]),
  },
  {
    name: "Arjun Reddy", age: 27,
    photo: "https://randomuser.me/api/portraits/men/2.jpg",
    bio: "Filmmaker with a startup on the side. Every story deserves to be told. 🎬",
    city: "Hyderabad", college: "SRFTI",
    interests: JSON.stringify(["filmmaking", "music", "travel", "startups"]),
  },
  {
    name: "Karan Singh", age: 24,
    photo: "https://randomuser.me/api/portraits/men/3.jpg",
    bio: "Gym rat, software engineer, terrible at small talk. Great at deep conversations.",
    city: "Bangalore", college: "BIT Bangalore",
    interests: JSON.stringify(["fitness", "coding", "hiking", "sci-fi"]),
  },
  {
    name: "Vikram Nair", age: 28,
    photo: "https://randomuser.me/api/portraits/men/4.jpg",
    bio: "Jazz musician by night, finance analyst by day. Life needs a soundtrack. 🎷",
    city: "Mumbai", college: null,
    interests: JSON.stringify(["jazz", "music", "finance", "coffee"]),
  },
  {
    name: "Aditya Sharma", age: 25,
    photo: "https://randomuser.me/api/portraits/men/5.jpg",
    bio: "PhD in Physics. Trying to explain black holes at parties. It never goes well.",
    city: "Pune", college: "IISER Pune",
    interests: JSON.stringify(["physics", "astronomy", "chess", "reading"]),
  },
  {
    name: "Rohan Kapoor", age: 23,
    photo: "https://randomuser.me/api/portraits/men/6.jpg",
    bio: "Travel blogger. 28 countries, 0 plans, infinite stories. Where next?",
    city: "Mumbai", college: null,
    interests: JSON.stringify(["travel", "photography", "writing", "food"]),
  },
  {
    name: "Nikhil Joshi", age: 29,
    photo: "https://randomuser.me/api/portraits/men/7.jpg",
    bio: "Architect who builds sustainable houses. LEGO is research.",
    city: "Chennai", college: "CEPT University",
    interests: JSON.stringify(["architecture", "sustainability", "lego", "cycling"]),
  },
  {
    name: "Dev Patel", age: 24,
    photo: "https://randomuser.me/api/portraits/men/8.jpg",
    bio: "Startup founder, 3 exits in my dreams. Serious about fantasy football. 🏆",
    city: "Bangalore", college: "IIT Madras",
    interests: JSON.stringify(["startups", "football", "gaming", "reading"]),
  },
  {
    name: "Siddharth Rao", age: 26,
    photo: "https://randomuser.me/api/portraits/men/9.jpg",
    bio: "Marine biologist who surfs on weekends. The ocean is the best therapist.",
    city: "Goa", college: null,
    interests: JSON.stringify(["surfing", "marine biology", "diving", "travel"]),
  },
  {
    name: "Ankur Mishra", age: 27,
    photo: "https://randomuser.me/api/portraits/men/10.jpg",
    bio: "Stand-up comedian slash startup lawyer. Life is trial and error — mostly error.",
    city: "Delhi", college: "NLSIU Bangalore",
    interests: JSON.stringify(["comedy", "law", "hiking", "reading"]),
  },
  {
    name: "Vivek Krishnan", age: 22,
    photo: "https://randomuser.me/api/portraits/men/11.jpg",
    bio: "Competitive programmer. Adopted 2 strays. They are better debuggers than me.",
    city: "Chennai", college: "IIT Madras",
    interests: JSON.stringify(["competitive-programming", "dogs", "chess", "anime"]),
  },
  {
    name: "Dhruv Mehta", age: 25,
    photo: "https://randomuser.me/api/portraits/men/12.jpg",
    bio: "Bharatnatyam dancer who also does breakdance. Culture is not a box. 💃",
    city: "Ahmedabad", college: null,
    interests: JSON.stringify(["dance", "music", "yoga", "travel"]),
  },
  {
    name: "Ishaan Gupta", age: 28,
    photo: "https://randomuser.me/api/portraits/men/13.jpg",
    bio: "VC analyst with a soft spot for indie games and ramen.",
    city: "Mumbai", college: "ISB Hyderabad",
    interests: JSON.stringify(["gaming", "investing", "food", "startups"]),
  },
  {
    name: "Rishabh Tiwari", age: 23,
    photo: "https://randomuser.me/api/portraits/men/14.jpg",
    bio: "Music producer, vinyl collector. If the vibe is off, the playlist needs fixing. 🎵",
    city: "Kolkata", college: "Berklee Online",
    interests: JSON.stringify(["music-production", "vinyl", "photography", "poetry"]),
  },
  {
    name: "Farhan Qureshi", age: 26,
    photo: "https://randomuser.me/api/portraits/men/15.jpg",
    bio: "Documentary filmmaker. Human stories are the best ones. Chai over coffee always. ☕",
    city: "Lucknow", college: "FTII Pune",
    interests: JSON.stringify(["filmmaking", "chai", "writing", "travel"]),
  },
];

// ── Insert profiles ───────────────────────────────────────────────────────────
const insertProfile = db.prepare(`
  INSERT INTO profiles (name, age, photo, bio, city, college, interests)
  VALUES (@name, @age, @photo, @bio, @city, @college, @interests)
`);

const insertAllProfiles = db.transaction(
  (items: typeof PROFILE_DATA) => {
    for (const item of items) insertProfile.run(item);
  }
);

insertAllProfiles(PROFILE_DATA);
console.log(`✅  Inserted ${PROFILE_DATA.length} profiles`);

// ── Pre-seeded likers: profiles 1–10 have already liked Alex ─────────────────
// (These are the auto-incremented IDs from the inserts above)
const insertLiker = db.prepare(
  "INSERT INTO preseeded_likes (from_profile_id) VALUES (?)"
);
const insertAllLikers = db.transaction((ids: number[]) => {
  for (const id of ids) insertLiker.run(id);
});

insertAllLikers([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
console.log("✅  Inserted 10 pre-seeded likers (profiles 1–10 liked Alex)");

db.close();
console.log("🎉  Seed complete! Now run: npm run dev");
