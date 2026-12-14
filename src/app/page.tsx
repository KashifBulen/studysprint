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
        <h2 className="text-base font-semibold text-foreground">Create a deck</h2>
        <CreateDeckForm />
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-base font-semibold text-foreground">Your decks</h2>
        <DeckList decks={decks} />
      </section>
    </>
  );
}

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-lg flex-1 flex-col gap-8 px-4 py-8 sm:py-12">
      <header className="flex flex-col gap-2">
        <p className="text-sm font-medium text-accent">StudySprint</p>
        <h1 className="text-3xl font-semibold tracking-tight text-foreground">
          Your decks
        </h1>
        <p className="text-sm text-muted">
          Build flashcards and study with Leitner boxes — saved in this browser.
        </p>
      </header>

      <Suspense
        fallback={<p className="text-sm text-muted">Loading decks…</p>}
      >
        <DeckSection />
      </Suspense>
    </main>
  );
}
