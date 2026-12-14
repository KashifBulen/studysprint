import type { Deck, DeckInsert } from "./types";
import { validateDeckTitle } from "./validate";

export type CreateDeckResult =
  | { ok: true; deck: Deck }
  | { ok: false; error: string };

export async function createDeck(
  title: string,
  ownerId: string,
  insert: DeckInsert,
): Promise<CreateDeckResult> {
  const validation = validateDeckTitle(title);
  if (!validation.ok) {
    return validation;
  }

  const deck = await insert({
    owner_id: ownerId,
    title: validation.title,
  });

  return { ok: true, deck };
}
