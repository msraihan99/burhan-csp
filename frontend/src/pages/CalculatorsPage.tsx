import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calculator, Landmark } from 'lucide-react';

type CalcMode = 'FD' | 'RD' | 'EMI' | 'APY';

const formatINR = (val: number) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(Math.round(val));

// Approximate official APY monthly contribution table for ₹1,000 pension (scales linearly for ₹2k–₹5k)
const APY_BASE_1000: Record<number, number> = {
  18: 42, 20: 50, 22: 59, 25: 76, 28: 97, 30: 116, 32: 138, 35: 181, 38: 227, 40: 291,
};

function getApyMonthly(age: number, pension: number) {
  const keys = Object.keys(APY_BASE_1000).map(Number).sort((a, b) => a - b);
  let nearest = keys[0];
  for (const k of keys) {
    if (Math.abs(k - age) < Math.abs(nearest - age)) nearest = k;
  }
  return APY_BASE_1000[nearest] * (pension / 1000);
}

export default function CalculatorsPage() {
  const [mode, setMode] = useState<CalcMode>('FD');
  const [amount, setAmount] = useState(50000);
  const [rate, setRate] = useState(6.8);
  const [years, setYears] = useState(3);
  const [apyAge, setApyAge] = useState(25);
  const [apyPension, setApyPension] = useState(5000);

  const result = useMemo(() => {
    if (mode === 'FD') {
      const maturity = amount * Math.pow(1 + rate / 100 / 4, 4 * years);
      const interest = maturity - amount;
      return {
        primaryLabel: 'Estimated Maturity Value',
        primaryVal: maturity,
        label1: 'Invested Principal',
        val1: amount,
        label2: 'Interest Earned',
        val2: interest,
        pct1: Math.round((amount / maturity) * 100),
      };
    }

    if (mode === 'RD') {
      const months = years * 12;
      const r = rate / 100 / 12;
      const maturity = r > 0 ? amount * (((Math.pow(1 + r, months) - 1) / r) * (1 + r)) : amount * months;
      const invested = amount * months;
      return {
        primaryLabel: 'Estimated Maturity Value',
        primaryVal: maturity,
        label1: 'Total Deposited',
        val1: invested,
        label2: 'Interest Earned',
        val2: maturity - invested,
        pct1: Math.round((invested / maturity) * 100),
      };
    }

    if (mode === 'EMI') {
      const months = years * 12;
      const mr = rate / 12 / 100;
      const emi = mr > 0 ? (amount * mr * Math.pow(1 + mr, months)) / (Math.pow(1 + mr, months) - 1) : amount / months;
      const total = emi * months;
      return {
        primaryLabel: 'Estimated Monthly EMI',
        primaryVal: emi,
        label1: 'Principal Loan',
        val1: amount,
        label2: 'Total Interest',
        val2: total - amount,
        pct1: Math.round((amount / total) * 100),
      };
    }

    const monthlyContribution = getApyMonthly(apyAge, apyPension);
    const totalYears = 60 - apyAge;
    const totalInvested = monthlyContribution * totalYears * 12;
    const guaranteedCorpus = apyPension * 170; // standard indicative APY corpus multiplier
    return {
      primaryLabel: 'Approx. Monthly Contribution',
      primaryVal: monthlyContribution,
      label1: 'Total Paid Till Age 60',
      val1: totalInvested,
      label2: 'Guaranteed Pension / mo',
      val2: apyPension,
      pct1: Math.min(85, Math.max(20, Math.round((totalInvested / guaranteedCorpus) * 100))),
    };
  }, [mode, amount, rate, years, apyAge, apyPension]);

  const switchMode = (m: CalcMode) => {
    setMode(m);
    if (m === 'FD') {
      setAmount(50000); setRate(6.8); setYears(3);
    } else if (m === 'RD') {
      setAmount(2000); setRate(6.5); setYears(5);
    } else if (m === 'EMI') {
      setAmount(150000); setRate(9.5); setYears(3);
    }
  };

  // SVG Donut math
  const radius = 64;
  const circumference = 2 * Math.PI * radius;
  const dash1 = (result.pct1 / 100) * circumference;

  return (
    <div>
      <section className="mesh-hero relative overflow-hidden py-14 text-white sm:py-16">
        <div className="pointer-events-none absolute inset-0 dot-pattern opacity-35" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-1.5 rounded-full glass-dark px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-[0.16em] text-amber-300">
            <Calculator className="h-3.5 w-3.5" />
            Financial Planning Suite
          </span>
          <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-5xl">
            FD, RD, EMI &amp; APY Calculators
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-white/75 sm:text-base">
            Estimate returns, monthly loan repayments, or your Atal Pension Yojana contribution
            before visiting the CSP counter.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Tabs */}
        <div className="flex flex-wrap gap-2 rounded-3xl border border-bob-line bg-white p-2 shadow-sm">
          {([
            { id: 'FD', label: 'Fixed Deposit (FD)' },
            { id: 'RD', label: 'Recurring Deposit (RD)' },
            { id: 'EMI', label: 'Loan EMI' },
            { id: 'APY', label: 'Atal Pension (APY)' },
          ] as { id: CalcMode; label: string }[]).map((tab) => (
            <button
              key={tab.id}
              onClick={() => switchMode(tab.id)}
              className={`flex-1 rounded-2xl px-4 py-3 text-xs font-bold whitespace-nowrap transition sm:text-sm ${
                mode === tab.id
                  ? 'bg-bob-navy text-white shadow-sm'
                  : 'text-bob-navy/65 hover:bg-bob-ivory hover:text-bob-navy'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          {/* Controls */}
          <div className="rounded-[2rem] border border-bob-line bg-white p-6 shadow-card sm:p-8 lg:col-span-7">
            <h2 className="font-display text-xl font-extrabold text-bob-navy">
              Adjust your parameters
            </h2>

            {mode === 'APY' ? (
              <div className="mt-6 space-y-7">
                <div>
                  <div className="flex justify-between text-sm">
                    <span className="font-semibold text-bob-navy/70">Joining Age</span>
                    <span className="font-display text-lg font-extrabold text-bob-orange tabular-nums">
                      {apyAge} Years
                    </span>
                  </div>
                  <input
                    type="range"
                    min={18}
                    max={40}
                    step={1}
                    value={apyAge}
                    onChange={(e) => setApyAge(Number(e.target.value))}
                    className="mt-3 h-2.5 w-full cursor-pointer appearance-none rounded-full bg-bob-sand"
                  />
                  <p className="mt-1 text-xs text-bob-navy/50">
                    Contribution period: <strong>{60 - apyAge} years</strong> (until age 60)
                  </p>
                </div>

                <div>
                  <p className="text-sm font-semibold text-bob-navy/70">
                    Desired Monthly Pension after age 60
                  </p>
                  <div className="mt-3 grid grid-cols-3 gap-2.5 sm:grid-cols-5">
                    {[1000, 2000, 3000, 4000, 5000].map((val) => (
                      <button
                        key={val}
                        onClick={() => setApyPension(val)}
                        className={`rounded-2xl border py-3 text-sm font-extrabold tabular-nums transition ${
                          apyPension === val
                            ? 'border-bob-orange bg-bob-orange text-white shadow-glow'
                            : 'border-bob-line bg-bob-ivory text-bob-navy hover:border-bob-orange/40'
                        }`}
                      >
                        ₹{val / 1000}k
                      </button>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-xs text-emerald-800">
                  <strong>Note:</strong> Indicative estimate based on official APY age brackets.
                  Actual monthly debit amount is confirmed at enrollment.
                </div>
              </div>
            ) : (
              <div className="mt-6 space-y-7">
                <div>
                  <div className="flex justify-between text-sm">
                    <span className="font-semibold text-bob-navy/70">
                      {mode === 'RD' ? 'Monthly Deposit' : mode === 'FD' ? 'Deposit Amount' : 'Loan Amount'}
                    </span>
                    <span className="font-display text-lg font-extrabold text-bob-orange tabular-nums">
                      {formatINR(amount)}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={mode === 'RD' ? 500 : 10000}
                    max={mode === 'RD' ? 25000 : mode === 'FD' ? 1000000 : 1500000}
                    step={mode === 'RD' ? 500 : 5000}
                    value={amount}
                    onChange={(e) => setAmount(Number(e.target.value))}
                    className="mt-3 h-2.5 w-full cursor-pointer appearance-none rounded-full bg-bob-sand"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-sm">
                    <span className="font-semibold text-bob-navy/70">Interest Rate (p.a.)</span>
                    <span className="font-display text-lg font-extrabold text-bob-navy tabular-nums">
                      {rate.toFixed(1)}%
                    </span>
                  </div>
                  <input
                    type="range"
                    min={4}
                    max={18}
                    step={0.1}
                    value={rate}
                    onChange={(e) => setRate(Number(e.target.value))}
                    className="mt-3 h-2.5 w-full cursor-pointer appearance-none rounded-full bg-bob-sand"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-sm">
                    <span className="font-semibold text-bob-navy/70">Tenure</span>
                    <span className="font-display text-lg font-extrabold text-bob-navy tabular-nums">
                      {years} {years === 1 ? 'Year' : 'Years'}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={1}
                    max={15}
                    step={1}
                    value={years}
                    onChange={(e) => setYears(Number(e.target.value))}
                    className="mt-3 h-2.5 w-full cursor-pointer appearance-none rounded-full bg-bob-sand"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Result Donut Card */}
          <div className="flex flex-col justify-between rounded-[2rem] mesh-hero p-7 text-white shadow-elevated lg:col-span-5">
            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-amber-300">
                {result.primaryLabel}
              </p>
              <p className="mt-2 font-display text-4xl font-extrabold tabular-nums sm:text-5xl">
                {formatINR(result.primaryVal)}
              </p>

              {/* SVG Donut Chart */}
              <div className="my-7 flex items-center justify-center">
                <svg className="h-44 w-44 -rotate-90" viewBox="0 0 160 160">
                  <circle
                    cx="80"
                    cy="80"
                    r={radius}
                    fill="none"
                    stroke="rgba(255,255,255,0.16)"
                    strokeWidth="20"
                  />
                  <circle
                    cx="80"
                    cy="80"
                    r={radius}
                    fill="none"
                    stroke="#F26522"
                    strokeWidth="20"
                    strokeDasharray={`${dash1} ${circumference}`}
                    strokeLinecap="round"
                    className="transition-all duration-500"
                  />
                </svg>
                <div className="absolute flex flex-col items-center text-center">
                  <Landmark className="h-5 w-5 text-amber-300" />
                  <span className="mt-1 font-display text-xl font-extrabold tabular-nums">
                    {result.pct1}%
                  </span>
                  <span className="text-[10px] text-white/60">Base Share</span>
                </div>
              </div>

              <div className="space-y-3 border-t border-white/15 pt-5 text-sm">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 text-white/75">
                    <span className="h-2.5 w-2.5 rounded-full bg-bob-orange" />
                    {result.label1}
                  </span>
                  <span className="font-bold tabular-nums">{formatINR(result.val1)}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 text-white/75">
                    <span className="h-2.5 w-2.5 rounded-full bg-white/30" />
                    {result.label2}
                  </span>
                  <span className="font-bold tabular-nums text-emerald-300">
                    {formatINR(result.val2)}
                  </span>
                </div>
              </div>
            </div>

            <Link
              to={`/contact?topic=${encodeURIComponent(mode + ' Planning Consultation')}`}
              className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-bob-orangeBright to-bob-orangeDark px-6 py-3.5 text-sm font-bold text-white shadow-glow transition hover:brightness-110"
            >
              Discuss Plan with Burhan SK
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
