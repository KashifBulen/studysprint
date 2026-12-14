import type { Card } from "@/lib/cards/types";

export function buildStudyQueue(cards: Card[]): Card[] {
  return [...cards].sort((a, b) => {
    if (a.box !== b.box) {
      return a.box - b.box;
    }
    return a.created_at.localeCompare(b.created_at);
  });
}
