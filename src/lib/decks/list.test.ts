import { describe, expect, it } from "vitest";
import { listDecks } from "./list";
import type { Deck } from "./types";

describe("listDecks", () => {
  it("returns only decks matching the current owner_id", async () => {
    const allDecks: Deck[] = [
      {
        id: "d1",
        owner_id: "owner-a",
        title: "Mine",
        created_at: "2026-01-01T00:00:00.000Z",
      },
      {
        id: "d2",
        owner_id: "owner-b",
        title: "Theirs",
        created_at: "2026-01-02T00:00:00.000Z",
      },
      {
        id: "d3",
        owner_id: "owner-a",
        title: "Also mine",
        created_at: "2026-01-03T00:00:00.000Z",
      },
    ];

    const queryByOwner = async (ownerId: string) =>
      allDecks.filter((deck) => deck.owner_id === ownerId);

    const result = await listDecks("owner-a", queryByOwner);

    expect(result).toEqual([
      {
        id: "d1",
        owner_id: "owner-a",
        title: "Mine",
        created_at: "2026-01-01T00:00:00.000Z",
      },
      {
        id: "d3",
        owner_id: "owner-a",
        title: "Also mine",
        created_at: "2026-01-03T00:00:00.000Z",
      },
    ]);
    expect(result.every((deck) => deck.owner_id === "owner-a")).toBe(true);
    expect(result.some((deck) => deck.owner_id === "owner-b")).toBe(false);
  });
});
