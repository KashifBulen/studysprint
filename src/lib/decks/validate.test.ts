import { describe, expect, it } from "vitest";
import { validateDeckTitle } from "./validate";

describe("validateDeckTitle", () => {
  it('rejects an empty title with "Title is required"', () => {
    const result = validateDeckTitle("");
    expect(result).toEqual({ ok: false, error: "Title is required" });
  });

  it('rejects a whitespace-only title with "Title is required"', () => {
    const result = validateDeckTitle("   ");
    expect(result).toEqual({ ok: false, error: "Title is required" });
  });

  it("accepts a non-empty title and returns the trimmed value", () => {
    const result = validateDeckTitle("  Biology  ");
    expect(result).toEqual({ ok: true, title: "Biology" });
  });
});
