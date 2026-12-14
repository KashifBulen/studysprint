"use client";

import { useActionState, useState } from "react";
import {
  updateCardAction,
  type CardFormState,
} from "@/app/actions/cards";
import type { Card } from "@/lib/cards/types";

const initialState: CardFormState = { error: null, fieldErrors: {} };

export function EditCardForm({
  card,
  deckId,
}: {
  card: Card;
  deckId: string;
}) {
  const [editing, setEditing] = useState(false);
  const boundUpdate = updateCardAction.bind(null, card.id, deckId);
  const [state, formAction, pending] = useActionState(
    async (prev: CardFormState, formData: FormData) => {
      const next = await boundUpdate(prev, formData);
      if (!next.error) {
        setEditing(false);
      }
      return next;
    },
    initialState,
  );

  return (
    <div className="flex flex-col items-stretch gap-2">
      {!editing ? (
        <button
          type="button"
          onClick={() => setEditing(true)}
          className="self-start text-sm text-zinc-600 underline-offset-2 hover:underline"
        >
          Edit
        </button>
      ) : (
        <form action={formAction} className="flex flex-col gap-2">
          <label className="flex flex-col gap-1 text-sm">
            <span className="font-medium">Front</span>
            <input
              name="front"
              type="text"
              defaultValue={card.front}
              className="rounded border border-zinc-300 bg-white px-3 py-2 text-base text-zinc-900"
              disabled={pending}
            />
            {state.fieldErrors.front ? (
              <span className="text-sm text-red-600" role="alert">
                {state.fieldErrors.front}
              </span>
            ) : null}
          </label>

          <label className="flex flex-col gap-1 text-sm">
            <span className="font-medium">Back</span>
            <input
              name="back"
              type="text"
              defaultValue={card.back}
              className="rounded border border-zinc-300 bg-white px-3 py-2 text-base text-zinc-900"
              disabled={pending}
            />
            {state.fieldErrors.back ? (
              <span className="text-sm text-red-600" role="alert">
                {state.fieldErrors.back}
              </span>
            ) : null}
          </label>

          {state.error &&
          !state.fieldErrors.front &&
          !state.fieldErrors.back ? (
            <p className="text-sm text-red-600" role="alert">
              {state.error}
            </p>
          ) : null}

          <div className="flex gap-2">
            <button
              type="submit"
              disabled={pending}
              className="rounded bg-zinc-900 px-3 py-1.5 text-sm font-medium text-white disabled:opacity-60"
            >
              {pending ? "Saving…" : "Save"}
            </button>
            <button
              type="button"
              onClick={() => setEditing(false)}
              disabled={pending}
              className="rounded border border-zinc-300 px-3 py-1.5 text-sm text-zinc-700"
            >
              Cancel
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
