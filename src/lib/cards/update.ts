import type { Card, CardUpdate, GetOwnedCard } from "./types";
import { validateCard } from "./validate";

export type UpdateCardInput = {
  cardId: string;
  front: string;
  back: string;
};

export type UpdateCardDeps = {
  getOwnedCard: GetOwnedCard;
  update: CardUpdate;
};

export type UpdateCardResult =
  | { ok: true; card: Card }
  | { ok: false; errors: { front?: string; back?: string }; error?: string };

export async function updateCard(
  input: UpdateCardInput,
  ownerId: string,
  deps: UpdateCardDeps,
): Promise<UpdateCardResult> {
  const validation = validateCard({ front: input.front, back: input.back });
  if (!validation.ok) {
    return validation;
  }

  const owned = await deps.getOwnedCard(input.cardId, ownerId);
  if (!owned) {
    return { ok: false, errors: {}, error: "Card not found" };
  }

  const card = await deps.update(input.cardId, {
    front: validation.front,
    back: validation.back,
  });

  return { ok: true, card };
}
