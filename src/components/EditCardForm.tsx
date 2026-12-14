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
          className="self-start text-sm font-medium text-accent underline-offset-2 hover:underline"
        >
          Edit
        </button>
      ) : (
        <form action={formAction} className="flex flex-col gap-3">
          <label className="flex flex-col gap-1.5 text-sm">
            <span className="font-medium text-foreground">Front</span>
            <input
              name="front"
              type="text"
              defaultValue={card.front}
              aria-invalid={state.fieldErrors.front ? true : undefined}
              className="rounded-xl border border-border bg-background px-3 py-2.5 text-base text-foreground outline-none focus:border-accent"
              disabled={pending}
            />
            {state.fieldErrors.front ? (
              <span className="text-sm text-danger" role="alert">
                {state.fieldErrors.front}
              </span>
            ) : null}
          </label>

          <label className="flex flex-col gap-1.5 text-sm">
            <span className="font-medium text-foreground">Back</span>
            <input
              name="back"
              type="text"
              defaultValue={card.back}
              aria-invalid={state.fieldErrors.back ? true : undefined}
              className="rounded-xl border border-border bg-background px-3 py-2.5 text-base text-foreground outline-none focus:border-accent"
              disabled={pending}
            />
            {state.fieldErrors.back ? (
              <span className="text-sm text-danger" role="alert">
                {state.fieldErrors.back}
              </span>
            ) : null}
          </label>

          {state.error &&
          !state.fieldErrors.front &&
          !state.fieldErrors.back ? (
            <p className="text-sm text-danger" role="alert">
              {state.error}
            </p>
          ) : null}

          <div className="flex flex-wrap gap-2">
            <button
              type="submit"
              disabled={pending}
              className="rounded-xl bg-accent px-3 py-2 text-sm font-semibold text-white transition-colors hover:bg-accent-hover disabled:opacity-60"
            >
              {pending ? "Saving…" : "Save"}
            </button>
            <button
              type="button"
              onClick={() => setEditing(false)}
              disabled={pending}
              className="rounded-xl border border-border bg-surface px-3 py-2 text-sm font-medium text-foreground"
            >
              Cancel
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
