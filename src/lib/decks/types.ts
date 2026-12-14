export type Deck = {
  id: string;
  owner_id: string;
  title: string;
  created_at: string;
};

export type DeckInsertInput = {
  owner_id: string;
  title: string;
};

export type DeckInsert = (deck: DeckInsertInput) => Promise<Deck>;

export type DeckQuery = (ownerId: string) => Promise<Deck[]>;
