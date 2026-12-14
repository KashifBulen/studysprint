import { describe, expect, it, vi } from "vitest";
import { createDeck } from "./create";

describe("createDeck", () => {
  it("rejects an empty title and does not insert a row", async () => {
    const insert = vi.fn();

    const result = await createDeck("", "owner-1", insert);

    expect(result).toEqual({ ok: false, error: "Title is required" });
    expect(insert).not.toHaveBeenCalled();
  });

  it("rejects a whitespace-only title and does not insert a row", async () => {
    const insert = vi.fn();

    const result = await createDeck("   ", "owner-1", insert);

    expect(result).toEqual({ ok: false, error: "Title is required" });
    expect(insert).not.toHaveBeenCalled();
  });

  it("inserts a trimmed title for the given owner_id", async () => {
    const deck = {
      id: "deck-1",
      owner_id: "owner-1",
      title: "Chemistry",
      created_at: "2026-01-01T00:00:00.000Z",
    };
    const insert = vi.fn().mockResolvedValue(deck);

    const result = await createDeck("  Chemistry  ", "owner-1", insert);

    expect(insert).toHaveBeenCalledWith({
      owner_id: "owner-1",
      title: "Chemistry",
    });
    expect(result).toEqual({ ok: true, deck });
  });
});
