# Ticket 3 — Study mode with Leitner boxes

## Goal

Run a self-graded study session on a non-empty deck: cards ordered by Leitner box (lower first), reveal → Got it / Missed it, persist box updates, and show a session summary with option to study again.

## Acceptance criteria

- Study is disabled when the deck has zero cards; the UI prompts to add cards.
- Study queue for a deck is all of that deck’s cards, ordered by `box` ascending, then `created_at` ascending.
- Study UX: show front → user reveals back → user chooses **Got it** or **Missed it** (no typed answers, no timer).
- **Got it** on a card in box `n` sets box to `min(n + 1, 5)`.
- **Missed it** on a card in any box sets box to `1`.
- Box changes persist; after refresh, the card’s box matches the last grade.
- After the last card in the queue, the UI shows session summary with correct count and wrong count, plus a way back to the deck and a way to study again (reload queue from current boxes).

## Tests required

- Pure `nextBox(currentBox, result)` covered by Vitest for correct/wrong across boxes 1–5 (including box 5 staying at 5 on correct, and any box → 1 on wrong).
- Ordering helper or study-queue builder: sort by `box` asc, then `created_at` asc (Vitest, no DB/IO).
- Grade/persist path updates the card’s box to the value returned by `nextBox` (server-side).

## Dependencies

- Ticket 1 (decks, ownership, Supabase).
- Ticket 2 (cards with `box`, non-empty decks).
