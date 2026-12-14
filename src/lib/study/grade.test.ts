import { describe, expect, it, vi } from "vitest";
import { gradeCard } from "./grade";

const ownedCard = {
  id: "card-1",
  deck_id: "deck-1",
  front: "Q",
  back: "A",
  box: 3,
  created_at: "2026-01-02T00:00:00.000Z",
  owner_id: "owner-1",
};

describe("gradeCard", () => {
  it("rejects when the card’s deck is not owned by the current cookie", async () => {
    const getOwnedCard = vi.fn().mockResolvedValue(null);
    const updateBox = vi.fn();

    const result = await gradeCard(
      { cardId: "card-1", result: "correct" },
      "owner-1",
      { getOwnedCard, updateBox },
    );

    expect(result.ok).toBe(false);
    expect(updateBox).not.toHaveBeenCalled();
  });

  it("persists box from nextBox on correct", async () => {
    const updated = { ...ownedCard, box: 4 };
    const getOwnedCard = vi.fn().mockResolvedValue(ownedCard);
    const updateBox = vi.fn().mockResolvedValue(updated);

    const result = await gradeCard(
      { cardId: "card-1", result: "correct" },
      "owner-1",
      { getOwnedCard, updateBox },
    );

    expect(updateBox).toHaveBeenCalledWith("card-1", 4);
    expect(result).toEqual({ ok: true, card: updated });
  });

  it("persists box 1 from nextBox on wrong", async () => {
    const updated = { ...ownedCard, box: 1 };
    const getOwnedCard = vi.fn().mockResolvedValue(ownedCard);
    const updateBox = vi.fn().mockResolvedValue(updated);

    const result = await gradeCard(
      { cardId: "card-1", result: "wrong" },
      "owner-1",
      { getOwnedCard, updateBox },
    );

    expect(updateBox).toHaveBeenCalledWith("card-1", 1);
    expect(result).toEqual({ ok: true, card: updated });
  });

  it("keeps box 5 at 5 when graded correct", async () => {
    const box5 = { ...ownedCard, box: 5 };
    const updated = { ...box5, box: 5 };
    const getOwnedCard = vi.fn().mockResolvedValue(box5);
    const updateBox = vi.fn().mockResolvedValue(updated);

    const result = await gradeCard(
      { cardId: "card-1", result: "correct" },
      "owner-1",
      { getOwnedCard, updateBox },
    );

    expect(updateBox).toHaveBeenCalledWith("card-1", 5);
    expect(result).toEqual({ ok: true, card: updated });
  });
});
