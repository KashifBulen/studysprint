"use server";

import { revalidatePath } from "next/cache";
import { getOwnedCard, updateCardBox } from "@/lib/cards/db";
import { getOwnerId } from "@/lib/owner";
import { gradeCard } from "@/lib/study/grade";
import type { GradeResult } from "@/lib/study/nextBox";

export type GradeCardActionResult = {
  error: string | null;
};

export async function gradeCardAction(
  cardId: string,
  deckId: string,
  result: GradeResult,
): Promise<GradeCardActionResult> {
  const ownerId = await getOwnerId();
  const graded = await gradeCard(
    { cardId, result },
    ownerId,
    { getOwnedCard, updateBox: updateCardBox },
  );

  if (!graded.ok) {
    return { error: graded.error };
  }

  revalidatePath(`/decks/${deckId}`);
  revalidatePath(`/decks/${deckId}/study`);
  return { error: null };
}
