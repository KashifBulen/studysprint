import { Suspense } from "react";
import { CreateDeckForm } from "@/components/CreateDeckForm";
import { DeckList } from "@/components/DeckList";
import { listDecks } from "@/lib/decks/list";
import { queryDecksByOwner } from "@/lib/decks/db";
import { getOwnerId } from "@/lib/owner";

async function DeckSection() {
  const ownerId = await getOwnerId();
  const decks = await listDecks(ownerId, queryDecksByOwner);

  return (
    <>
      <section className="flex flex-col gap-3">
        <h2 className="text-lg font-medium">Create a deck</h2>
        <CreateDeckForm />
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-lg font-medium">Your decks</h2>
        <DeckList decks={decks} />
      </section>
    </>
  );
}

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-lg flex-1 flex-col gap-8 px-4 py-10">
      <header className="flex flex-col gap-1">
        <h1 className="text-2xl font-semibold tracking-tight">StudySprint</h1>
        <p className="text-sm text-zinc-600">Your decks for this browser.</p>
      </header>

      <Suspense fallback={<p className="text-sm text-zinc-600">Loading decks…</p>}>
        <DeckSection />
      </Suspense>
    </main>
  );
}
