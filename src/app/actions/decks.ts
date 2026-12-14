"use server";

import { revalidatePath } from "next/cache";
import { createDeck } from "@/lib/decks/create";
import { insertDeck } from "@/lib/decks/db";
import { getOwnerId } from "@/lib/owner";

export type CreateDeckActionState = {
  error: string | null;
};

export async function createDeckAction(
  _prev: CreateDeckActionState,
  formData: FormData,
): Promise<CreateDeckActionState> {
  const title = String(formData.get("title") ?? "");
  const ownerId = await getOwnerId();
  const result = await createDeck(title, ownerId, insertDeck);

  if (!result.ok) {
    return { error: result.error };
  }

  revalidatePath("/");
  return { error: null };
}
