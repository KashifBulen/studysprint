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
  const empty = cards.length === 0;

  return (
    <>
      <header className="flex flex-col gap-3">
        <Link
          href="/"
          className="w-fit text-sm text-muted underline-offset-2 hover:text-foreground hover:underline"
        >
          ← All decks
        </Link>
        <div className="flex flex-col gap-1">
          <h1 className="text-3xl font-semibold tracking-tight text-foreground">
            {deck.title}
          </h1>
          <p className="text-sm text-muted">
            {cards.length === 1 ? "1 card" : `${cards.length} cards`}
          </p>
        </div>

        {empty ? (
          <div className="rounded-2xl border border-dashed border-border bg-surface/70 px-4 py-4">
            <button
              type="button"
              disabled
              className="w-full rounded-xl bg-accent/40 px-4 py-2.5 text-sm font-semibold text-white opacity-70 sm:w-auto"
            >
              Study
            </button>
            <p className="mt-2 text-sm text-muted">
              Add cards below to enable Study.
            </p>
          </div>
        ) : (
          <Link
            href={`/decks/${deck.id}/study`}
            className="inline-flex w-full items-center justify-center rounded-xl bg-accent px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent-hover sm:w-auto"
          >
            Study
          </Link>
        )}
      </header>

      <section className="flex flex-col gap-3">
        <h2 className="text-base font-semibold text-foreground">Add a card</h2>
        <CreateCardForm deckId={deck.id} />
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-base font-semibold text-foreground">Cards</h2>
        <CardList cards={cards} deckId={deck.id} />
      </section>
    </>
  );
}

export default function DeckPage({ params }: PageProps<"/decks/[id]">) {
  return (
    <main className="mx-auto flex w-full max-w-lg flex-1 flex-col gap-8 px-4 py-8 sm:py-12">
      <Suspense fallback={<p className="text-sm text-muted">Loading deck…</p>}>
        <DeckContent params={params} />
      </Suspense>
    </main>
  );
}
