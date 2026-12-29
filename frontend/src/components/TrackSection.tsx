import { useState } from 'react';
import { CheckCircle2, Clock, Loader2, Search, XCircle } from 'lucide-react';
import { api } from '../lib/api';
import type { RequestStatus, ServiceRequestItem } from '../types';

const STEPS: { key: RequestStatus; label: string }[] = [
  { key: 'PENDING', label: 'Submitted' },
  { key: 'IN_REVIEW', label: 'Under Review' },
  { key: 'READY', label: 'Ready at CSP' },
  { key: 'COMPLETED', label: 'Completed' },
];

export default function TrackSection() {
  const [code, setCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState<ServiceRequestItem | null>(null);

  const handleTrack = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!code.trim()) return;
    setError('');
    setLoading(true);
    setResult(null);
    try {
      const data = await api.trackRequest(code);
      setResult(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to find that reference code.');
    } finally {
      setLoading(false);
    }
  };

  const currentIndex = result
    ? STEPS.findIndex((s) => s.key === result.status)
    : -1;

  return (
    <section id="track" className="border-t border-bob-line bg-bob-sand/60 py-20">
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-bob-orange">
          Live Status Lookup
        </p>
        <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-bob-navy sm:text-4xl">
          Track your service request
        </h2>
        <p className="mt-2 text-sm text-bob-navy/65">
          Enter your reference code (for example, <code className="rounded bg-white px-2 py-0.5 font-semibold text-bob-navy">BOB-CSP-2026-1001</code>) to check live updates.
        </p>

        <form onSubmit={handleTrack} className="mx-auto mt-8 flex max-w-xl flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-bob-navy/40" />
            <input
              value={code}
              onChange={(e) => setCode(e.target.value.toUpperCase())}
              placeholder="Enter reference code (e.g. BOB-CSP-2026-1001)"
              className="w-full rounded-full border border-bob-line bg-white py-3.5 pl-11 pr-4 text-sm font-medium outline-none transition focus:border-bob-orange focus:ring-2 focus:ring-bob-orange/15"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-bob-navy px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-bob-orange disabled:opacity-60"
          >
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Check Status'}
          </button>
        </form>

        {error && (
          <div className="mx-auto mt-5 max-w-xl rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-700">
            {error}
          </div>
        )}

        {result && (
          <div className="mt-8 rounded-3xl border border-bob-line bg-white p-6 text-left shadow-card sm:p-8">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-bob-line pb-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-bob-navy/50">
                  {result.referenceCode}
                </p>
                <h3 className="mt-1 font-display text-xl font-bold text-bob-navy">
                  {result.serviceTitle}
                </h3>
                <p className="mt-1 text-xs text-bob-navy/60">
                  Applicant: <strong className="text-bob-navy">{result.customerName}</strong> ·{' '}
                  {result.phoneNumber}
                </p>
              </div>
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold ${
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
            </div>

            {result.status !== 'CANCELLED' && (
              <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {STEPS.map((step, i) => {
                  const done = i <= currentIndex;
                  return (
                    <div
                      key={step.key}
                      className={`rounded-2xl border p-3 text-center transition ${
                        done
                          ? 'border-bob-orange/40 bg-bob-orangeSoft text-bob-navy'
                          : 'border-bob-line bg-bob-ivory text-bob-navy/40'
                      }`}
                    >
                      <div
                        className={`mx-auto mb-1.5 flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold ${
                          done ? 'bg-bob-orange text-white' : 'bg-white text-bob-navy/40'
                        }`}
                      >
                        {i + 1}
                      </div>
                      <p className="text-xs font-semibold">{step.label}</p>
                    </div>
                  );
                })}
              </div>
            )}

            {result.adminRemarks && (
              <div className="mt-6 rounded-2xl border border-bob-line bg-bob-ivory p-4">
                <p className="text-[11px] font-bold uppercase tracking-wider text-bob-navy/50">
                  Update from Burhan SK
                </p>
                <p className="mt-1 text-sm text-bob-navy">{result.adminRemarks}</p>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
