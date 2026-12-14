-- StudySprint Ticket 1 — decks table (PRD shape).
-- If you already created an older decks/cards schema (e.g. `name` instead of
-- `title`, no `owner_id`), run the RESET block once, then the CREATE block.

-- === RESET (only if an old decks table exists) ===
drop table if exists public.cards;
drop table if exists public.decks;

-- === CREATE ===
create table public.decks (
  id uuid primary key default gen_random_uuid(),
  owner_id text not null,
  title text not null,
  created_at timestamptz not null default now()
);

create index if not exists decks_owner_id_idx on public.decks (owner_id);
