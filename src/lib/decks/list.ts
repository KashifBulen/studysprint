import type { Deck, DeckQuery } from "./types";

export async function listDecks(
  ownerId: string,
  queryByOwner: DeckQuery,
): Promise<Deck[]> {
  return queryByOwner(ownerId);
}
