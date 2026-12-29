import { useState } from 'react';
import { CheckCircle2, Clock, Loader2, Printer, Search, XCircle } from 'lucide-react';
import { api } from '../lib/api';
import type { RequestStatus, ServiceRequestItem } from '../types';

const STEPS: { key: RequestStatus; label: string; desc: string }[] = [
  { key: 'PENDING', label: 'Submitted', desc: 'Request logged in system' },
  { key: 'IN_REVIEW', label: 'Under Review', desc: 'Burhan SK checking details' },
  { key: 'READY', label: 'Ready at CSP', desc: 'Visit counter to complete' },
  { key: 'COMPLETED', label: 'Completed', desc: 'Service delivered' },
];

export default function TrackPage() {
  const [code, setCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState<ServiceRequestItem | null>(null);

  const performLookup = async (ref: string) => {
    const clean = ref.trim();
    if (!clean) return;
    setCode(clean.toUpperCase());
    setError('');
    setLoading(true);
    setResult(null);
    try {
      const data = await api.trackRequest(clean);
      setResult(data);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Could not connect to Spring Boot backend. Start backend to track live PostgreSQL requests.'
      );
    } finally {
      setLoading(false);
    }
  };

  const currentIdx = result ? STEPS.findIndex((s) => s.key === result.status) : -1;

  return (
    <div>
      <section className="mesh-hero relative overflow-hidden py-14 text-white sm:py-16 no-print">
        <div className="pointer-events-none absolute inset-0 dot-pattern opacity-35" />
        <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <span className="inline-block rounded-full glass-dark px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-[0.16em] text-amber-300">
            Live Status Lookup
          </span>
          <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-5xl">
            Track Your Service Request
          </h1>
          <p className="mt-3 text-sm text-white/75 sm:text-base">
            Enter your unique tracking code to view live updates and officer remarks from Burhan SK.
          </p>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              performLookup(code);
            }}
            className="mx-auto mt-8 flex max-w-xl flex-col gap-3 sm:flex-row"
          >
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-bob-navy/45" />
              <input
                value={code}
                onChange={(e) => setCode(e.target.value.toUpperCase())}
                placeholder="BOB-CSP-2026-1001"
                className="w-full rounded-full bg-white py-3.5 pl-11 pr-4 text-sm font-bold text-bob-navy outline-none focus:ring-4 focus:ring-bob-orange/30"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-bob-orangeBright to-bob-orangeDark px-7 py-3.5 text-sm font-bold text-white shadow-glow transition hover:brightness-110 disabled:opacity-60"
            >
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Track Now'}
            </button>
          </form>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-xs text-white/70">
            <span>Demo codes:</span>
            {['BOB-CSP-2026-1001', 'BOB-CSP-2026-1002'].map((sample) => (
              <button
                key={sample}
                onClick={() => performLookup(sample)}
                className="rounded-full bg-white/10 px-3 py-1 font-semibold text-amber-200 transition hover:bg-white/20"
              >
                {sample}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        {error && (
          <div className="rounded-2xl border border-red-200 bg-red-50 px-5 py-4 text-sm font-medium text-red-700">
            {error}
          </div>
        )}

        {result && (
          <div className="rounded-[2rem] border border-bob-line bg-white p-6 shadow-soft sm:p-8">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-bob-line pb-5">
              <div>
                <p className="text-xs font-extrabold tracking-widest text-bob-orangeDark">
                  {result.referenceCode}
                </p>
                <h2 className="mt-1 font-display text-2xl font-extrabold text-bob-navy">
                  {result.serviceTitle}
                </h2>
                <p className="mt-1 text-xs text-bob-navy/60">
                  Applicant: <strong className="text-bob-navy">{result.customerName}</strong> ·{' '}
                  {result.phoneNumber}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-bold ${
                    result.status === 'COMPLETED'
                      ? 'bg-emerald-50 text-emerald-700'
                      : result.status === 'CANCELLED'
                      ? 'bg-red-50 text-red-700'
                      : 'bg-bob-orangeSoft text-bob-orangeDark'
                  }`}
                >
                  {result.status === 'COMPLETED' ? (
                    <CheckCircle2 className="h-3.5 w-3.5" />
                  ) : result.status === 'CANCELLED' ? (
                    <XCircle className="h-3.5 w-3.5" />
                  ) : (
                    <Clock className="h-3.5 w-3.5" />
                  )}
                  {result.status.replace('_', ' ')}
                </span>
                <button
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 rounded-full border border-bob-line px-3.5 py-1.5 text-xs font-semibold text-bob-navy transition hover:bg-bob-ivory no-print"
                >
                  <Printer className="h-3.5 w-3.5" />
                  Print
                </button>
              </div>
            </div>

            {result.status !== 'CANCELLED' && (
              <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {STEPS.map((s, idx) => {
                  const active = idx <= currentIdx;
                  return (
                    <div
                      key={s.key}
                      className={`rounded-2xl border p-4 text-center transition ${
                        active
                          ? 'border-bob-orange/40 bg-bob-orangeSoft text-bob-navy'
                          : 'border-bob-line bg-bob-ivory text-bob-navy/40'
                      }`}
                    >
                      <div
                        className={`mx-auto flex h-8 w-8 items-center justify-center rounded-full text-xs font-extrabold ${
                          active ? 'bg-bob-orange text-white shadow-sm' : 'bg-white text-bob-navy/40'
                        }`}
                      >
                        {idx + 1}
                      </div>
                      <p className="mt-2 font-display text-xs font-bold">{s.label}</p>
                      <p className="mt-0.5 text-[10px] opacity-75">{s.desc}</p>
                    </div>
                  );
                })}
              </div>
            )}

            {result.adminRemarks && (
              <div className="mt-6 rounded-2xl border border-bob-line bg-bob-ivory p-4">
                <p className="text-[10px] font-extrabold uppercase tracking-wider text-bob-navy/50">
                  Officer Remarks from Burhan SK
                </p>
                <p className="mt-1 text-sm font-medium text-bob-navy">{result.adminRemarks}</p>
              </div>
            )}
          </div>
        )}
      </section>
    </div>
  );
}
