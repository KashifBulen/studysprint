import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { CardList } from "@/components/CardList";
import { CreateCardForm } from "@/components/CreateCardForm";
import { listCards } from "@/lib/cards/list";
import { queryCardsByDeck } from "@/lib/cards/db";
import { getDeckById } from "@/lib/decks/db";
import { getOwnerId } from "@/lib/owner";

async function DeckContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const ownerId = await getOwnerId();
  const result = await listCards(id, ownerId, {
    getDeck: getDeckById,
    queryByDeck: queryCardsByDeck,
  });

  if (!result.ok) {
    notFound();
  }

  const { deck, cards } = result;

  return (
    <>
      <header className="flex flex-col gap-2">
        <Link
          href="/"
          className="text-sm text-zinc-600 underline-offset-2 hover:underline"
        >
          ← All decks
        </Link>
        <h1 className="text-2xl font-semibold tracking-tight">{deck.title}</h1>
        <p className="text-sm text-zinc-600">
          {cards.length === 1 ? "1 card" : `${cards.length} cards`}
        </p>
        {cards.length === 0 ? (
          <p className="text-sm text-zinc-600">
            Study is unavailable until you add cards.
          </p>
        ) : (
          <Link
            href={`/decks/${deck.id}/study`}
            className="inline-flex w-fit rounded bg-zinc-900 px-4 py-2 text-sm font-medium text-white"
          >
            Study
          </Link>
        )}
      </header>

      <section className="flex flex-col gap-3">
        <h2 className="text-lg font-medium">Add a card</h2>
        <CreateCardForm deckId={deck.id} />
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-lg font-medium">Cards</h2>
        <CardList cards={cards} deckId={deck.id} />
      </section>
    </>
  );
}

export default function DeckPage({ params }: PageProps<"/decks/[id]">) {
  return (
    <main className="mx-auto flex w-full max-w-lg flex-1 flex-col gap-8 px-4 py-10">
      <Suspense fallback={<p className="text-sm text-zinc-600">Loading deck…</p>}>
        <DeckContent params={params} />
      </Suspense>
    </main>
  );
}
