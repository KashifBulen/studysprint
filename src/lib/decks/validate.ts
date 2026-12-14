export type ValidateDeckTitleResult =
  | { ok: true; title: string }
  | { ok: false; error: string };

export function validateDeckTitle(title: string): ValidateDeckTitleResult {
  const trimmed = title.trim();
  if (!trimmed) {
    return { ok: false, error: "Title is required" };
  }
  return { ok: true, title: trimmed };
}
