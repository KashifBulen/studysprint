export function StudyCard({
  front,
  back,
  revealed,
}: {
  front: string;
  back: string;
  revealed: boolean;
}) {
  return (
    <div className="study-flip w-full">
      <div
        className={`study-flip-inner ${revealed ? "is-flipped" : ""}`}
        aria-live="polite"
      >
        <div className="study-flip-face front">
          <p className="text-xs font-semibold uppercase tracking-wide text-accent">
            Question
          </p>
          <p className="mt-3 text-2xl font-semibold leading-snug text-foreground sm:text-3xl">
            {front}
          </p>
          <p className="mt-6 text-sm text-muted">Tap Reveal to flip</p>
        </div>
        <div className="study-flip-face back">
          <p className="text-xs font-semibold uppercase tracking-wide text-accent">
            Answer
          </p>
          <p className="mt-3 text-2xl font-semibold leading-snug text-foreground sm:text-3xl">
            {back}
          </p>
          <p className="mt-6 text-sm text-muted">How did you do?</p>
        </div>
      </div>
    </div>
  );
}
