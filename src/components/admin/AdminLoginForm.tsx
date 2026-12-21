'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createSupabaseBrowserClient } from '@/lib/db/browser';

/**
 * Clean staff login form — ZERO hardcoded passwords, ZERO demo autofill buttons.
 */
export function AdminLoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const supabase = createSupabaseBrowserClient();
      const { error: authErr } = await supabase.auth.signInWithPassword({ email, password });
      if (authErr) {
        setError('Invalid credentials or unconfirmed staff account.');
        return;
      }
      router.replace('/admin/overview');
      router.refresh();
    } catch {
      setError('Supabase auth is not configured in this environment yet.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="mt-6 space-y-4">
      <div>
        <label htmlFor="admin-email" className="block text-xs font-semibold text-ink uppercase">
          Staff Email
        </label>
        <input
          id="admin-email"
          type="email"
          autoComplete="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="mt-1.5 h-11 w-full border border-line px-3 text-sm text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
        />
      </div>
      <div>
        <label htmlFor="admin-password" className="block text-xs font-semibold text-ink uppercase">
          Password
        </label>
        <input
          id="admin-password"
          type="password"
          autoComplete="current-password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="mt-1.5 h-11 w-full border border-line px-3 text-sm text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
        />
      </div>
      <button
        type="submit"
        disabled={loading}
        className="h-11 w-full bg-navy-deep text-xs font-semibold tracking-[0.08em] text-white uppercase hover:bg-copper disabled:opacity-60"
      >
        {loading ? 'Signing In...' : 'Sign In'}
      </button>
      {error && (
        <p role="alert" className="text-xs text-copper">
          {error}
        </p>
      )}
    </form>
  );
}
