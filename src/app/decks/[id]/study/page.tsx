import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { StudySession } from "@/components/StudySession";
import { queryCardsByDeck } from "@/lib/cards/db";
import { listCards } from "@/lib/cards/list";
import { getDeckById } from "@/lib/decks/db";
import { getOwnerId } from "@/lib/owner";

async function StudyContent({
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

  if (cards.length === 0) {
    return (
      <>
        <header className="flex flex-col gap-2">
          <Link
            href={`/decks/${deck.id}`}
            className="w-fit text-sm text-muted underline-offset-2 hover:text-foreground hover:underline"
          >
            ← Back to deck
          </Link>
          <h1 className="text-2xl font-semibold tracking-tight text-foreground">
            Study · {deck.title}
          </h1>
        </header>
        <div className="rounded-2xl border border-dashed border-border bg-surface/70 px-4 py-8 text-center">
          <p className="text-sm text-muted">
            This deck has no cards yet.{" "}
            <Link
              href={`/decks/${deck.id}`}
              className="font-medium text-accent underline-offset-2 hover:underline"
            >
              Add cards
            </Link>{" "}
            to start studying.
          </p>
        </div>
      </>
    );
  }

  return (
    <>
      <header className="mx-auto flex w-full max-w-md flex-col gap-2">
        <Link
          href={`/decks/${deck.id}`}
          className="w-fit text-sm text-muted underline-offset-2 hover:text-foreground hover:underline"
        >
          ← Back to deck
        </Link>
        <h1 className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
          Study · {deck.title}
        </h1>
      </header>

      <StudySession deckId={deck.id} cards={cards} />
    </>
  );
}

export default function StudyPage({
  params,
}: PageProps<"/decks/[id]/study">) {
  return (
    <main className="mx-auto flex w-full max-w-lg flex-1 flex-col gap-6 px-4 py-8 sm:py-12">
      <Suspense
        fallback={<p className="text-sm text-muted">Loading study…</p>}
      >
        <StudyContent params={params} />
      </Suspense>
    </main>
  );
}
