"use client";

import { useState, useTransition } from "react";
import { deleteCardAction } from "@/app/actions/cards";

export function DeleteCardButton({
  cardId,
  deckId,
}: {
  cardId: string;
  deckId: string;
}) {
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  function onDelete() {
    const confirmed = window.confirm(
      "Delete this card? This cannot be undone.",
    );
    if (!confirmed) {
      return;
    }

    startTransition(async () => {
      const result = await deleteCardAction(cardId, deckId);
      setError(result.error);
    });
  }

  return (
    <span className="inline-flex flex-col items-end gap-1">
      <button
        type="button"
        onClick={onDelete}
        disabled={pending}
        className="text-sm text-red-600 underline-offset-2 hover:underline disabled:opacity-60"
      >
        {pending ? "Deleting…" : "Delete"}
      </button>
      {error ? (
        <span className="text-sm text-red-600" role="alert">
          {error}
        </span>
      ) : null}
    </span>
  );
}
