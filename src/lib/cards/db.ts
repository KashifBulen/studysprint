import { createSupabaseServerClient } from "@/lib/supabase/server";
import type {
  Card,
  CardInsertInput,
  CardUpdateFields,
  OwnedCard,
} from "./types";

const CARD_COLUMNS = "id, deck_id, front, back, box, created_at";

export async function insertCard(input: CardInsertInput): Promise<Card> {
  const supabase = createSupabaseServerClient();
  const { data, error } = await supabase
    .from("cards")
    .insert(input)
    .select(CARD_COLUMNS)
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return data as Card;
}

export async function updateCardRow(
  cardId: string,
  fields: CardUpdateFields,
): Promise<Card> {
  const supabase = createSupabaseServerClient();
  const { data, error } = await supabase
    .from("cards")
    .update(fields)
    .eq("id", cardId)
    .select(CARD_COLUMNS)
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return data as Card;
}

export async function updateCardBox(
  cardId: string,
  box: number,
): Promise<Card> {
  const supabase = createSupabaseServerClient();
  const { data, error } = await supabase
    .from("cards")
    .update({ box })
    .eq("id", cardId)
    .select(CARD_COLUMNS)
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return data as Card;
}

export async function deleteCardRow(cardId: string): Promise<void> {
  const supabase = createSupabaseServerClient();
  const { error } = await supabase.from("cards").delete().eq("id", cardId);

  if (error) {
    throw new Error(error.message);
  }
}

export async function queryCardsByDeck(deckId: string): Promise<Card[]> {
  const supabase = createSupabaseServerClient();
  const { data, error } = await supabase
    .from("cards")
    .select(CARD_COLUMNS)
    .eq("deck_id", deckId)
    .order("created_at", { ascending: true });

  if (error) {
    throw new Error(error.message);
  }

  return (data ?? []) as Card[];
}

export async function getOwnedCard(
  cardId: string,
  ownerId: string,
): Promise<OwnedCard | null> {
  const supabase = createSupabaseServerClient();
  const { data, error } = await supabase
    .from("cards")
    .select("id, deck_id, front, back, box, created_at, decks!inner(owner_id)")
    .eq("id", cardId)
    .eq("decks.owner_id", ownerId)
    .maybeSingle();

  if (error) {
    throw new Error(error.message);
  }

  if (!data) {
    return null;
  }

  const row = data as unknown as Card & {
    decks: { owner_id: string } | { owner_id: string }[];
  };
  const deckRelation = Array.isArray(row.decks) ? row.decks[0] : row.decks;
  if (!deckRelation) {
    return null;
  }

  return {
    id: row.id,
    deck_id: row.deck_id,
    front: row.front,
    back: row.back,
    box: row.box,
    created_at: row.created_at,
    owner_id: deckRelation.owner_id,
  };
}
