'use client';

export default function GlobalError({
  reset,
}: {
  readonly error: Error & { digest?: string };
  readonly reset: () => void;
}) {
  return (
    <main className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center px-6 text-center">
      <h1 className="font-display text-3xl font-bold tracking-tight text-navy">
        Something went wrong
      </h1>
      <p className="mt-3 text-sm text-muted">
        We could not load this page right now. Please try again.
      </p>
      <button
        type="button"
        onClick={reset}
        className="mt-6 rounded-[2px] bg-navy px-6 py-3 text-xs font-semibold tracking-wider text-white uppercase focus-visible:ring-2 focus-visible:ring-navy focus-visible:ring-offset-2 focus-visible:outline-none"
      >
        Try again
      </button>
    </main>
  );
}
