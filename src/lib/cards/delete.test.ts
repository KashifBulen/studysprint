import { describe, expect, it, vi } from "vitest";
import { deleteCard } from "./delete";

const ownedCard = {
  id: "card-1",
  deck_id: "deck-1",
  front: "Q",
  back: "A",
  box: 1,
  created_at: "2026-01-02T00:00:00.000Z",
  owner_id: "owner-1",
};

describe("deleteCard", () => {
  it("rejects when the card’s deck is not owned by the current cookie", async () => {
    const getOwnedCard = vi.fn().mockResolvedValue(null);
    const remove = vi.fn();

    const result = await deleteCard("card-1", "owner-1", {
      getOwnedCard,
      remove,
    });

    expect(result.ok).toBe(false);
    expect(remove).not.toHaveBeenCalled();
  });

  it("deletes the card when the parent deck is owned", async () => {
    const getOwnedCard = vi.fn().mockResolvedValue(ownedCard);
    const remove = vi.fn().mockResolvedValue(undefined);

    const result = await deleteCard("card-1", "owner-1", {
      getOwnedCard,
      remove,
    });

    expect(remove).toHaveBeenCalledWith("card-1");
    expect(result).toEqual({ ok: true });
  });
});
