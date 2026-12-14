import type { Card, CardQueryByDeck } from "./types";
import type { Deck } from "@/lib/decks/types";

export type ListCardsDeps = {
  getDeck: (deckId: string) => Promise<Deck | null>;
  queryByDeck: CardQueryByDeck;
};

export type ListCardsResult =
  | { ok: true; cards: Card[]; deck: Deck }
  | { ok: false; error: string };

export async function listCards(
  deckId: string,
  ownerId: string,
  deps: ListCardsDeps,
): Promise<ListCardsResult> {
  const deck = await deps.getDeck(deckId);
  if (!deck || deck.owner_id !== ownerId) {
    return { ok: false, error: "Deck not found" };
  }

  const cards = await deps.queryByDeck(deckId);
  return { ok: true, cards, deck };
}
