"use client";

import { useActionState } from "react";
import {
  createDeckAction,
  type CreateDeckActionState,
} from "@/app/actions/decks";

const initialState: CreateDeckActionState = { error: null };

export function CreateDeckForm() {
  const [state, formAction, pending] = useActionState(
    createDeckAction,
    initialState,
  );

  return (
    <form action={formAction} className="flex flex-col gap-3">
      <label className="flex flex-col gap-1 text-sm">
        <span className="font-medium">Deck title</span>
        <input
          name="title"
          type="text"
          autoComplete="off"
          className="rounded border border-zinc-300 bg-white px-3 py-2 text-base text-zinc-900"
          placeholder="e.g. Biology midterm"
          disabled={pending}
        />
      </label>
      {state.error ? (
        <p className="text-sm text-red-600" role="alert">
          {state.error}
        </p>
      ) : null}
      <button
        type="submit"
        disabled={pending}
        className="rounded bg-zinc-900 px-4 py-2 text-sm font-medium text-white disabled:opacity-60"
      >
        {pending ? "Creating…" : "Create deck"}
      </button>
    </form>
  );
}
