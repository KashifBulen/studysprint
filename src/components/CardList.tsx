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
      <p className="text-sm text-zinc-600">
        No cards yet. Add a question and answer above.
      </p>
    );
  }

  return (
    <ul className="flex flex-col gap-3">
      {cards.map((card) => (
        <li
          key={card.id}
          className="flex flex-col gap-3 rounded border border-zinc-200 bg-white px-3 py-3 text-zinc-900"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium">{card.front}</p>
              <p className="mt-1 text-sm text-zinc-600">{card.back}</p>
              <p className="mt-2 text-xs text-zinc-500">Box {card.box}</p>
            </div>
            <DeleteCardButton cardId={card.id} deckId={deckId} />
          </div>
          <EditCardForm card={card} deckId={deckId} />
        </li>
      ))}
    </ul>
  );
}
