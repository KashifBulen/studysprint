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
    <form
      action={formAction}
      className="flex flex-col gap-3 rounded-2xl border border-border bg-surface p-4 shadow-sm"
    >
      <label className="flex flex-col gap-1.5 text-sm">
        <span className="font-medium text-foreground">Deck title</span>
        <input
          name="title"
          type="text"
          autoComplete="off"
          aria-invalid={state.error ? true : undefined}
          className="rounded-xl border border-border bg-background px-3 py-2.5 text-base text-foreground outline-none focus:border-accent"
          placeholder="e.g. Biology midterm"
          disabled={pending}
        />
      </label>
      {state.error ? (
        <p className="text-sm text-danger" role="alert">
          {state.error}
        </p>
      ) : null}
      <button
        type="submit"
        disabled={pending}
        className="rounded-xl bg-accent px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent-hover disabled:opacity-60"
      >
        {pending ? "Creating…" : "Create deck"}
      </button>
    </form>
  );
}
