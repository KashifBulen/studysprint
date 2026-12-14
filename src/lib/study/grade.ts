import type { Card, CardBoxUpdate, GetOwnedCard } from "@/lib/cards/types";
import { nextBox, type GradeResult } from "./nextBox";

export type GradeCardInput = {
  cardId: string;
  result: GradeResult;
};

export type GradeCardDeps = {
  getOwnedCard: GetOwnedCard;
  updateBox: CardBoxUpdate;
};

export type GradeCardResult =
  | { ok: true; card: Card }
  | { ok: false; error: string };

export async function gradeCard(
  input: GradeCardInput,
  ownerId: string,
  deps: GradeCardDeps,
): Promise<GradeCardResult> {
  const owned = await deps.getOwnedCard(input.cardId, ownerId);
  if (!owned) {
    return { ok: false, error: "Card not found" };
  }

  const box = nextBox(owned.box, input.result);
  const card = await deps.updateBox(input.cardId, box);
  return { ok: true, card };
}
