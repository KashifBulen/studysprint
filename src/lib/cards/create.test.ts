import { describe, expect, it, vi } from "vitest";
import { createCard } from "./create";

const ownedDeck = {
  id: "deck-1",
  owner_id: "owner-1",
  title: "Biology",
  created_at: "2026-01-01T00:00:00.000Z",
};

describe("createCard", () => {
  it("rejects invalid front/back and does not insert", async () => {
    const getDeck = vi.fn().mockResolvedValue(ownedDeck);
    const insert = vi.fn();

    const result = await createCard(
      { deckId: "deck-1", front: "", back: "answer" },
      "owner-1",
      { getDeck, insert },
    );

    expect(result).toEqual({
      ok: false,
      errors: { front: "Front is required" },
    });
    expect(insert).not.toHaveBeenCalled();
  });

  it("rejects when the deck is not owned by the current cookie", async () => {
    const getDeck = vi.fn().mockResolvedValue({
      ...ownedDeck,
      owner_id: "someone-else",
    });
    const insert = vi.fn();

    const result = await createCard(
      { deckId: "deck-1", front: "Q", back: "A" },
      "owner-1",
      { getDeck, insert },
    );

    expect(result.ok).toBe(false);
    expect(insert).not.toHaveBeenCalled();
  });

  it("rejects when the deck does not exist", async () => {
    const getDeck = vi.fn().mockResolvedValue(null);
    const insert = vi.fn();

    const result = await createCard(
      { deckId: "missing", front: "Q", back: "A" },
      "owner-1",
      { getDeck, insert },
    );

    expect(result.ok).toBe(false);
    expect(insert).not.toHaveBeenCalled();
  });

  it("inserts a trimmed card with box defaulting to 1", async () => {
    const card = {
      id: "card-1",
      deck_id: "deck-1",
      front: "What is mitosis?",
      back: "Cell division",
      box: 1,
      created_at: "2026-01-02T00:00:00.000Z",
    };
    const getDeck = vi.fn().mockResolvedValue(ownedDeck);
    const insert = vi.fn().mockResolvedValue(card);

    const result = await createCard(
      {
        deckId: "deck-1",
        front: "  What is mitosis?  ",
        back: "  Cell division  ",
      },
      "owner-1",
      { getDeck, insert },
    );

    expect(insert).toHaveBeenCalledWith({
      deck_id: "deck-1",
      front: "What is mitosis?",
      back: "Cell division",
      box: 1,
    });
    expect(result).toEqual({ ok: true, card });
  });
});
