# Ticket 4 — Polished UI

## Goal

Polish the existing decks, cards, and study flows into a clear, usable UI that matches the MVP stories—empty states, validation feedback, confirmations, and study session chrome—without adding out-of-scope features.

## Acceptance criteria

- Deck list and create flow are clear: empty list state, title required error visible inline, successful create reflected immediately in the list.
- Deck detail shows cards with create/edit/delete; delete requires confirmation; validation errors for front/back are visible and actionable.
- Study entry: Study control disabled with an “Add cards” prompt when the deck is empty; enabled when the deck has cards.
- Study session UI clearly supports front → reveal → Got it / Missed it → next card, then summary with correct/wrong counts and links to return to the deck or study again.
- Layout works on desktop and mobile; no login, sharing, stats dashboards, or other out-of-scope chrome.
- Visual polish stays within the existing stack (Next.js + Tailwind); no new npm packages without asking.

## Tests required

- No new pure-logic seams required beyond tickets 1–3; keep existing Vitest suites green.
- Smoke / manual checklist: create deck → add ≥2 cards → study with box moves → edit/delete card → empty-deck Study disabled — all flows readable and free of broken empty states.

## Dependencies

- Ticket 1 (decks list/create).
- Ticket 2 (cards CRUD + validation messages).
- Ticket 3 (study mode + summary).
