import { describe, expect, it } from "vitest";
import { validateCard } from "./validate";

describe("validateCard", () => {
  it('rejects an empty front with "Front is required"', () => {
    const result = validateCard({ front: "", back: "answer" });
    expect(result).toEqual({
      ok: false,
      errors: { front: "Front is required" },
    });
  });

  it('rejects a whitespace-only front with "Front is required"', () => {
    const result = validateCard({ front: "   ", back: "answer" });
    expect(result).toEqual({
      ok: false,
      errors: { front: "Front is required" },
    });
  });

  it('rejects an empty back with "Back is required"', () => {
    const result = validateCard({ front: "question", back: "" });
    expect(result).toEqual({
      ok: false,
      errors: { back: "Back is required" },
    });
  });

  it('rejects a whitespace-only back with "Back is required"', () => {
    const result = validateCard({ front: "question", back: "   " });
    expect(result).toEqual({
      ok: false,
      errors: { back: "Back is required" },
    });
  });

  it("rejects front longer than 200 characters", () => {
    const result = validateCard({ front: "x".repeat(201), back: "answer" });
    expect(result).toEqual({
      ok: false,
      errors: { front: "Front must be 200 characters or fewer" },
    });
  });

  it("rejects back longer than 200 characters", () => {
    const result = validateCard({ front: "question", back: "y".repeat(201) });
    expect(result).toEqual({
      ok: false,
      errors: { back: "Back must be 200 characters or fewer" },
    });
  });

  it("returns both field errors when front and back are invalid", () => {
    const result = validateCard({ front: "", back: "" });
    expect(result).toEqual({
      ok: false,
      errors: {
        front: "Front is required",
        back: "Back is required",
      },
    });
  });

  it("accepts valid front/back and returns trimmed values", () => {
    const result = validateCard({
      front: "  What is 2+2?  ",
      back: "  4  ",
    });
    expect(result).toEqual({
      ok: true,
      front: "What is 2+2?",
      back: "4",
    });
  });

  it("accepts front and back at exactly 200 characters", () => {
    const front = "a".repeat(200);
    const back = "b".repeat(200);
    const result = validateCard({ front, back });
    expect(result).toEqual({ ok: true, front, back });
  });
});
