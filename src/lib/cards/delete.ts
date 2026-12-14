import type { CardRemove, GetOwnedCard } from "./types";

export type DeleteCardDeps = {
  getOwnedCard: GetOwnedCard;
  remove: CardRemove;
};

export type DeleteCardResult =
  | { ok: true }
  | { ok: false; error: string };

export async function deleteCard(
  cardId: string,
  ownerId: string,
  deps: DeleteCardDeps,
): Promise<DeleteCardResult> {
  const owned = await deps.getOwnedCard(cardId, ownerId);
  if (!owned) {
    return { ok: false, error: "Card not found" };
  }

  await deps.remove(cardId);
  return { ok: true };
}
