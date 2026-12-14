import type { Deck } from "@/lib/decks/types";
import type { Card, CardInsert } from "./types";
import { validateCard } from "./validate";

export type CreateCardInput = {
  deckId: string;
  front: string;
  back: string;
};

export type CreateCardDeps = {
  getDeck: (deckId: string) => Promise<Deck | null>;
  insert: CardInsert;
};

export type CreateCardResult =
  | { ok: true; card: Card }
  | { ok: false; errors: { front?: string; back?: string }; error?: string };

export async function createCard(
  input: CreateCardInput,
  ownerId: string,
  deps: CreateCardDeps,
): Promise<CreateCardResult> {
  const validation = validateCard({ front: input.front, back: input.back });
  if (!validation.ok) {
    return validation;
  }

  const deck = await deps.getDeck(input.deckId);
  if (!deck || deck.owner_id !== ownerId) {
    return { ok: false, errors: {}, error: "Deck not found" };
  }

  const card = await deps.insert({
    deck_id: input.deckId,
    front: validation.front,
    back: validation.back,
    box: 1,
  });

  return { ok: true, card };
}
