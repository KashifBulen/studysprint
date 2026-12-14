import { describe, expect, it } from "vitest";
import type { Card } from "@/lib/cards/types";
import { buildStudyQueue } from "./queue";

function card(
  overrides: Partial<Card> & Pick<Card, "id" | "box" | "created_at">,
): Card {
  return {
    deck_id: "deck-1",
    front: "front",
    back: "back",
    ...overrides,
  };
}

describe("buildStudyQueue", () => {
  it("returns an empty queue for no cards", () => {
    expect(buildStudyQueue([])).toEqual([]);
  });

  it("orders by box ascending, then created_at ascending", () => {
    const cards = [
      card({ id: "c", box: 3, created_at: "2026-01-03T00:00:00.000Z" }),
      card({ id: "a", box: 1, created_at: "2026-01-02T00:00:00.000Z" }),
      card({ id: "b", box: 1, created_at: "2026-01-01T00:00:00.000Z" }),
      card({ id: "d", box: 2, created_at: "2026-01-04T00:00:00.000Z" }),
    ];

    expect(buildStudyQueue(cards).map((c) => c.id)).toEqual([
      "b",
      "a",
      "d",
      "c",
    ]);
  });

  it("does not mutate the input array", () => {
    const cards = [
      card({ id: "newer", box: 1, created_at: "2026-01-02T00:00:00.000Z" }),
      card({ id: "older", box: 1, created_at: "2026-01-01T00:00:00.000Z" }),
    ];
    const originalOrder = cards.map((c) => c.id);

    buildStudyQueue(cards);

    expect(cards.map((c) => c.id)).toEqual(originalOrder);
  });
});
