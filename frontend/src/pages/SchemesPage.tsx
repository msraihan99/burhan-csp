import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';
import { GOVT_SCHEMES } from '../lib/cspData';

export default function SchemesPage() {
  const [age, setAge] = useState(28);
  const [hasAccount, setHasAccount] = useState(true);
  const [categoryFilter, setCategoryFilter] = useState('All');

  const eligibleSchemes = useMemo(() => {
    return GOVT_SCHEMES.filter((s) => {
      const ageOk = age >= s.minAge && age <= s.maxAge;
      const catOk = categoryFilter === 'All' || s.category === categoryFilter;
      return ageOk && catOk;
    });
  }, [age, categoryFilter]);

  return (
    <div>
      {/* Hero */}
      <section className="mesh-hero relative overflow-hidden py-14 text-white sm:py-16">
        <div className="pointer-events-none absolute inset-0 dot-pattern opacity-35" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-1.5 rounded-full glass-dark px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-[0.16em] text-amber-300">
            <Sparkles className="h-3.5 w-3.5" />
            Social Security &amp; Welfare Hub
          </span>
          <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-5xl">
            Government Schemes
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-white/75 sm:text-base">
            Check which Government of India insurance, pension, and savings schemes you qualify
            for — and enroll right at Burhan SK’s Bank of Baroda CSP.
          </p>
        </div>
      </section>

      {/* Interactive Eligibility Checker */}
      <section className="relative -mt-8 z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 rounded-[2rem] border border-bob-line bg-white p-6 shadow-soft sm:p-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-bob-orangeDark">
              Smart Checker
            </p>
            <h2 className="mt-1 font-display text-2xl font-extrabold text-bob-navy">
              Check your scheme eligibility
            </h2>
            <p className="mt-1 text-xs text-bob-navy/60">
              Slide to your age and we’ll instantly highlight every scheme available to you.
            </p>
          </div>

          <div className="space-y-4 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <label className="text-sm font-bold text-bob-navy">
                Your Age: <span className="text-bob-orange text-lg tabular-nums">{age} yrs</span>
              </label>
              <button
                onClick={() => setHasAccount(!hasAccount)}
                className={`rounded-full px-4 py-1.5 text-xs font-bold transition ${
                  hasAccount
                    ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                    : 'bg-bob-orangeSoft text-bob-orangeDark border border-bob-orange/30'
                }`}
              >
                {hasAccount ? '✓ I have a BOB Account' : 'No BOB Account Yet'}
              </button>
            </div>
            <input
              type="range"
              min={1}
              max={80}
              value={age}
              onChange={(e) => setAge(Number(e.target.value))}
              className="h-2.5 w-full cursor-pointer appearance-none rounded-full bg-bob-sand"
            />
            {!hasAccount && (
              <p className="text-xs font-medium text-bob-orangeDark">
                Tip: Open a free PMJDY zero-balance account at our CSP first to unlock insurance &amp; pension auto-debit.
              </p>
            )}
          </div>
        </div>
      </section>

      {/* Schemes Grid */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            {['All', 'Insurance', 'Pension', 'Savings', 'Welfare'].map((cat) => (
              <button
                key={cat}
                onClick={() => setCategoryFilter(cat)}
                className={`rounded-full px-4 py-2 text-xs font-bold transition ${
                  categoryFilter === cat
                    ? 'bg-bob-navy text-white'
                    : 'border border-bob-line bg-white text-bob-navy/70 hover:border-bob-orange/40'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          <p className="text-xs font-semibold text-bob-navy/60">
            <strong className="text-emerald-700">{eligibleSchemes.length}</strong> schemes match
            age {age}
          </p>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {eligibleSchemes.map((scheme) => (
            <div
              key={scheme.id}
              className="flex flex-col overflow-hidden rounded-3xl border border-bob-line bg-white shadow-card transition duration-300 hover:-translate-y-1 hover:shadow-soft"
            >
              <div className={`bg-gradient-to-br ${scheme.accent} p-6 text-white`}>
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-white/20 px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider">
                    {scheme.code}
                  </span>
                  <span className="text-xs font-semibold text-white/90">
                    Age {scheme.minAge}–{scheme.maxAge}
                  </span>
                </div>
                <p className="mt-4 font-display text-3xl font-extrabold">{scheme.benefit}</p>
                <p className="mt-0.5 text-sm font-medium text-white/90">{scheme.premium}</p>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-display text-lg font-extrabold text-bob-navy">
                  {scheme.title}
                </h3>
                <p className="mt-2 text-sm text-bob-navy/65">{scheme.description}</p>

                <ul className="mt-4 flex-1 space-y-2">
                  {scheme.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2 text-xs text-bob-navy/80">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 rounded-2xl bg-bob-ivory p-3.5">
                  <p className="text-[10px] font-extrabold uppercase tracking-wider text-bob-navy/50">
                    Bring With You
                  </p>
                  <p className="mt-1 text-xs font-semibold text-bob-navy">
                    {scheme.documents.join(' · ')}
                  </p>
                </div>

                <Link
                  to={`/contact?topic=${encodeURIComponent(scheme.title)}`}
                  className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-bob-navy px-5 py-3 text-xs font-bold text-white transition hover:bg-bob-orange"
                >
                  Enroll with Burhan SK
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
