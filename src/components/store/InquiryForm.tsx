'use client';

import { useState } from 'react';

export function InquiryForm() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'ok' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    setStatus('sending');
    setFeedback('');
    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          inquiryType: String(formData.get('inquiryType') ?? 'bulk_quote'),
          fullName: String(formData.get('fullName') ?? ''),
          companyName: String(formData.get('companyName') ?? ''),
          email: String(formData.get('email') ?? ''),
          phone: String(formData.get('phone') ?? ''),
          city: String(formData.get('city') ?? ''),
          gstin: String(formData.get('gstin') ?? ''),
          message: String(formData.get('message') ?? ''),
        }),
      });
      const json = (await res.json()) as { error?: { message?: string } };
      if (!res.ok) {
        setStatus('error');
        setFeedback(json.error?.message ?? 'Could not submit inquiry.');
        return;
      }
      setStatus('ok');
      setFeedback(
        'Inquiry received. Our Kanpur team will respond with rates and dispatch lead time.',
      );
      e.currentTarget.reset();
    } catch {
      setStatus('error');
      setFeedback('Network error. Please retry.');
    }
  }

  return (
    <form onSubmit={onSubmit} className="mt-6 space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="inq-type" className="block text-xs font-semibold text-ink uppercase">
            Inquiry Type
          </label>
          <select
            id="inq-type"
            name="inquiryType"
            className="mt-1.5 h-11 w-full border border-line bg-white px-3 text-sm text-ink"
          >
            <option value="bulk_quote">Bulk / Project GST Quote</option>
            <option value="dealer">Dealer / Distributor</option>
            <option value="technical">Application / Surface Guidance</option>
            <option value="general">General Question</option>
          </select>
        </div>
        <div>
          <label htmlFor="inq-name" className="block text-xs font-semibold text-ink uppercase">
            Full Name
          </label>
          <input
            id="inq-name"
            name="fullName"
            required
            className="mt-1.5 h-11 w-full border border-line px-3 text-sm text-ink"
          />
        </div>
        <div>
          <label htmlFor="inq-company" className="block text-xs font-semibold text-ink uppercase">
            Company / Firm (Optional)
          </label>
          <input
            id="inq-company"
            name="companyName"
            className="mt-1.5 h-11 w-full border border-line px-3 text-sm text-ink"
          />
        </div>
        <div>
          <label htmlFor="inq-email" className="block text-xs font-semibold text-ink uppercase">
            Email
          </label>
          <input
            id="inq-email"
            name="email"
            type="email"
            required
            className="mt-1.5 h-11 w-full border border-line px-3 text-sm text-ink"
          />
        </div>
        <div>
          <label htmlFor="inq-phone" className="block text-xs font-semibold text-ink uppercase">
            Phone / WhatsApp
          </label>
          <input
            id="inq-phone"
            name="phone"
            className="mt-1.5 h-11 w-full border border-line px-3 text-sm text-ink"
          />
        </div>
        <div>
          <label htmlFor="inq-gstin" className="block text-xs font-semibold text-ink uppercase">
            GSTIN (Optional)
          </label>
          <input
            id="inq-gstin"
            name="gstin"
            maxLength={15}
            className="mt-1.5 h-11 w-full border border-line px-3 text-sm uppercase text-ink"
          />
        </div>
      </div>
      <div>
        <label htmlFor="inq-msg" className="block text-xs font-semibold text-ink uppercase">
          Project Details / Shades / Quantity
        </label>
        <textarea
          id="inq-msg"
          name="message"
          rows={4}
          required
          minLength={10}
          className="mt-1.5 w-full border border-line p-3 text-sm text-ink"
        />
      </div>
      <button
        type="submit"
        disabled={status === 'sending'}
        className="h-11 bg-navy-deep px-6 text-xs font-semibold tracking-[0.08em] text-white uppercase hover:bg-copper disabled:opacity-60"
      >
        {status === 'sending' ? 'Sending...' : 'Submit Inquiry →'}
      </button>
      {feedback && (
        <p role="status" className={`text-sm ${status === 'error' ? 'text-copper' : 'text-navy'}`}>
          {feedback}
        </p>
      )}
    </form>
  );
}
