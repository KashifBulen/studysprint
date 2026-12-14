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
            className="text-sm text-zinc-600 underline-offset-2 hover:underline"
          >
            ← Back to deck
          </Link>
          <h1 className="text-2xl font-semibold tracking-tight">
            Study · {deck.title}
          </h1>
        </header>
        <p className="text-sm text-zinc-600">
          This deck has no cards yet.{" "}
          <Link
            href={`/decks/${deck.id}`}
            className="underline underline-offset-2"
          >
            Add cards
          </Link>{" "}
          to start studying.
        </p>
      </>
    );
  }

  return (
    <>
      <header className="flex flex-col gap-2">
        <Link
          href={`/decks/${deck.id}`}
          className="text-sm text-zinc-600 underline-offset-2 hover:underline"
        >
          ← Back to deck
        </Link>
        <h1 className="text-2xl font-semibold tracking-tight">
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
    <main className="mx-auto flex w-full max-w-lg flex-1 flex-col gap-8 px-4 py-10">
      <Suspense
        fallback={<p className="text-sm text-zinc-600">Loading study…</p>}
      >
        <StudyContent params={params} />
      </Suspense>
    </main>
  );
}
