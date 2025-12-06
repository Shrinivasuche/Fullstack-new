# NewTube Fullstack (frontend + backend in one Next.js app)

This project is a **simplified but complete implementation** inspired by the YouTube clone tutorial.
It includes:

- Next.js 15 (App Router)
- Clerk authentication (auth module)
- tRPC setup (API layer)
- Mux upload & playback wiring
- Studio pages / sections
- AI title + description generation with a "background job" style flow

Everything lives in a single Next.js app, so you can open this folder in VS Code and run it directly.

## 1. Install dependencies

```bash
npm install
# or
pnpm install
# or
bun install
```

## 2. Environment variables

Create a `.env.local` file at the project root:

```bash
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
CLERK_SECRET_KEY=your_clerk_secret_key

MUX_TOKEN_ID=your_mux_token_id
MUX_TOKEN_SECRET=your_mux_token_secret

OPENAI_API_KEY=your_openai_key   # optional, only for AI metadata
```

You also need to configure the Clerk dashboard with the URLs for:

- `http://localhost:3000`
- Sign-in: `/sign-in`
- Sign-up: `/sign-up`

## 3. Run the dev server

```bash
npm run dev
```

Then open: `http://localhost:3000`

## 4. Features overview

### Auth module

- Integrated **Clerk**.
- `src/middleware.ts` protects non-public routes.
- `HomeNavbar` shows **Sign in** / **UserButton**.
- Sign-in / sign-up pages:
  - `src/app/sign-in/[[...sign-in]]/page.tsx`
  - `src/app/sign-up/[[...sign-up]]/page.tsx`

### tRPC setup

- Core: `src/server/api/trpc.ts`
- Root router: `src/server/api/root.ts`
- Routers:
  - `videoRouter` (create placeholder video, list public, list mine)
  - `aiRouter` (create AI metadata job, get job)
- Next adapter: `src/app/api/trpc/[trpc]/route.ts`
- React client: `src/trpc/react.tsx` (QueryClient + api hooks)

### Mux upload & playback

- API route to create direct upload URL:
  - `src/app/api/mux/upload/route.ts`
- Mux webhook placeholder:
  - `src/app/api/mux/webhook/route.ts`
- Watch page uses Mux playback ID:
  - `src/app/watch/[id]/page.tsx`

(For demo purposes, the DB is in-memory; in a real app you'd persist Mux asset + playback IDs in a database.)

### Studio pages & sections

- Layout: `src/app/studio/layout.tsx`
- Sidebar: `src/modules/studio/ui/components/studio-sidebar.tsx`
- Pages:
  - `src/app/studio/page.tsx` (Dashboard)
  - `src/app/studio/uploads/page.tsx` (Upload + AI helper)

### AI title / transcript / background job flow

- TRPC router: `src/server/api/routers/ai.ts`
  - `createJob` takes a transcript and enqueues a job.
  - For simplicity, the "background job" is processed immediately on creation.
- Uses OpenAI (via `OPENAI_API_KEY`) to generate:
  - Title (max ~70 chars)
  - Short description

In a production setup, you could move this to a real queue (Resend, Inngest, etc.), but the structure here mirrors the tutorial's flow in a compact way.

---

Open this folder in VS Code, configure env variables, and run `npm run dev` to explore the fullstack NewTube clone.
