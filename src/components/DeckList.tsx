import Link from "next/link";
import type { Deck } from "@/lib/decks/types";

export function DeckList({ decks }: { decks: Deck[] }) {
  if (decks.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-border bg-surface/70 px-4 py-8 text-center">
        <p className="text-sm font-medium text-foreground">No decks yet</p>
        <p className="mt-1 text-sm text-muted">
          Create one above to get started.
        </p>
      </div>
    );
  }

  return (
    <ul className="flex flex-col gap-2">
      {decks.map((deck) => (
        <li key={deck.id}>
          <Link
            href={`/decks/${deck.id}`}
            className="flex items-center justify-between gap-3 rounded-2xl border border-border bg-surface px-4 py-3 text-foreground shadow-sm transition-colors hover:border-accent/40 hover:bg-accent-soft/40"
          >
            <span className="min-w-0 truncate font-medium">{deck.title}</span>
            <span className="shrink-0 text-sm text-muted">Open</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
