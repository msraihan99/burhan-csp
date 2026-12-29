import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Clock,
  Fingerprint,
  HeartHandshake,
  Lock,
  ReceiptText,
  ShieldCheck,
} from 'lucide-react';
import { BRANCH_INFO } from '../lib/cspData';

const VALUES = [
  {
    icon: Fingerprint,
    title: 'Biometric Verified Security',
    desc: 'Every AEPS transaction uses Aadhaar biometric authentication to keep your money safe.',
  },
  {
    icon: ReceiptText,
    title: 'Transparent Receipts',
    desc: 'Immediate printed confirmation slip for cash withdrawals, deposits, transfers, and bills.',
  },
  {
    icon: HeartHandshake,
    title: 'Dignified Local Support',
    desc: 'Patient, respectful guidance for senior citizens, farmers, students, and women.',
  },
  {
    icon: Lock,
    title: 'Zero OTP / PIN Policy',
    desc: 'We never ask for ATM PINs, CVV codes, passwords, or private OTPs over phone or chat.',
  },
];

export default function AboutPage() {
  return (
    <div>
      <section className="mesh-hero relative overflow-hidden py-14 text-white sm:py-16">
        <div className="pointer-events-none absolute inset-0 dot-pattern opacity-35" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-block rounded-full glass-dark px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-[0.16em] text-amber-300">
            Meet Your Bank Mitra
          </span>
          <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-5xl">
            About Burhan SK
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-white/75 sm:text-base">
            Bringing authorized, honest, and approachable Bank of Baroda services straight to your
            neighborhood.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="mx-auto max-w-sm rounded-[2.2rem] border border-bob-line bg-white p-3 shadow-soft lg:max-w-none">
              <img
                src="/images/burhan-hero.jpg"
                alt="Burhan SK Portrait"
                className="aspect-[3/4] w-full rounded-[1.7rem] object-cover object-top"
              />
            </div>
            <div className="mt-4 flex items-center justify-between rounded-2xl border border-bob-line bg-white px-5 py-4 shadow-sm">
              <div>
                <p className="font-display text-base font-extrabold text-bob-navy">
                  {BRANCH_INFO.owner}
                </p>
                <p className="text-xs font-medium text-bob-navy/60">{BRANCH_INFO.title}</p>
              </div>
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">
                <ShieldCheck className="h-3.5 w-3.5" />
                Authorized
              </span>
            </div>
          </div>

          <div className="lg:col-span-7">
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-bob-navy sm:text-4xl">
              Personal banking care without the long branch commute
            </h2>
            <p className="mt-4 text-base leading-relaxed text-bob-navy/70">
              Our Bank of Baroda Customer Service Point (CSP) was founded by{' '}
              <strong className="text-bob-navy">Burhan SK</strong> with one clear promise: every
              person in our community deserves respectful, quick, and transparent banking help right
              at their doorstep.
            </p>
            <p className="mt-3 text-base leading-relaxed text-bob-navy/70">
              Whether you need to open a zero-balance account, withdraw cash using your thumbprint,
              transfer money to family across India, link Aadhaar for scholarships and PM-KISAN, or
              protect your family through PMJJBY &amp; PMSBY, we handle your request carefully and
              keep you updated online.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {VALUES.map((v) => {
                const Icon = v.icon;
                return (
                  <div
                    key={v.title}
                    className="rounded-3xl border border-bob-line bg-white p-5 shadow-card"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-bob-orangeSoft text-bob-orange">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 font-display text-base font-bold text-bob-navy">
                      {v.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-bob-navy/65">{v.desc}</p>
                  </div>
                );
              })}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4 rounded-3xl border border-bob-line bg-bob-sand/70 p-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-bob-navy text-white">
                <Clock className="h-5 w-5" />
              </div>
              <div className="flex-1">
                <p className="font-display text-sm font-extrabold text-bob-navy">
                  {BRANCH_INFO.hours}
                </p>
                <p className="text-xs text-bob-navy/60">{BRANCH_INFO.sundayNote}</p>
              </div>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-bob-orange px-5 py-2.5 text-xs font-bold text-white shadow-glow transition hover:bg-bob-orangeDark"
              >
                Book Visit
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
