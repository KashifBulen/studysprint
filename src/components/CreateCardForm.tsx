"use client";

import { useActionState, useState } from "react";
import {
  createCardAction,
  type CardFormState,
} from "@/app/actions/cards";

const initialState: CardFormState = { error: null, fieldErrors: {} };

export function CreateCardForm({ deckId }: { deckId: string }) {
  const [formKey, setFormKey] = useState(0);
  const boundCreate = createCardAction.bind(null, deckId);
  const [state, formAction, pending] = useActionState(
    async (prev: CardFormState, formData: FormData) => {
      const next = await boundCreate(prev, formData);
      if (!next.error) {
        setFormKey((key) => key + 1);
      }
      return next;
    },
    initialState,
  );

  return (
    <form
      key={formKey}
      action={formAction}
      className="flex flex-col gap-3 rounded-2xl border border-border bg-surface p-4 shadow-sm"
    >
      <label className="flex flex-col gap-1.5 text-sm">
        <span className="font-medium text-foreground">Front (question)</span>
        <input
          name="front"
          type="text"
          autoComplete="off"
          aria-invalid={state.fieldErrors.front ? true : undefined}
          className="rounded-xl border border-border bg-background px-3 py-2.5 text-base text-foreground outline-none focus:border-accent"
          placeholder="e.g. What is mitosis?"
          disabled={pending}
        />
        {state.fieldErrors.front ? (
          <span className="text-sm text-danger" role="alert">
            {state.fieldErrors.front}
          </span>
        ) : null}
      </label>

      <label className="flex flex-col gap-1.5 text-sm">
        <span className="font-medium text-foreground">Back (answer)</span>
        <input
          name="back"
          type="text"
          autoComplete="off"
          aria-invalid={state.fieldErrors.back ? true : undefined}
          className="rounded-xl border border-border bg-background px-3 py-2.5 text-base text-foreground outline-none focus:border-accent"
          placeholder="e.g. Cell division"
          disabled={pending}
        />
        {state.fieldErrors.back ? (
          <span className="text-sm text-danger" role="alert">
            {state.fieldErrors.back}
          </span>
        ) : null}
      </label>

      {state.error && !state.fieldErrors.front && !state.fieldErrors.back ? (
        <p className="text-sm text-danger" role="alert">
          {state.error}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={pending}
        className="rounded-xl bg-accent px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent-hover disabled:opacity-60"
      >
        {pending ? "Saving…" : "Add card"}
      </button>
    </form>
  );
}
