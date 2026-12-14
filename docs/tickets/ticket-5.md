# Ticket 5 — Deploy to Vercel

## Goal

Deploy the Ticket 1 slice to Vercel against Supabase Postgres so a public URL can create and list decks scoped to the anonymous `owner_id` cookie.

## Acceptance criteria

- App is deployed on Vercel and reachable via a public URL.
- Production uses Supabase Postgres; env vars (`SUPABASE_*`, including server-only `SUPABASE_SECRET_KEY`) are set in Vercel, not committed.
- Production demo for this ticket: create a deck with a title → it appears on the deck list after refresh; empty title is rejected and not saved.
- Deck list remains scoped to the anonymous `owner_id` cookie in production.
- `npm run build` succeeds locally/CI as a gate before deploy.

## Tests required

- Production smoke (manual): open deployed URL → create deck → refresh → deck still listed for this browser; empty title shows error and does not save; a different browser/cookie does not see that deck.
- Confirm `npm run build` and the Ticket 1 Vitest suite pass before/after env wiring.

## Dependencies

- Ticket 1 only (skeleton + decks on Supabase).
