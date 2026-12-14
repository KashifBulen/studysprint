import type { Card } from "@/lib/cards/types";
import { DeleteCardButton } from "@/components/DeleteCardButton";
import { EditCardForm } from "@/components/EditCardForm";

export function CardList({
  cards,
  deckId,
}: {
  cards: Card[];
  deckId: string;
}) {
  if (cards.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-border bg-surface/70 px-4 py-8 text-center">
        <p className="text-sm font-medium text-foreground">No cards yet</p>
        <p className="mt-1 text-sm text-muted">
          Add a question and answer above.
        </p>
      </div>
    );
  }

  return (
    <ul className="flex flex-col gap-3">
      {cards.map((card) => (
        <li
          key={card.id}
          className="flex flex-col gap-3 rounded-2xl border border-border bg-surface px-4 py-4 text-foreground shadow-sm"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0 flex-1">
              <p className="text-base font-medium leading-snug">{card.front}</p>
              <p className="mt-1.5 text-sm text-muted">{card.back}</p>
              <p className="mt-3 inline-flex rounded-lg bg-accent-soft px-2 py-0.5 text-xs font-medium text-accent">
                Box {card.box}
              </p>
            </div>
            <DeleteCardButton cardId={card.id} deckId={deckId} />
          </div>
          <EditCardForm card={card} deckId={deckId} />
        </li>
      ))}
    </ul>
  );
}
