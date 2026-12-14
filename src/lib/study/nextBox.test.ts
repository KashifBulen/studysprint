import { describe, expect, it } from "vitest";
import { nextBox } from "./nextBox";

describe("nextBox", () => {
  it.each([1, 2, 3, 4])(
    "moves box %i to the next box on correct",
    (box) => {
      expect(nextBox(box, "correct")).toBe(box + 1);
    },
  );

  it("keeps box 5 at 5 on correct", () => {
    expect(nextBox(5, "correct")).toBe(5);
  });

  it.each([1, 2, 3, 4, 5])(
    "resets box %i to 1 on wrong",
    (box) => {
      expect(nextBox(box, "wrong")).toBe(1);
    },
  );
});
