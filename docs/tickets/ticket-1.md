# Ticket 1 — App skeleton + create/list decks (Supabase)

## Goal

Scaffold the Next.js App Router app (TypeScript, Tailwind, Vitest, npm) and ship the first vertical slice: an anonymous learner can create a deck with a title and see their decks listed, persisted in Supabase Postgres and scoped to a cookie `owner_id`.

## Acceptance criteria

- Next.js (App Router, TypeScript) + Tailwind + Vitest + npm project runs with `npm run dev`, `npm test`, `npm run lint`, and `npm run build`.
- Supabase Postgres has a `decks` table matching the PRD (`id`, `owner_id`, `title`, `created_at`).
- Opening the app ensures an anonymous `owner_id` cookie; decks are always read/written for that id only.
- Creating a deck with an empty title shows an error (e.g. `"Title is required"`) and does not save.
- After a successful create, the new deck appears on the deck list for this browser’s `owner_id`.
- The deck list only shows decks for the current `owner_id` (no public/shared access by URL guess alone).
- Deck title is set at create time and is not editable afterward.
- There is no UI or API path to delete a deck.
- Secrets come only from `process.env`; `SUPABASE_SECRET_KEY` is used only in server code.

## Tests required

- Unit/integration coverage for deck create validation (empty title rejected with a stable message).
- Server-side create path rejects empty titles and does not insert a row.
- List path returns only decks matching the current `owner_id` (no cross-owner leakage in tests).

## Dependencies

- None (first ticket).
