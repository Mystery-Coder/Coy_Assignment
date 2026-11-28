# Coy — Discover Tab

A swipe-based profile discovery feature built as a standalone **Next.js 16** app for the Coy SDE Intern Assignment.

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16.4 (App Router, Turbopack) |
| Language | TypeScript |
| Database | SQLite · `better-sqlite3` · Drizzle ORM |
| Animations | Framer Motion |
| Styling | Tailwind CSS v4 (mobile-first) |
| Icons | Lucide React |

## Quick Start

### 1. Install dependencies

```bash
npm install
```

### 2. Push DB schema

```bash
npx drizzle-kit push
```

### 3. Seed 30 mock profiles

```bash
npx tsx scripts/seed.ts
```

### 4. Run dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser (or on mobile via your LAN IP).

---

## API Routes

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/feed` | Profiles the logged-in user has not yet swiped on |
| `POST` | `/api/swipe` | Record a like or pass; returns `{ matched, matchedProfile }` |
| `GET` | `/api/matches` | All mutual matches |

### POST /api/swipe — Request body

```json
{ "targetId": 3, "direction": "like" }
```

### POST /api/swipe — Response

```json
{ "matched": true, "matchedProfile": { "id": 3, "name": "Kavya Nair", ... } }
```

---

## App Structure

```
src/
├── app/
│   ├── api/feed/route.ts       # Feed API
│   ├── api/swipe/route.ts      # Swipe API
│   ├── api/matches/route.ts    # Matches API
│   ├── discover/page.tsx       # Discover tab (swipe UI)
│   ├── matches/page.tsx        # Matches tab (match grid)
│   ├── layout.tsx              # Root layout + bottom tab bar
│   └── page.tsx                # Home tab (placeholder)
├── components/
│   ├── SwipeCards.tsx          # Card stack with drag gestures
│   ├── ProfileCard.tsx         # Individual profile card
│   ├── MatchModal.tsx          # "It's a Match!" overlay
│   ├── MatchList.tsx           # Matches grid
│   └── TabBar.tsx              # Fixed bottom navigation
├── db/
│   ├── index.ts                # DB singleton (server-only)
│   └── schema.ts               # Drizzle table definitions
└── lib/types.ts                # Shared TypeScript types
```

---

## Assumptions

- **Single logged-in user**: `id = 1`, name `"Alex"` — no authentication UI needed.
- **30 profiles** are seeded; **profiles 1–10** have pre-liked Alex, enabling matches during demo.
- Swipes and matches **persist across page reloads** (stored in SQLite).
- Profiles that have already liked Alex are **never revealed** to Alex unless the feeling is mutual — Coy's core privacy promise.

---

## Feature Suggestions (Part A)

See [`FEATURES.md`](./FEATURES.md) for two suggested core features:
1. **Crush Radar** 📍 — anonymous proximity alerts
2. **Voice Ice-Breaker** 🎙️ — 15-second voice note after a match
