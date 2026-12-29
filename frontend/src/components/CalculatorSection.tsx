import { useMemo, useState } from 'react';
import { Calculator } from 'lucide-react';

type CalcMode = 'FD' | 'RD' | 'EMI';

const formatINR = (val: number) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(Math.round(val));

export default function CalculatorSection() {
  const [mode, setMode] = useState<CalcMode>('FD');
  const [amount, setAmount] = useState(50000);
  const [rate, setRate] = useState(6.8);
  const [years, setYears] = useState(3);

  const result = useMemo(() => {
    if (mode === 'FD') {
      const n = 4; // quarterly compounding
      const maturity = amount * Math.pow(1 + rate / 100 / n, n * years);
      return {
        label1: 'Invested Amount',
        val1: amount,
        label2: 'Estimated Interest',
        val2: maturity - amount,
        primaryLabel: 'Estimated Maturity Value',
        primaryVal: maturity,
        ratio: Math.min(100, (amount / maturity) * 100),
      };
    }

    if (mode === 'RD') {
      const monthly = amount;
      const months = years * 12;
      const r = rate / 100 / 12;
      const maturity =
        r > 0 ? monthly * (((Math.pow(1 + r, months) - 1) / r) * (1 + r)) : monthly * months;
      const invested = monthly * months;
      return {
        label1: 'Total Deposited',
        val1: invested,
        label2: 'Estimated Interest',
        val2: maturity - invested,
        primaryLabel: 'Estimated Maturity Value',
        primaryVal: maturity,
        ratio: Math.min(100, (invested / maturity) * 100),
      };
    }

    // EMI
    const principal = amount;
    const months = years * 12;
    const monthlyRate = rate / 12 / 100;
    const emi =
      monthlyRate > 0
        ? (principal * monthlyRate * Math.pow(1 + monthlyRate, months)) /
          (Math.pow(1 + monthlyRate, months) - 1)
        : principal / months;
    const totalPayment = emi * months;
    return {
      label1: 'Principal Loan',
      val1: principal,
      label2: 'Total Interest Payable',
      val2: totalPayment - principal,
      primaryLabel: 'Estimated Monthly EMI',
      primaryVal: emi,
      ratio: Math.min(100, (principal / totalPayment) * 100),
    };
  }, [mode, amount, rate, years]);

  const switchMode = (newMode: CalcMode) => {
    setMode(newMode);
    if (newMode === 'FD') {
      setAmount(50000);
      setRate(6.8);
      setYears(3);
    } else if (newMode === 'RD') {
      setAmount(2000);
      setRate(6.5);
      setYears(5);
    } else {
      setAmount(100000);
      setRate(9.5);
      setYears(3);
    }
  };

  return (
    <section id="calculator" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="overflow-hidden rounded-[2rem] border border-bob-line bg-bob-navy text-white shadow-soft">
        <div className="grid gap-10 p-7 sm:p-10 lg:grid-cols-12 lg:p-12">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-amber-200">
              <Calculator className="h-3.5 w-3.5" />
              Smart Planning Tool
            </div>
            <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
              Quick FD, RD &amp; EMI Estimator
            </h2>
            <p className="mt-2 text-sm text-white/70">
              Plan your savings or monthly budget before visiting our Bank of Baroda CSP counter.
              Actual bank rates may vary.
            </p>

            <div className="mt-6 inline-flex rounded-full bg-white/10 p-1">
              {(['FD', 'RD', 'EMI'] as CalcMode[]).map((item) => (
                <button
                  key={item}
                  onClick={() => switchMode(item)}
                  className={`rounded-full px-5 py-2 text-xs font-bold transition ${
                    mode === item
                      ? 'bg-bob-orange text-white shadow-sm'
                      : 'text-white/75 hover:text-white'
                  }`}
                >
                  {item === 'FD' ? 'Fixed Deposit' : item === 'RD' ? 'Recurring Deposit' : 'Loan EMI'}
                </button>
              ))}
            </div>

            <div className="mt-8 space-y-6">
              <div>
                <div className="flex justify-between text-sm">
                  <span className="text-white/75">
                    {mode === 'RD' ? 'Monthly Deposit' : mode === 'FD' ? 'Deposit Amount' : 'Loan Amount'}
                  </span>
                  <span className="font-display font-bold tabular-nums text-white">
                    {formatINR(amount)}
                  </span>
                </div>
                <input
                  type="range"
                  min={mode === 'RD' ? 500 : 10000}
                  max={mode === 'RD' ? 25000 : mode === 'FD' ? 500000 : 1000000}
                  step={mode === 'RD' ? 500 : 5000}
                  value={amount}
                  onChange={(e) => setAmount(Number(e.target.value))}
                  className="mt-3 h-2 w-full cursor-pointer appearance-none rounded-full bg-white/20"
                />
              </div>

              <div>
                <div className="flex justify-between text-sm">
                  <span className="text-white/75">Interest Rate (p.a.)</span>
                  <span className="font-display font-bold tabular-nums text-white">
                    {rate.toFixed(1)}%
                  </span>
                </div>
                <input
                  type="range"
                  min={4}
                  max={16}
                  step={0.1}
                  value={rate}
                  onChange={(e) => setRate(Number(e.target.value))}
                  className="mt-3 h-2 w-full cursor-pointer appearance-none rounded-full bg-white/20"
                />
              </div>

              <div>
                <div className="flex justify-between text-sm">
                  <span className="text-white/75">Tenure</span>
                  <span className="font-display font-bold tabular-nums text-white">
                    {years} {years === 1 ? 'Year' : 'Years'}
                  </span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={10}
                  step={1}
                  value={years}
                  onChange={(e) => setYears(Number(e.target.value))}
                  className="mt-3 h-2 w-full cursor-pointer appearance-none rounded-full bg-white/20"
                />
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-center lg:col-span-5">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-7 backdrop-blur-sm">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-amber-200">
                {result.primaryLabel}
              </p>
              <p className="mt-2 font-display text-4xl font-extrabold tabular-nums text-white sm:text-5xl">
                {formatINR(result.primaryVal)}
              </p>

              <div className="mt-6 h-3 w-full overflow-hidden rounded-full bg-white/15">
                <div
                  className="h-full rounded-full bg-bob-orange transition-all duration-300"
                  style={{ width: `${result.ratio}%` }}
                />
              </div>

              <div className="mt-6 space-y-3 border-t border-white/10 pt-5 text-sm">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 text-white/75">
                    <span className="h-2.5 w-2.5 rounded-full bg-bob-orange" />
                    {result.label1}
                  </span>
                  <span className="font-semibold tabular-nums">{formatINR(result.val1)}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 text-white/75">
                    <span className="h-2.5 w-2.5 rounded-full bg-white/30" />
                    {result.label2}
                  </span>
                  <span className="font-semibold tabular-nums text-emerald-300">
                    {formatINR(result.val2)}
                  </span>
                </div>
              </div>

              <a
                href="#book"
                className="mt-7 inline-flex w-full items-center justify-center rounded-full bg-bob-orange px-5 py-3 text-sm font-semibold text-white transition hover:bg-bob-orangeDark"
              >
                Discuss with Burhan SK
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
