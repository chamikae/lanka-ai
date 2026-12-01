# LANKA.AI — AI-assisted Sri Lanka Travel Planner 🇱🇰

LANKA.AI is an independent travel-planning project that helps people shape a Sri Lanka itinerary around their dates, interests, budget and preferred travel pace.

It combines a deterministic itinerary planner with a Groq-powered conversational assistant for proposing trip changes.

> **Project status:** Early-stage portfolio project. The current codebase is a reconstruction from the available development history, not a byte-for-byte recovery of the lost original project. A public live demo has not been deployed yet.

![Next.js](https://img.shields.io/badge/Next.js-16.3.0-black?logo=nextdotjs)
![React](https://img.shields.io/badge/React-19.2.0-149eca?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.8-blue?logo=typescript)
![Groq](https://img.shields.io/badge/AI-Groq-orange)

## What it does

LANKA.AI gives travellers a starting point for planning a trip around the island:

- **Explore destinations:** Browse starter destination profiles for Sigiriya, Ella, Yala National Park, Galle Fort, Mirissa, Kandy, Nuwara Eliya and Bentota.
- **Build an itinerary:** Enter travel dates, traveller type and group size, budget, pace and interests.
- **Allocate days:** Generate a day-by-day destination plan with deterministic allocation and validated per-destination day adjustments.
- **Refine in plain English:** Ask the LANKA.AI Concierge to propose changes such as removing or restoring destinations, changing pace or budget, adjusting interests, or setting an exact number of days.
- **Review before applying:** Inspect AI-proposed changes before applying them to the itinerary.

The AI assistant proposes supported planner changes; it does not book transport, accommodation, activities or park tickets.

## Technology

- Next.js App Router
- React
- TypeScript
- Groq SDK for conversational AI
- Zod for request and proposal validation
- Custom deterministic itinerary-allocation logic

## Run locally

### Requirements

- Node.js 20.9 or later (Node.js 22 LTS recommended)
- npm
- A Groq API key to use the conversational AI features

### 1. Clone the repository

```bash
git clone https://github.com/chamikae/lanka-ai.git
cd lanka-ai
```

### 2. Install dependencies

```bash
npm ci
```

### 3. Create your environment file

**Windows PowerShell:**

```powershell
Copy-Item .env.example .env.local
```

**macOS / Linux:**

```bash
cp .env.example .env.local
```

Open `.env.local` and add your own Groq API key:

```dotenv
GROQ_API_KEY=your_groq_api_key_here
GROQ_MODEL=openai/gpt-oss-20b
NEXT_PUBLIC_APP_URL=http://localhost:3001
```

Keep `.env.local` private. Never commit API keys or paste them into public issues, screenshots or messages. The example file contains placeholders only.

### 4. Start the development server

```bash
npm run dev
```

Open [http://localhost:3001](http://localhost:3001).

The core itinerary planner can be explored without a Groq key. Conversational AI features require a valid `GROQ_API_KEY`.

## Environment variables

| Variable | Required? | Purpose |
|---|---|---|
| `GROQ_API_KEY` | For AI features | Secret key used by the server-side Groq client |
| `GROQ_MODEL` | No | Groq model name; defaults to `openai/gpt-oss-20b` |
| `NEXT_PUBLIC_APP_URL` | No | Public app URL setting; example uses `http://localhost:3001` |

## Available scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the local development server on port 3001 |
| `npm run build` | Create a production build |
| `npm run start` | Run the production server on port 3001 |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Run the TypeScript type checker |
| `npm run test:planner` | Run the planner day-allocation checks |

Before deploying, run the type checker, planner checks, linter and production build locally.

## API routes

| Method | Route | Purpose |
|---|---|---|
| `POST` | `/api/ai/travel-intent` | Extract structured Sri Lanka trip intent from a natural-language message |
| `POST` | `/api/ai/travel-refine` | Validate proposed changes against the current planner snapshot |

Both routes require a server-side Groq API key.

## Project structure

```text
app/
  api/ai/travel-intent/route.ts
  api/ai/travel-refine/route.ts
  explore/
  planner/
  globals.css
  layout.tsx
  page.tsx
components/
  destination-card.tsx
  site-header.tsx
  trip-planner.tsx
lib/
  ai/
  planner/
  destinations.ts
scripts/
  test-day-allocation.ts
```

## Roadmap

The following are future ideas, not features currently available:

- Add real product screenshots and a hosted live demo.
- Improve destination content and verify travel details with reliable, current sources.
- Expand automated tests and accessibility and responsive-device checks.
- Evaluate production hosting, monitoring, rate limiting and AI usage controls.
- Explore optional premium planning tools, voluntary support and clearly disclosed tourism-partner referrals if there is demonstrated user demand.

## Important notes

- This is an early-stage portfolio project, not a production travel booking service or an official tourism information source.
- Destination descriptions, recommended stay lengths and seasonal suggestions are starter content. Check current local conditions, opening hours, transport, safety guidance and entry requirements with authoritative sources before travelling.
- Destination photography is currently loaded from remote Unsplash image URLs. Review image usage rights and replace assets with appropriately licensed images before a production launch.
- Do not commit `.env.local`, API keys or other credentials. The repository's `.gitignore` excludes local environment files.

## About

Built by **Chamika Eshan** as a portfolio project exploring AI-assisted travel planning for Sri Lanka.

- GitHub: [@chamikae](https://github.com/chamikae)
- Repository: [chamikae/lanka-ai](https://github.com/chamikae/lanka-ai)

---

*Made with care for journeys across Sri Lanka.* 🇱🇰