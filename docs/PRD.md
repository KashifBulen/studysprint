# StudySprint — PRD (MVP)

## Problem and users

Students and self-learners need a fast way to drill flashcards without accounts, schedules, or AI. StudySprint lets one anonymous browser user create decks, add question/answer cards, and run a self-graded study session that uses Leitner boxes so weaker cards appear first. The MVP is a ~2-hour build: tiny scope, online-only, persisted in Supabase Postgres, deployed on Vercel.

## User stories

1. As a learner, I can open the app and see my decks (tied to an anonymous cookie `owner_id`) so I can pick what to study.
2. As a learner, I can create a deck with a title so I have a place to store cards.
3. As a learner, I can open a deck and add cards (front = question, back = answer) so I can build a study set.
4. As a learner, I can edit a card’s front and back so I can fix mistakes.
5. As a learner, I can delete a card (with confirmation) so I can remove junk.
6. As a learner, I can start Study on a non-empty deck and see cards ordered by Leitner box (lower first) so I practice weak cards first.
7. As a learner, I can reveal the back, then mark **Got it** or **Missed it**, so the card’s box updates correctly and the next card appears.
8. As a learner, when the session ends I see correct/wrong counts and can return to the deck or study again.
9. As a learner, if a deck has no cards, Study is disabled and I see an “Add cards” prompt.

## Acceptance criteria

### Decks
- Creating a deck with an empty title shows an error (e.g. `"Title is required"`) and does not save.
- After a successful create, the new deck appears on the deck list for this browser’s `owner_id`.
- The deck list only shows decks for the current `owner_id` (no public/shared access by URL guess alone).
- Deck title is set at create time and is not editable afterward.
- There is no UI or API path to delete a deck.

### Cards
- Saving a card with an empty front shows `"Front is required"` and does not save.
- Saving a card with an empty back shows `"Back is required"` and does not save.
- Saving a card with front longer than 200 characters shows an error (e.g. `"Front must be 200 characters or fewer"`) and does not save.
- Saving a card with back longer than 200 characters shows an error (e.g. `"Back must be 200 characters or fewer"`) and does not save.
- A newly created card has `box = 1`.
- Editing a card updates front/back; box is unchanged by edit.
- Deleting a card asks for confirmation; after confirm, the card is gone from the deck.
- Card create/edit/delete is validated on the server (client checks may exist, but server is authoritative).

### Study / Leitner
- Study is disabled when the deck has zero cards; the UI prompts to add cards.
- Study queue for a deck is all of that deck’s cards, ordered by `box` ascending, then `created_at` ascending.
- Study UX: show front → user reveals back → user chooses **Got it** or **Missed it** (no typed answers, no timer).
- **Got it** on a card in box `n` sets box to `min(n + 1, 5)`.
- **Missed it** on a card in any box sets box to `1`.
- Box changes persist; after refresh, the card’s box matches the last grade.
- After the last card in the queue, the UI shows session summary with correct count and wrong count, plus a way back to the deck and a way to study again (reload queue from current boxes).

### Done / deploy
- App runs on Vercel against Supabase Postgres.
- Demo path works: create deck → add ≥2 cards → study with box moves → refresh shows persisted boxes.

## Out of scope

- Login, accounts, email, OAuth, multi-user collaboration
- Sharing decks or public links
- Editing deck titles
- Deleting decks
- Images, rich text / markdown, hints, audio
- Import / export / bulk upload
- Stats, charts, streaks, reminders, progress dashboards
- Date-based spaced repetition, due dates, daily limits, “review tomorrow”
- Reset-all-boxes for a deck
- Typed answers, timers, partial credit, keyboard shortcuts as a feature
- Offline / PWA
- AI features or any paid API besides Supabase
- Seed data (empty app is fine)

## Data model

### `decks`

| Column      | Type                     | Notes                                      |
|-------------|--------------------------|--------------------------------------------|
| `id`        | uuid (PK)                | Default generated                          |
| `owner_id`  | uuid / text              | Anonymous id from cookie                   |
| `title`     | text                     | Required, set at create                    |
| `created_at`| timestamptz              | Default `now()`                            |

### `cards`

| Column      | Type                     | Notes                                      |
|-------------|--------------------------|--------------------------------------------|
| `id`        | uuid (PK)                | Default generated                          |
| `deck_id`   | uuid (FK → `decks.id`)   | Required; cascade behavior only if deck rows are removed by ops (app has no deck delete) |
| `front`     | text                     | Required, max 200 chars                    |
| `back`      | text                     | Required, max 200 chars                    |
| `box`       | integer                  | 1–5 inclusive; default `1`                 |
| `created_at`| timestamptz              | Default `now()`                            |

Ownership is enforced via the parent deck’s `owner_id` (cards are not shown/mutated unless the deck belongs to the current cookie).

## Leitner rules (exact)

- Each card has an integer **box** in `{1, 2, 3, 4, 5}`. New cards start in **box 1**.
- **Correct (“Got it”):** `box = min(box + 1, 5)` (box 5 stays at 5).
- **Wrong (“Missed it”):** `box = 1` (always; from any box).
- **Study ordering:** sort by `box` ascending, then `created_at` ascending (oldest first within the same box). Lower boxes are shown before higher boxes.
- No due dates, intervals, or skipping; every card in the deck is in the session queue once per pass, in that order.
- “Study again” rebuilds the queue from current box values using the same ordering.

## Test seams

Logic must be extractable as pure functions (no DB/IO) and covered by Vitest.

### 1. Leitner logic — `nextBox(currentBox, result) → number`

- Pure function; inputs: current box (1–5) and result (`"correct"` | `"wrong"`).
- Implements the rules above; callers persist the returned box.
- Also usable for ordering helpers if needed (e.g. compare two cards by box then `created_at`), but box transition is the required seam.

### 2. Card validation — `validateCard({ front, back }) → { ok: true } | { ok: false, errors: ... }`

- Pure function; no network.
- Enforces: front required, back required, each ≤ 200 characters (after trim for emptiness).
- Error messages must be stable enough for acceptance tests (e.g. `"Front is required"`, `"Back is required"`).
- Server actions / API routes call this before write; UI may call it for inline errors.

---

## Stack (reference)

Next.js (App Router, TypeScript), Tailwind, Supabase Postgres, Vitest, npm, Vercel. Secrets only from `process.env`; `SUPABASE_SECRET_KEY` is server-only.
