"use client";

import Link from "next/link";
import { useState, useTransition } from "react";
import { gradeCardAction } from "@/app/actions/study";
import { StudyCard } from "@/components/StudyCard";
import type { Card } from "@/lib/cards/types";
import { buildStudyQueue } from "@/lib/study/queue";

export function StudySession({
  deckId,
  cards,
}: {
  deckId: string;
  cards: Card[];
}) {
  const [queue] = useState(() => buildStudyQueue(cards));
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [correct, setCorrect] = useState(0);
  const [wrong, setWrong] = useState(0);
  const [done, setDone] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  const card = queue[index];
  const total = queue.length;

  function grade(result: "correct" | "wrong") {
    if (!card || pending) {
      return;
    }

    const cardId = card.id;
    const nextCorrect = result === "correct" ? correct + 1 : correct;
    const nextWrong = result === "wrong" ? wrong + 1 : wrong;
    const nextIndex = index + 1;

    startTransition(async () => {
      setError(null);
      const response = await gradeCardAction(cardId, deckId, result);
      if (response.error) {
        setError(response.error);
        return;
      }

      setCorrect(nextCorrect);
      setWrong(nextWrong);
      if (nextIndex >= total) {
        setDone(true);
        return;
      }
      setIndex(nextIndex);
      setRevealed(false);
    });
  }

  if (total === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-border bg-surface/70 px-4 py-8 text-center">
        <p className="text-sm text-muted">
          No cards to study.{" "}
          <Link
            href={`/decks/${deckId}`}
            className="font-medium text-accent underline-offset-2 hover:underline"
          >
            Add cards
          </Link>{" "}
          first.
        </p>
      </div>
    );
  }

  if (done) {
    return (
      <section className="mx-auto flex w-full max-w-md flex-col gap-5 rounded-2xl border border-border bg-surface p-5 shadow-sm">
        <div>
          <h2 className="text-xl font-semibold text-foreground">
            Session complete
          </h2>
          <p className="mt-2 text-sm text-muted">
            Correct: {correct} · Missed: {wrong}
          </p>
        </div>
        <div className="flex flex-col gap-2 sm:flex-row">
          <Link
            href={`/decks/${deckId}`}
            className="inline-flex flex-1 items-center justify-center rounded-xl border border-border bg-background px-4 py-3 text-sm font-semibold text-foreground"
          >
            Back to deck
          </Link>
          <a
            href={`/decks/${deckId}/study`}
            className="inline-flex flex-1 items-center justify-center rounded-xl bg-accent px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-hover"
          >
            Study again
          </a>
        </div>
      </section>
    );
  }

  const progress = ((index + 1) / total) * 100;

  return (
    <section className="mx-auto flex w-full max-w-md flex-col gap-5">
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between text-sm text-muted">
          <span>
            Card {index + 1} of {total}
          </span>
          <span>Box {card.box}</span>
        </div>
        <div className="h-1.5 overflow-hidden rounded-full bg-border">
          <div
            className="h-full rounded-full bg-accent transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <StudyCard front={card.front} back={card.back} revealed={revealed} />

      {error ? (
        <p className="text-sm text-danger" role="alert">
          {error}
        </p>
      ) : null}

      {!revealed ? (
        <button
          type="button"
          onClick={() => setRevealed(true)}
          className="w-full rounded-xl bg-accent px-4 py-3.5 text-base font-semibold text-white transition-colors hover:bg-accent-hover"
        >
          Reveal
        </button>
      ) : (
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          <button
            type="button"
            disabled={pending}
            onClick={() => grade("correct")}
            className="rounded-xl bg-accent px-4 py-3.5 text-base font-semibold text-white transition-colors hover:bg-accent-hover disabled:opacity-60"
          >
            Got it
          </button>
          <button
            type="button"
            disabled={pending}
            onClick={() => grade("wrong")}
            className="rounded-xl border border-border bg-surface px-4 py-3.5 text-base font-semibold text-foreground disabled:opacity-60"
          >
            Missed it
          </button>
        </div>
      )}
    </section>
  );
}
