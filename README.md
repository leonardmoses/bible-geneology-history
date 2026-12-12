# Bible Genealogy & History

Next.js (App Router) + TypeScript + Tailwind CSS v4, with Supabase for data and accounts.

## Setup

```bash
npm install
cp .env.example .env.local   # then add your Supabase URL and publishable key
npm run dev                  # http://localhost:3000
```

## Structure

- `src/app/page.tsx`: the main (single) page
- `src/app/layout.tsx`: root layout and metadata
- `src/app/globals.css`: Tailwind import and theme tokens
- `src/components/`: shared UI components
- `src/lib/supabase/client.ts`: Supabase client for Client Components
- `src/lib/supabase/server.ts`: Supabase client for Server Components and Server Actions

When accounts are added, add a `src/proxy.ts` to refresh Supabase sessions.
