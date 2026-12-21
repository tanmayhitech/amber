'use client';

import { useState } from 'react';

export function NewsletterForm() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'done' | 'error'>('idle');
  const [message, setMessage] = useState('');

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('submitting');
    setMessage('');
    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, source: 'footer' }),
      });
      const json = (await res.json()) as { error?: { message?: string } };
      if (!res.ok) {
        setStatus('error');
        setMessage(json.error?.message ?? 'Could not subscribe right now.');
        return;
      }
      setStatus('done');
      setMessage('Subscribed. We will share new finish launches and shade updates.');
      setEmail('');
    } catch {
      setStatus('error');
      setMessage('Network error. Please retry.');
    }
  }

  return (
    <form onSubmit={onSubmit} className="mt-4 flex flex-col gap-2 sm:flex-row">
      <label className="sr-only" htmlFor="footer-email">
        Email address
      </label>
      <input
        id="footer-email"
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="name@company.com"
        className="h-10 flex-1 border border-white/25 bg-white/10 px-3 text-sm text-white placeholder:text-white/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-copper-soft"
      />
      <button
        type="submit"
        disabled={status === 'submitting'}
        className="h-10 shrink-0 bg-copper px-4 text-xs font-semibold tracking-[0.08em] text-white uppercase transition-colors hover:bg-white hover:text-navy-deep disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      >
        {status === 'submitting' ? 'Saving...' : 'Subscribe'}
      </button>
      {message && (
        <p
          role="status"
          className={`text-xs sm:col-span-2 ${status === 'error' ? 'text-copper-soft' : 'text-white/80'}`}
        >
          {message}
        </p>
      )}
    </form>
  );
}
