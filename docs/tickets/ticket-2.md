# Ticket 2 — Add cards with validation

## Goal

Open a deck and create, edit, and delete question/answer cards with server-authoritative validation (required front/back, max 200 chars), persisted in Supabase and owned via the parent deck’s `owner_id`.

## Acceptance criteria

- Supabase has a `cards` table matching the PRD (`id`, `deck_id`, `front`, `back`, `box`, `created_at`); new cards default to `box = 1`.
- Learner can open a deck and add cards (front = question, back = answer).
- Saving a card with an empty front shows `"Front is required"` and does not save.
- Saving a card with an empty back shows `"Back is required"` and does not save.
- Saving a card with front longer than 200 characters shows an error (e.g. `"Front must be 200 characters or fewer"`) and does not save.
- Saving a card with back longer than 200 characters shows an error (e.g. `"Back must be 200 characters or fewer"`) and does not save.
- Editing a card updates front/back; box is unchanged by edit.
- Deleting a card asks for confirmation; after confirm, the card is gone from the deck.
- Card create/edit/delete is validated on the server (client checks may exist, but server is authoritative).
- Cards are not shown or mutated unless the parent deck belongs to the current `owner_id`.

## Tests required

- Pure `validateCard({ front, back })` covered by Vitest: required fields (after trim), max 200 chars each, stable error messages (`"Front is required"`, `"Back is required"`, length errors).
- Server create/edit paths call validation and reject invalid payloads without writing.
- New card defaults to `box = 1`; edit does not change `box`.
- Ownership: card mutations fail when the deck is not owned by the current cookie.

## Dependencies

- Ticket 1 (app skeleton, decks, `owner_id`, Supabase).
