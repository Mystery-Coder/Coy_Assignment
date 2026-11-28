# Coy — Discover Tab

A swipe-based profile discovery feature built as a standalone **Next.js 16** app for the Coy SDE Intern Assignment.

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16.4 (App Router, Turbopack) |
| Language | TypeScript |
| Data | Static JSON (`src/data/profiles.json`) + in-memory store |
| Animations | Framer Motion |
| Styling | Tailwind CSS v4 (mobile-first) |
| Icons | Lucide React |

## Quick Start

### 1. Install dependencies

```bash
npm install
```

### 2. Run dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser (or on mobile via your LAN IP).

> **Note**: No database setup required — 30 mock profiles are bundled as static JSON in `src/data/profiles.json`.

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
├── data/
│   └── profiles.json           # 30 seeded mock profiles (static)
└── lib/
    ├── types.ts                # Shared TypeScript types
    └── store.ts                # In-memory swipe/like state
```

---

## Assumptions

- **Single logged-in user**: `id = 1`, name `"Alex"` — no authentication UI needed.
- **30 profiles** are bundled; **profiles 1–10** have pre-liked Alex, enabling matches during demo.
- Swipes are stored **in-memory** and reset on server restart — acceptable for demo context.
- Profiles that have already liked Alex are **never revealed** to Alex unless the feeling is mutual — Coy's core privacy promise.

---

## Feature Suggestions (Part A)

See [`FEATURES.md`](./FEATURES.md) for two suggested core features:
1. **Crush Radar** 📍 — anonymous proximity alerts
2. **Voice Ice-Breaker** 🎙️ — 15-second voice note after a match
