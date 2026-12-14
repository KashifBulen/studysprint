import { describe, expect, it, vi } from "vitest";
import { updateCard } from "./update";

const ownedCard = {
  id: "card-1",
  deck_id: "deck-1",
  front: "Old front",
  back: "Old back",
  box: 3,
  created_at: "2026-01-02T00:00:00.000Z",
  owner_id: "owner-1",
};

describe("updateCard", () => {
  it("rejects invalid front/back and does not update", async () => {
    const getOwnedCard = vi.fn().mockResolvedValue(ownedCard);
    const update = vi.fn();

    const result = await updateCard(
      { cardId: "card-1", front: "", back: "answer" },
      "owner-1",
      { getOwnedCard, update },
    );

    expect(result).toEqual({
      ok: false,
      errors: { front: "Front is required" },
    });
    expect(update).not.toHaveBeenCalled();
  });

  it("rejects when the card’s deck is not owned by the current cookie", async () => {
    const getOwnedCard = vi.fn().mockResolvedValue(null);
    const update = vi.fn();

    const result = await updateCard(
      { cardId: "card-1", front: "Q", back: "A" },
      "owner-1",
      { getOwnedCard, update },
    );

    expect(result.ok).toBe(false);
    expect(update).not.toHaveBeenCalled();
  });

  it("updates front/back only and does not change box", async () => {
    const updated = {
      ...ownedCard,
      front: "New front",
      back: "New back",
      box: 3,
    };
    const getOwnedCard = vi.fn().mockResolvedValue(ownedCard);
    const update = vi.fn().mockResolvedValue(updated);

    const result = await updateCard(
      {
        cardId: "card-1",
        front: "  New front  ",
        back: "  New back  ",
      },
      "owner-1",
      { getOwnedCard, update },
    );

    expect(update).toHaveBeenCalledWith("card-1", {
      front: "New front",
      back: "New back",
    });
    expect(update.mock.calls[0][1]).not.toHaveProperty("box");
    expect(result).toEqual({ ok: true, card: updated });
    if (result.ok) {
      expect(result.card.box).toBe(3);
    }
  });
});
