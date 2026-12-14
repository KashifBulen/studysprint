import { createSupabaseServerClient } from "@/lib/supabase/server";
import type { Deck, DeckInsertInput } from "./types";

export async function insertDeck(input: DeckInsertInput): Promise<Deck> {
  const supabase = createSupabaseServerClient();
  const { data, error } = await supabase
    .from("decks")
    .insert(input)
    .select("id, owner_id, title, created_at")
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return data as Deck;
}

export async function queryDecksByOwner(ownerId: string): Promise<Deck[]> {
  const supabase = createSupabaseServerClient();
  const { data, error } = await supabase
    .from("decks")
    .select("id, owner_id, title, created_at")
    .eq("owner_id", ownerId)
    .order("created_at", { ascending: true });

  if (error) {
    throw new Error(error.message);
  }

  return (data ?? []) as Deck[];
}

export async function getDeckById(deckId: string): Promise<Deck | null> {
  const supabase = createSupabaseServerClient();
  const { data, error } = await supabase
    .from("decks")
    .select("id, owner_id, title, created_at")
    .eq("id", deckId)
    .maybeSingle();

  if (error) {
    throw new Error(error.message);
  }

  return (data as Deck | null) ?? null;
}
