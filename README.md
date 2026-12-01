# LANKA.AI — Sri Lanka AI Travel Planner

A reconstructed Next.js application based on the available development history. This is a clean recovery build, not a byte-for-byte restoration of the lost original source.

## Included

- Next.js App Router, React and TypeScript
- Sri Lanka destination explorer: Sigiriya, Ella, Yala, Galle Fort, Mirissa, Kandy, Nuwara Eliya and Bentota
- Trip planner inputs: dates, traveller type/count, pace, budget and interests
- Deterministic destination day allocation
- Exact destination-day overrides with validation
- Conversational trip refinement through Groq
- Exclude/restore destinations, budget, pace, interests and exact day targets
- API routes: `/api/ai/travel-intent` and `/api/ai/travel-refine`
- Planner allocation tests

## Requirements

- Node.js 20.9 or later (Node 22 LTS recommended)
- npm
- A Groq API key for AI concierge features

## Setup (Windows PowerShell)

1. Extract the ZIP.
2. Open PowerShell in the extracted `lanka-ai-reconstructed` folder.
3. Install dependencies:

   ```powershell
   npm install
   ```

4. Create your local environment file:

   ```powershell
   Copy-Item .env.example .env.local
   ```

5. Open `.env.local` and set `GROQ_API_KEY` to your own key. Never commit `.env.local` or share your API key.

6. Start the development server:

   ```powershell
   npm run dev
   ```

7. Open `http://localhost:3001`.

## Verify the project

```powershell
npm run typecheck
npm run test:planner
npm run build
```

## Important recovery notes

- The previous development transcript showed Groq SDK `1.5.0`, Zod `4.4.3`, Groq model `openai/gpt-oss-20b`, and a Next.js 16.3.0 project. Those versions are reflected here.
- The original local source, assets, exact design details and any unrecorded features could not be recovered. The UI and modules here are reconstructed implementations.
- The Groq API requires a valid key. Without it, the core planner still works, but AI refinement returns a configuration error.
- Destination content and suggested stay lengths are starter data. Verify current opening conditions, local travel times, safety information and seasonal conditions before publishing travel advice.
- Image URLs are remote Unsplash assets. Replace them with licensed project-owned images before production if required.

## Project structure

```text
app/
  api/ai/travel-intent/route.ts
  api/ai/travel-refine/route.ts
  explore/[slug]/page.tsx
  explore/page.tsx
  planner/page.tsx
  globals.css
  layout.tsx
  page.tsx
components/
  destination-card.tsx
  site-header.tsx
  trip-planner.tsx
lib/
  ai/groq.ts
  ai/refinement-schema.ts
  destinations.ts
  planner/engine.ts
  planner/refinement.ts
  planner/types.ts
scripts/
  test-day-allocation.ts
```
