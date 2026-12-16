'use client';

import { useEffect, useState } from 'react';
import { X, CheckCircle2, ArrowRight } from 'lucide-react';
import { useStudio } from './StudioContext';

const BUDGET_OPTIONS_INR = [
  'Under ₹10,000',
  '₹10,000 – ₹25,000',
  '₹25,000 – ₹60,000',
  '₹60,000+ (Full Suite / Brand)'
];

const BUDGET_OPTIONS_USD = [
  'Under $150',
  '$150 – $350',
  '$350 – $800',
  '$800+ (Full Suite / Brand)'
];

export default function InquiryDrawer() {
  const { drawerPreset, closeInquiry, currency } = useStudio();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [contactHandle, setContactHandle] = useState('');
  const [budgetTier, setBudgetTier] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [seats, setSeats] = useState('1');
  const [notes, setNotes] = useState('');
  const [website, setWebsite] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [referenceCode, setReferenceCode] = useState<string | null>(null);
  const [savedMode, setSavedMode] = useState<'server' | 'draft'>('server');
  const [submittedSummary, setSubmittedSummary] = useState<string>('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!drawerPreset) return;
    setReferenceCode(null);
    setSavedMode('server');
    setSubmittedSummary('');
    setCopied(false);
    setError(null);
    setPreferredDate(drawerPreset.preferredDate ?? '');
    setBudgetTier(
      currency === 'USD' ? BUDGET_OPTIONS_USD[1] : BUDGET_OPTIONS_INR[1]
    );

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeInquiry();
    };
    window.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [drawerPreset, closeInquiry, currency]);

  if (!drawerPreset) return null;

  const budgets = currency === 'USD' ? BUDGET_OPTIONS_USD : BUDGET_OPTIONS_INR;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!drawerPreset) return;
    setSubmitting(true);
    setError(null);

    const payload = {
      kind: drawerPreset.kind,
      category: drawerPreset.category,
      title: drawerPreset.title,
      city: drawerPreset.city,
      seats: drawerPreset.kind === 'workshop' ? Number(seats) || 1 : undefined,
      budgetTier: drawerPreset.kind !== 'workshop' ? budgetTier : undefined,
      preferredDate: preferredDate || undefined,
      name,
      email,
      contactHandle: contactHandle || undefined,
      notes,
      website
    };

    const summaryText = [
      `Type: ${payload.kind.toUpperCase()} — ${payload.title || payload.category}`,
      `Name: ${payload.name}`,
      `Email: ${payload.email}`,
      payload.contactHandle ? `WhatsApp/IG: ${payload.contactHandle}` : null,
      payload.budgetTier ? `Budget: ${payload.budgetTier}` : null,
      payload.seats ? `Seats: ${payload.seats}` : null,
      payload.preferredDate ? `Date/Session: ${payload.preferredDate}` : null,
      `Notes: ${payload.notes}`
    ]
      .filter(Boolean)
      .join('\n');

    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (res.status === 404 || res.status === 405) {
        throw new Error('STATIC_MODE');
      }
      const json = (await res.json()) as {
        ok?: boolean;
        referenceCode?: string;
        error?: string;
      };
      if (!res.ok || !json.ok || !json.referenceCode) {
        throw new Error(json.error || 'Could not submit inquiry.');
      }
      setSavedMode('server');
      setSubmittedSummary(summaryText);
      setReferenceCode(json.referenceCode);
      setName('');
      setEmail('');
      setContactHandle('');
      setNotes('');
    } catch (err) {
      if (
        err instanceof Error &&
        (err.message === 'STATIC_MODE' || err instanceof TypeError)
      ) {
        const prefix =
          payload.kind === 'commission'
            ? 'COM'
            : payload.kind === 'workshop'
              ? 'WKS'
              : 'COL';
        const bytes = new Uint8Array(3);
        crypto.getRandomValues(bytes);
        const hex = Array.from(bytes, (b) => b.toString(16).padStart(2, '0'))
          .join('')
          .toUpperCase();
        const fallbackRef = `IU-${prefix}-${hex}`;
        setSavedMode('draft');
        setSubmittedSummary(summaryText);
        setReferenceCode(fallbackRef);
        setName('');
        setEmail('');
        setContactHandle('');
        setNotes('');
      } else {
        setError(err instanceof Error ? err.message : 'Something went wrong.');
      }
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Studio inquiry"
      className="fixed inset-0 z-50 flex justify-end bg-forest/55 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeInquiry();
      }}
    >
      <div className="relative flex h-full w-full max-w-xl flex-col overflow-y-auto border-l border-hairline bg-canvas p-8 md:p-10">
        <div className="flex items-start justify-between border-b border-hairline pb-6">
          <div>
            <p className="font-mono text-[0.6875rem] uppercase tracking-[0.2em] text-cobalt">
              {drawerPreset.kind === 'workshop'
                ? 'Workshop & Retreat Desk'
                : drawerPreset.kind === 'collaboration'
                  ? 'Brand Partnerships'
                  : 'Bespoke Commission Desk'}
            </p>
            <h2 className="mt-2 font-display text-3xl text-forest md:text-4xl">
              {drawerPreset.title || drawerPreset.category}
            </h2>
          </div>
          <button
            type="button"
            onClick={closeInquiry}
            aria-label="Close inquiry drawer"
            className="inline-flex h-10 w-10 items-center justify-center border border-hairline bg-white text-forest transition hover:border-forest hover:bg-forest hover:text-canvas"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {referenceCode ? (
          <div className="my-auto py-12">
            <div className="inline-flex h-12 w-12 items-center justify-center border border-malachite/30 bg-malachite/10 text-malachite">
              <CheckCircle2 className="h-6 w-6" />
            </div>
            <p className="mt-6 font-mono text-xs uppercase tracking-[0.2em] text-slate">
              Reference · {referenceCode}
            </p>
            <h3 className="mt-2 font-display text-4xl text-forest">
              {savedMode === 'server'
                ? "Your brief is on Neha's studio desk."
                : 'Your studio brief is prepared.'}
            </h3>
            <p className="mt-4 text-base leading-relaxed text-slate">
              {savedMode === 'server'
                ? 'The studio responds with availability, palette notes, and a formal schedule within 48 hours. Save your reference code above for quick follow-ups.'
                : 'This preview runs on static hosting—copy your structured brief below or open it in email to send directly to Neha.'}
            </p>
            {savedMode === 'draft' && submittedSummary ? (
              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => {
                    navigator.clipboard?.writeText(
                      `Reference: ${referenceCode}\n${submittedSummary}`
                    );
                    setCopied(true);
                  }}
                  className="border border-forest px-5 py-3 font-mono text-xs uppercase tracking-[0.16em] text-forest transition hover:bg-forest hover:text-canvas"
                >
                  {copied ? 'Copied Brief' : 'Copy Brief'}
                </button>
                <a
                  href={`mailto:hello@imaginationunbounded.in?subject=${encodeURIComponent(`Studio Brief ${referenceCode}`)}&body=${encodeURIComponent(submittedSummary)}`}
                  className="bg-cobalt px-5 py-3 font-mono text-xs uppercase tracking-[0.16em] text-canvas transition hover:bg-forest"
                >
                  Open in Email
                </a>
              </div>
            ) : null}
            <button
              type="button"
              onClick={closeInquiry}
              className="mt-8 inline-flex items-center gap-2 bg-forest px-6 py-3.5 font-mono text-xs uppercase tracking-[0.18em] text-canvas transition hover:bg-cobalt"
            >
              Return to studio
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-8 flex flex-1 flex-col gap-5">
            <input
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
              className="hidden"
            />
            {error ? (
              <div className="border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-900">
                {error}
              </div>
            ) : null}

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-slate">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Aarav Mehta"
                  className="mt-2 w-full border border-hairline bg-white px-3.5 py-2.5 text-sm text-forest focus:border-cobalt focus:outline-none"
                />
              </div>
              <div>
                <label className="block font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-slate">
                  Email *
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@domain.com"
                  className="mt-2 w-full border border-hairline bg-white px-3.5 py-2.5 text-sm text-forest focus:border-cobalt focus:outline-none"
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-slate">
                  WhatsApp or Instagram
                </label>
                <input
                  type="text"
                  value={contactHandle}
                  onChange={(e) => setContactHandle(e.target.value)}
                  placeholder="+91 ... or @handle"
                  className="mt-2 w-full border border-hairline bg-white px-3.5 py-2.5 text-sm text-forest focus:border-cobalt focus:outline-none"
                />
              </div>

              {drawerPreset.kind === 'workshop' ? (
                <div>
                  <label className="block font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-slate">
                    Number of Seats
                  </label>
                  <select
                    value={seats}
                    onChange={(e) => setSeats(e.target.value)}
                    className="mt-2 w-full border border-hairline bg-white px-3.5 py-2.5 text-sm text-forest focus:border-cobalt focus:outline-none"
                  >
                    {['1', '2', '3', '4', 'Private Group (8+)'].map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              ) : (
                <div>
                  <label className="block font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-slate">
                    Target Budget ({currency})
                  </label>
                  <select
                    value={budgetTier}
                    onChange={(e) => setBudgetTier(e.target.value)}
                    className="mt-2 w-full border border-hairline bg-white px-3.5 py-2.5 text-sm text-forest focus:border-cobalt focus:outline-none"
                  >
                    {budgets.map((b) => (
                      <option key={b} value={b}>
                        {b}
                      </option>
                    ))}
                  </select>
                </div>
              )}
            </div>

            <div>
              <label className="block font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-slate">
                {drawerPreset.kind === 'workshop'
                  ? 'Preferred Session / City'
                  : 'Occasion or Target Delivery Date'}
              </label>
              <input
                type="text"
                value={preferredDate}
                onChange={(e) => setPreferredDate(e.target.value)}
                placeholder={
                  drawerPreset.kind === 'workshop'
                    ? 'e.g., Pune · Sat Jan 16'
                    : 'e.g., November wedding / Gift for March'
                }
                className="mt-2 w-full border border-hairline bg-white px-3.5 py-2.5 text-sm text-forest focus:border-cobalt focus:outline-none"
              />
            </div>

            <div>
              <label className="block font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-slate">
                Project Notes &amp; Palette Mood *
              </label>
              <textarea
                required
                rows={4}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Share surface/sizing, colour mood, shipping city, or any story behind the piece."
                className="mt-2 w-full border border-hairline bg-white px-3.5 py-2.5 text-sm text-forest focus:border-cobalt focus:outline-none"
              />
            </div>

            <div className="mt-auto border-t border-hairline pt-6">
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex w-full items-center justify-center gap-3 bg-forest px-6 py-4 font-mono text-xs uppercase tracking-[0.18em] text-canvas transition hover:bg-cobalt disabled:opacity-60"
              >
                {submitting ? 'Sending brief…' : 'Submit Studio Brief'}
                <ArrowRight className="h-4 w-4" />
              </button>
              <p className="mt-3 text-center font-mono text-[0.6875rem] text-slate">
                Direct response within 48h · No spam, no automated quotes.
              </p>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
