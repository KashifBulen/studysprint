export type Card = {
  id: string;
  deck_id: string;
  front: string;
  back: string;
  box: number;
  created_at: string;
};

/** Card row plus parent deck owner, used for ownership checks. */
export type OwnedCard = Card & {
  owner_id: string;
};

export type CardInsertInput = {
  deck_id: string;
  front: string;
  back: string;
  box: number;
};

export type CardUpdateFields = {
  front: string;
  back: string;
};

export type CardInsert = (input: CardInsertInput) => Promise<Card>;

export type CardUpdate = (
  cardId: string,
  fields: CardUpdateFields,
) => Promise<Card>;

export type CardBoxUpdate = (cardId: string, box: number) => Promise<Card>;

export type CardRemove = (cardId: string) => Promise<void>;

export type GetOwnedCard = (
  cardId: string,
  ownerId: string,
) => Promise<OwnedCard | null>;

export type CardQueryByDeck = (deckId: string) => Promise<Card[]>;
