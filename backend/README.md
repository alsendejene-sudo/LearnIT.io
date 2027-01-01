# LangoLearning shared backend

Node.js + Express API using Supabase (PostgreSQL and Supabase Auth).

## Setup

1. Install Node.js (LTS).
2. Run `npm install` in this directory.
3. Copy `.env.example` to `.env`.
4. In Supabase, open **Project Settings -> API** and copy the Project URL and publishable/anon key into `.env`.
5. Run `npm run dev`.
6. Check `http://localhost:5000/api/health`.

## Supabase security rules

- The React app must never contain `SUPABASE_SERVICE_ROLE_KEY`.
- Authenticated student requests should send `Authorization: Bearer <Supabase access token>`.
- Use `requireAuth` on private routes.
- For user-owned data, use `createUserSupabaseClient(req.accessToken)` so PostgreSQL Row Level Security (RLS) policies apply as the signed-in user.
- `createAdminSupabaseClient()` bypasses RLS. Use it only for trusted server-side tasks after explicit role/permission checks.
- Do not create student tables or policies until the team agrees on the shared schema and ownership rules.

## Current API

- `GET /` - API welcome response.
- `GET /api/health` - process health check (does not yet verify database connectivity).

## Team integration

Keep feature code in the agreed shared backend modules. Coordinate table names, foreign keys, role definitions, and RLS policies with all teammates before adding migrations.
