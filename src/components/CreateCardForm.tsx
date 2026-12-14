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
    <form key={formKey} action={formAction} className="flex flex-col gap-3">
      <label className="flex flex-col gap-1 text-sm">
        <span className="font-medium">Front (question)</span>
        <input
          name="front"
          type="text"
          autoComplete="off"
          className="rounded border border-zinc-300 bg-white px-3 py-2 text-base text-zinc-900"
          placeholder="e.g. What is mitosis?"
          disabled={pending}
        />
        {state.fieldErrors.front ? (
          <span className="text-sm text-red-600" role="alert">
            {state.fieldErrors.front}
          </span>
        ) : null}
      </label>

      <label className="flex flex-col gap-1 text-sm">
        <span className="font-medium">Back (answer)</span>
        <input
          name="back"
          type="text"
          autoComplete="off"
          className="rounded border border-zinc-300 bg-white px-3 py-2 text-base text-zinc-900"
          placeholder="e.g. Cell division"
          disabled={pending}
        />
        {state.fieldErrors.back ? (
          <span className="text-sm text-red-600" role="alert">
            {state.fieldErrors.back}
          </span>
        ) : null}
      </label>

      {state.error && !state.fieldErrors.front && !state.fieldErrors.back ? (
        <p className="text-sm text-red-600" role="alert">
          {state.error}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={pending}
        className="rounded bg-zinc-900 px-4 py-2 text-sm font-medium text-white disabled:opacity-60"
      >
        {pending ? "Saving…" : "Add card"}
      </button>
    </form>
  );
}
