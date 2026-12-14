"use client";

import Link from "next/link";
import { useState, useTransition } from "react";
import { gradeCardAction } from "@/app/actions/study";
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
      <p className="text-sm text-zinc-600">
        No cards to study.{" "}
        <Link
          href={`/decks/${deckId}`}
          className="underline underline-offset-2"
        >
          Add cards
        </Link>{" "}
        first.
      </p>
    );
  }

  if (done) {
    return (
      <section className="flex flex-col gap-4">
        <h2 className="text-lg font-medium">Session summary</h2>
        <p className="text-sm text-zinc-700">
          Correct: {correct} · Missed: {wrong}
        </p>
        <div className="flex flex-wrap gap-3">
          <Link
            href={`/decks/${deckId}`}
            className="rounded border border-zinc-300 bg-white px-4 py-2 text-sm font-medium text-zinc-900"
          >
            Back to deck
          </Link>
          <a
            href={`/decks/${deckId}/study`}
            className="rounded bg-zinc-900 px-4 py-2 text-sm font-medium text-white"
          >
            Study again
          </a>
        </div>
      </section>
    );
  }

  return (
    <section className="flex flex-col gap-4">
      <p className="text-sm text-zinc-600">
        Card {index + 1} of {total}
      </p>

      <div className="rounded border border-zinc-200 bg-white px-4 py-6">
        <p className="text-xs font-medium uppercase tracking-wide text-zinc-500">
          Front
        </p>
        <p className="mt-2 text-lg font-medium text-zinc-900">{card.front}</p>

        {revealed ? (
          <>
            <p className="mt-6 text-xs font-medium uppercase tracking-wide text-zinc-500">
              Back
            </p>
            <p className="mt-2 text-base text-zinc-800">{card.back}</p>
          </>
        ) : null}
      </div>

      {error ? (
        <p className="text-sm text-red-600" role="alert">
          {error}
        </p>
      ) : null}

      {!revealed ? (
        <button
          type="button"
          onClick={() => setRevealed(true)}
          className="rounded bg-zinc-900 px-4 py-2 text-sm font-medium text-white"
        >
          Reveal
        </button>
      ) : (
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            disabled={pending}
            onClick={() => grade("correct")}
            className="rounded bg-zinc-900 px-4 py-2 text-sm font-medium text-white disabled:opacity-60"
          >
            Got it
          </button>
          <button
            type="button"
            disabled={pending}
            onClick={() => grade("wrong")}
            className="rounded border border-zinc-300 bg-white px-4 py-2 text-sm font-medium text-zinc-900 disabled:opacity-60"
          >
            Missed it
          </button>
        </div>
      )}
    </section>
  );
}
