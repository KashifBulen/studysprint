export type GradeResult = "correct" | "wrong";

export function nextBox(currentBox: number, result: GradeResult): number {
  if (result === "wrong") {
    return 1;
  }
  return Math.min(currentBox + 1, 5);
}
