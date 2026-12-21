import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center px-6 text-center">
      <p className="text-xs font-semibold tracking-widest text-copper uppercase">404</p>
      <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-navy">
        Page not found
      </h1>
      <p className="mt-3 text-sm text-muted">
        The page you requested does not exist or may have moved.
      </p>
      <Link
        href="/"
        className="mt-6 inline-block rounded-[2px] bg-navy px-6 py-3 text-xs font-semibold tracking-wider text-white uppercase focus-visible:ring-2 focus-visible:ring-navy focus-visible:ring-offset-2 focus-visible:outline-none"
      >
        Back to Home
      </Link>
    </main>
  );
}
