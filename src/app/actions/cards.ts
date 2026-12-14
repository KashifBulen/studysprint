"use server";

import { revalidatePath } from "next/cache";
import { createCard } from "@/lib/cards/create";
import { deleteCard } from "@/lib/cards/delete";
import {
  deleteCardRow,
  getOwnedCard,
  insertCard,
  updateCardRow,
} from "@/lib/cards/db";
import { updateCard } from "@/lib/cards/update";
import { getDeckById } from "@/lib/decks/db";
import { getOwnerId } from "@/lib/owner";

export type CardFormState = {
  error: string | null;
  fieldErrors: { front?: string; back?: string };
};

const emptyFieldErrors = {};

function firstError(
  errors: { front?: string; back?: string },
  fallback?: string,
): string {
  return errors.front ?? errors.back ?? fallback ?? "Something went wrong";
}

export async function createCardAction(
  deckId: string,
  _prev: CardFormState,
  formData: FormData,
): Promise<CardFormState> {
  const ownerId = await getOwnerId();
  const result = await createCard(
    {
      deckId,
      front: String(formData.get("front") ?? ""),
      back: String(formData.get("back") ?? ""),
    },
    ownerId,
    { getDeck: getDeckById, insert: insertCard },
  );

  if (!result.ok) {
    return {
      error: firstError(result.errors, result.error),
      fieldErrors: result.errors,
    };
  }

  revalidatePath(`/decks/${deckId}`);
  return { error: null, fieldErrors: emptyFieldErrors };
}

export async function updateCardAction(
  cardId: string,
  deckId: string,
  _prev: CardFormState,
  formData: FormData,
): Promise<CardFormState> {
  const ownerId = await getOwnerId();
  const result = await updateCard(
    {
      cardId,
      front: String(formData.get("front") ?? ""),
      back: String(formData.get("back") ?? ""),
    },
    ownerId,
    { getOwnedCard, update: updateCardRow },
  );

  if (!result.ok) {
    return {
      error: firstError(result.errors, result.error),
      fieldErrors: result.errors,
    };
  }

  revalidatePath(`/decks/${deckId}`);
  return { error: null, fieldErrors: emptyFieldErrors };
}

export async function deleteCardAction(
  cardId: string,
  deckId: string,
): Promise<{ error: string | null }> {
  const ownerId = await getOwnerId();
  const result = await deleteCard(cardId, ownerId, {
    getOwnedCard,
    remove: deleteCardRow,
  });

  if (!result.ok) {
    return { error: result.error };
  }

  revalidatePath(`/decks/${deckId}`);
  return { error: null };
}
