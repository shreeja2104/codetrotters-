# GlobeTrotter

GlobeTrotter is a collaborative travel planning platform built with Next.js App Router, Prisma, and PostgreSQL.

## Features
- Multi-city itineraries with stops, activities, and budgets
- City search powered by Nominatim (OSM) with caching and rate limiting
- Activity discovery using OpenTripMap
- Visual itinerary (list, calendar, timeline)
- Budget breakdown with charts and per-day alerts
- Shareable public itineraries with copy-to-account

## Tech Stack
- Next.js 14 (App Router) + TypeScript
- TailwindCSS + shadcn/ui components
- Prisma ORM + PostgreSQL (docker-compose)
- NextAuth Credentials provider + bcryptjs
- Recharts, FullCalendar, MapLibre GL

## Getting Started

1. Start Postgres:

```bash
docker-compose up -d
```

2. Install dependencies:

```bash
npm install
```

3. Configure environment:

```bash
cp .env.example .env.local
```

Add your `OPENTRIPMAP_API_KEY`.
Add `OPENAI_API_KEY` if you want to enable the AI planner endpoint.

4. Run migrations and seed data:

```bash
npx prisma migrate dev --name init
npx prisma db seed
```

5. Start the dev server:

```bash
npm run dev
```

Visit `http://localhost:3000` and sign in using:
- **Email**: `demo@globetrotter.com`
- **Password**: `DemoPass123!`

## AI Travel Planner
The system prompt used for the in-app travel assistant lives in `lib/ai/systemPrompt.ts`.

POST JSON to `app/api/ai/plan` and the response will return a parsed JSON plan:

```json
{
  "user_profile": {
    "name": "Ava",
    "language": "en",
    "preferences": "boutique stays",
    "budget_total": 2500,
    "pace": "relaxed",
    "interests": ["food", "museums"]
  },
  "trip": {
    "title": "Mediterranean Escape",
    "start_date": "2025-05-10",
    "end_date": "2025-05-18",
    "currency": "EUR",
    "notes": ""
  },
  "stops": [
    {
      "city": "Barcelona",
      "country": "Spain",
      "start_date": "2025-05-10",
      "end_date": "2025-05-12",
      "cost_index": 1.1,
      "lat": 41.3874,
      "lon": 2.1686
    }
  ],
  "existing_schedule": [],
  "constraints": {
    "daily_start_time": "09:00",
    "daily_end_time": "20:00",
    "max_walking_hours": 4,
    "dietary": "",
    "accessibility": "",
    "must_do": [],
    "avoid": []
  }
}
```
