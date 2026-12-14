import Link from "next/link";
import type { Deck } from "@/lib/decks/types";

export function DeckList({ decks }: { decks: Deck[] }) {
  if (decks.length === 0) {
    return (
      <p className="text-sm text-zinc-600">
        No decks yet. Create one to get started.
      </p>
    );
  }

  return (
    <ul className="flex flex-col gap-2">
      {decks.map((deck) => (
        <li key={deck.id}>
          <Link
            href={`/decks/${deck.id}`}
            className="block rounded border border-zinc-200 bg-white px-3 py-2 text-zinc-900 hover:border-zinc-400"
          >
            {deck.title}
          </Link>
        </li>
      ))}
    </ul>
  );
}
