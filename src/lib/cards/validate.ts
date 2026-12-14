export type ValidateCardInput = {
  front: string;
  back: string;
};

export type ValidateCardResult =
  | { ok: true; front: string; back: string }
  | { ok: false; errors: { front?: string; back?: string } };

const MAX_LENGTH = 200;

export function validateCard(input: ValidateCardInput): ValidateCardResult {
  const front = input.front.trim();
  const back = input.back.trim();
  const errors: { front?: string; back?: string } = {};

  if (!front) {
    errors.front = "Front is required";
  } else if (front.length > MAX_LENGTH) {
    errors.front = "Front must be 200 characters or fewer";
  }

  if (!back) {
    errors.back = "Back is required";
  } else if (back.length > MAX_LENGTH) {
    errors.back = "Back must be 200 characters or fewer";
  }

  if (errors.front || errors.back) {
    return { ok: false, errors };
  }

  return { ok: true, front, back };
}
