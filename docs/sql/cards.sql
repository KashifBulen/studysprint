-- StudySprint Ticket 2 — cards table (PRD shape).
-- Requires public.decks from docs/sql/decks.sql.

create table if not exists public.cards (
  id uuid primary key default gen_random_uuid(),
  deck_id uuid not null references public.decks (id),
  front text not null,
  back text not null,
  box integer not null default 1 check (box >= 1 and box <= 5),
  created_at timestamptz not null default now()
);

create index if not exists cards_deck_id_idx on public.cards (deck_id);
