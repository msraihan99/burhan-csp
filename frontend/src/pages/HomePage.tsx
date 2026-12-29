import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Banknote,
  Calculator,
  CheckCircle2,
  ChevronDown,
  Clock,
  Fingerprint,
  HeartHandshake,
  Landmark,
  Quote,
  Receipt,
  Send,
  ShieldCheck,
  Sparkles,
  Star,
  UserPlus,
  Zap,
} from 'lucide-react';
import type { BankingService, CspStats } from '../types';
import { FAQS, GOVT_SCHEMES, TESTIMONIALS } from '../lib/cspData';

interface HomePageProps {
  services: BankingService[];
  stats: CspStats;
}

const QUICK_ACTIONS = [
  { label: 'Open Account', icon: UserPlus, to: '/contact?topic=Zero-Balance+Account+Opening', color: 'bg-orange-500/20 text-orange-200 border-orange-400/30' },
  { label: 'AEPS Cash', icon: Banknote, to: '/services?cat=Cash+%26+AEPS', color: 'bg-emerald-500/20 text-emerald-200 border-emerald-400/30' },
  { label: 'DBT Seeding', icon: Fingerprint, to: '/schemes', color: 'bg-sky-500/20 text-sky-200 border-sky-400/30' },
  { label: '₹20 Insurance', icon: ShieldCheck, to: '/schemes', color: 'bg-amber-500/20 text-amber-200 border-amber-400/30' },
];

const JOURNEY = [
  {
    step: '01',
    title: 'Choose Service Online',
    desc: 'Browse services or check eligibility for govt. schemes and review the exact document checklist.',
    icon: Sparkles,
  },
  {
    step: '02',
    title: 'Book Your Time Slot',
    desc: 'Reserve a convenient visit window in 30 seconds and get an instant tracking reference code.',
    icon: Clock,
  },
  {
    step: '03',
    title: 'Quick Biometric Completion',
    desc: 'Visit Burhan SK’s counter with Aadhaar & passbook for fast verification and an instant receipt.',
    icon: Fingerprint,
  },
];

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  UserPlus,
  Banknote,
  Receipt,
  Send,
  Fingerprint,
  ShieldCheck,
  HeartHandshake,
  Landmark,
  Zap,
};

export default function HomePage({ services, stats }: HomePageProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const featuredServices = services.filter((s) => s.featured).slice(0, 6);

  return (
    <div>
      {/* ========== HERO (DRAMATIC DARK FINTECH MESH) ========== */}
      <section className="relative overflow-hidden mesh-hero text-white">
        <div className="pointer-events-none absolute inset-0 dot-pattern opacity-40" />
        <div className="pointer-events-none absolute -left-32 top-1/4 h-96 w-96 rounded-full bg-bob-orange/20 blur-[100px]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-14 sm:px-6 md:py-20 lg:grid-cols-12 lg:gap-10 lg:px-8 lg:py-24">
          {/* Left Copy */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7"
          >
            <div className="inline-flex items-center gap-2 rounded-full glass-dark px-4 py-1.5 text-xs font-semibold text-amber-200">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulseSoft" />
              Authorized Bank of Baroda CSP · Bank Mitra
            </div>

            <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.06] tracking-tight sm:text-5xl lg:text-6xl">
              Your Trusted{' '}
              <span className="bg-gradient-to-r from-bob-orangeBright via-amber-300 to-bob-orange bg-clip-text text-transparent">
                Neighborhood Bank
              </span>{' '}
              with Burhan SK
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg">
              Skip long queues. Complete account opening, biometric AEPS cash withdrawal, money
              transfers, Aadhaar DBT seeding, and government insurance schemes — right in your
              community with instant receipts.
            </p>

            {/* Quick Action Pills */}
            <div className="mt-7 flex flex-wrap gap-2.5">
              {QUICK_ACTIONS.map((qa) => {
                const Icon = qa.icon;
                return (
                  <Link
                    key={qa.label}
                    to={qa.to}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-semibold backdrop-blur-sm transition hover:scale-105 ${qa.color}`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    {qa.label}
                  </Link>
                );
              })}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/contact"
                className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-bob-orangeBright to-bob-orangeDark px-7 py-3.5 text-sm font-bold text-white shadow-glowLg transition hover:brightness-110"
              >
                Book a Service Visit
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 rounded-full glass-dark px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-white/15"
              >
                Explore All Services
              </Link>
            </div>

            {/* Trust Stats */}
            <div className="mt-10 grid max-w-lg grid-cols-3 gap-4 border-t border-white/15 pt-7">
              <div>
                <p className="font-display text-2xl font-extrabold tabular-nums text-white sm:text-3xl">
                  {stats.totalServices}+
                </p>
                <p className="mt-0.5 text-xs text-white/60">Banking Services</p>
              </div>
              <div>
                <p className="font-display text-2xl font-extrabold tabular-nums text-amber-300 sm:text-3xl">
                  100%
                </p>
                <p className="mt-0.5 text-xs text-white/60">Biometric Safe</p>
              </div>
              <div>
                <p className="font-display text-2xl font-extrabold tabular-nums text-white sm:text-3xl">
                  6 Days
                </p>
                <p className="mt-0.5 text-xs text-white/60">Mon–Sat Open</p>
              </div>
            </div>
          </motion.div>

          {/* Right Executive Portrait Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="relative mx-auto w-full max-w-sm sm:max-w-md lg:col-span-5 lg:max-w-none"
          >
            <div className="absolute -inset-4 rounded-[2.6rem] bg-gradient-to-tr from-bob-orange/35 via-amber-400/20 to-sky-400/15 blur-2xl" />

            <div className="relative rounded-[2.2rem] border border-white/20 bg-white/10 p-2.5 shadow-elevated backdrop-blur-md">
              <div className="relative aspect-[3/4] overflow-hidden rounded-[1.75rem] bg-bob-navyMid">
                <img
                  src="/images/burhan-hero.jpg"
                  alt="Burhan SK - Bank of Baroda CSP"
                  className="h-full w-full object-cover object-top"
                />
                <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-bob-navy/95 via-bob-navy/45 to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-3">
                  <div>
                    <p className="font-display text-xl font-extrabold text-white">Burhan SK</p>
                    <p className="text-xs font-medium text-amber-200">
                      Bank Mitra · Bank of Baroda CSP
                    </p>
                  </div>
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-bob-orangeBright to-bob-orangeDark text-white shadow-glow">
                    <ShieldCheck className="h-5 w-5" />
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Live Card 1 */}
            <div className="animate-floatSlow absolute -left-4 top-8 hidden items-center gap-3 rounded-2xl glass-light px-4 py-3 text-bob-navy shadow-elevated sm:flex">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                <Clock className="h-5 w-5" />
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider text-bob-navy/50">
                  Open Mon–Sat
                </p>
                <p className="text-xs font-extrabold">9:30 AM – 6:30 PM</p>
              </div>
            </div>

            {/* Floating Live Card 2 */}
            <div className="absolute -right-4 bottom-24 hidden items-center gap-2 rounded-full glass-light px-4 py-2 text-xs font-bold text-bob-navy shadow-elevated sm:flex">
              <CheckCircle2 className="h-4 w-4 text-bob-orange" />
              Instant Printed Receipt
            </div>
          </motion.div>
        </div>
      </section>

      {/* ========== TRUST BAR ========== */}
      <section className="relative -mt-6 z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-3 rounded-3xl border border-bob-line bg-white p-4 shadow-soft sm:p-6 md:grid-cols-4">
          {[
            { label: 'Account Opening', value: 'Zero Balance', sub: 'PMJDY / Savings' },
            { label: 'Life & Accident Cover', value: '₹2 Lakh', sub: 'PMJJBY / PMSBY' },
            { label: 'Cash Services', value: 'Instant AEPS', sub: 'Any Aadhaar Bank' },
            { label: 'Customer Support', value: 'Track Online', sub: 'Live Ref. Status' },
          ].map((item) => (
            <div key={item.label} className="rounded-2xl bg-bob-ivory/70 p-3.5 text-center sm:text-left">
              <p className="text-[11px] font-bold uppercase tracking-wider text-bob-orangeDark">
                {item.label}
              </p>
              <p className="mt-1 font-display text-lg font-extrabold text-bob-navy sm:text-xl">
                {item.value}
              </p>
              <p className="text-xs text-bob-navy/55">{item.sub}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ========== FEATURED SERVICES ========== */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="inline-block rounded-full bg-bob-orangeSoft px-3 py-1 text-[11px] font-extrabold uppercase tracking-[0.16em] text-bob-orangeDark">
              Popular Services
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-bob-navy sm:text-4xl">
              Everything you need from Bank of Baroda
            </h2>
          </div>
          <Link
            to="/services"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-bob-orangeDark transition hover:gap-2.5"
          >
            View all {services.length} services
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featuredServices.map((service) => {
            const Icon = ICON_MAP[service.iconName || 'Landmark'] || Landmark;
            return (
              <div
                key={service.id}
                className="group relative flex flex-col overflow-hidden rounded-3xl border border-bob-line bg-white p-6 shadow-card transition duration-300 hover:-translate-y-1.5 hover:border-bob-orange/40 hover:shadow-soft"
              >
                <div className="absolute right-0 top-0 h-24 w-24 translate-x-8 -translate-y-8 rounded-full bg-bob-orange/5 transition group-hover:scale-150 group-hover:bg-bob-orange/10" />
                <div className="flex items-start justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-bob-orangeSoft to-amber-50 text-bob-orange shadow-sm transition group-hover:from-bob-orange group-hover:to-bob-orangeDark group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="rounded-full bg-bob-sand px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-bob-navy/65">
                    {service.category}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-lg font-extrabold text-bob-navy">
                  {service.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-bob-navy/65">
                  {service.shortDescription}
                </p>

                <div className="mt-5 flex items-center justify-between border-t border-bob-line/70 pt-4">
                  <span className="text-xs font-bold text-emerald-700">
                    {service.feeInfo || 'Bank Norm'}
                  </span>
                  <Link
                    to={`/contact?serviceId=${service.id}`}
                    className="inline-flex items-center gap-1 rounded-full bg-bob-navy px-4 py-2 text-xs font-bold text-white transition hover:bg-bob-orange"
                  >
                    Apply Now
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ========== HOW IT WORKS ========== */}
      <section className="border-y border-bob-line bg-white py-20 dot-pattern-light">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-block rounded-full bg-bob-navy/5 px-3 py-1 text-[11px] font-extrabold uppercase tracking-[0.16em] text-bob-navy">
              Simple 3-Step Journey
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-bob-navy sm:text-4xl">
              Banking designed to save your time
            </h2>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {JOURNEY.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.step}
                  className="relative rounded-3xl border border-bob-line bg-bob-ivory p-7 shadow-card"
                >
                  <span className="font-display text-4xl font-extrabold text-bob-orange/20">
                    {item.step}
                  </span>
                  <div className="mt-2 flex h-12 w-12 items-center justify-center rounded-2xl bg-bob-navy text-white">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 font-display text-xl font-bold text-bob-navy">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-bob-navy/65">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ========== GOVT SCHEMES SPOTLIGHT ========== */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="inline-block rounded-full bg-emerald-50 px-3 py-1 text-[11px] font-extrabold uppercase tracking-[0.16em] text-emerald-700">
              Govt. of India Schemes
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-bob-navy sm:text-4xl">
              Protect &amp; grow your family’s future
            </h2>
          </div>
          <Link
            to="/schemes"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-bob-orangeDark transition hover:gap-2.5"
          >
            Check Eligibility
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {GOVT_SCHEMES.slice(0, 4).map((scheme) => (
            <Link
              key={scheme.id}
              to="/schemes"
              className="group overflow-hidden rounded-3xl border border-bob-line bg-white shadow-card transition duration-300 hover:-translate-y-1 hover:shadow-soft"
            >
              <div className={`bg-gradient-to-br ${scheme.accent} p-5 text-white`}>
                <span className="rounded-full bg-white/20 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider">
                  {scheme.code}
                </span>
                <p className="mt-4 font-display text-2xl font-extrabold">{scheme.benefit}</p>
                <p className="text-xs text-white/85">{scheme.premium}</p>
              </div>
              <div className="p-5">
                <h3 className="font-display text-base font-bold text-bob-navy group-hover:text-bob-orange">
                  {scheme.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-bob-navy/65">{scheme.tagline}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ========== COMMUNITY TESTIMONIALS ========== */}
      <section className="mesh-hero relative overflow-hidden py-20 text-white">
        <div className="pointer-events-none absolute inset-0 dot-pattern opacity-30" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-block rounded-full glass-dark px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-[0.16em] text-amber-300">
              Community Voices
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
              Trusted by neighbors every day
            </h2>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((t) => (
              <div key={t.name} className="rounded-3xl glass-dark p-7">
                <div className="flex items-center justify-between">
                  <div className="flex gap-1 text-amber-400">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <Quote className="h-5 w-5 text-white/25" />
                </div>
                <p className="mt-4 text-sm leading-relaxed text-white/85">“{t.quote}”</p>
                <div className="mt-5 border-t border-white/10 pt-4">
                  <p className="font-display text-sm font-bold text-white">{t.name}</p>
                  <p className="text-xs text-amber-200/80">{t.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== FAQ ========== */}
      <section className="mx-auto max-w-4xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="inline-block rounded-full bg-bob-orangeSoft px-3 py-1 text-[11px] font-extrabold uppercase tracking-[0.16em] text-bob-orangeDark">
            Quick Answers
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-bob-navy sm:text-4xl">
            Frequently asked questions
          </h2>
        </div>

        <div className="mt-10 space-y-3">
          {FAQS.map((faq, idx) => {
            const open = openFaq === idx;
            return (
              <div
                key={faq.q}
                className="overflow-hidden rounded-2xl border border-bob-line bg-white shadow-sm"
              >
                <button
                  onClick={() => setOpenFaq(open ? null : idx)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left"
                >
                  <span className="font-display text-sm font-bold text-bob-navy sm:text-base">
                    {faq.q}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-bob-orange transition-transform ${
                      open ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {open && (
                  <div className="border-t border-bob-line/60 bg-bob-ivory/50 px-6 py-4 text-sm leading-relaxed text-bob-navy/70">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* ========== FINAL CTA BANNER ========== */}
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[2.25rem] bg-gradient-to-r from-bob-orange via-bob-orangeDark to-[#B93F08] p-8 text-white shadow-glowLg sm:p-12">
          <div className="pointer-events-none absolute -right-12 -top-12 h-64 w-64 rounded-full bg-white/15 blur-2xl" />
          <div className="relative flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-xl">
              <h2 className="font-display text-2xl font-extrabold sm:text-4xl">
                Need banking help today?
              </h2>
              <p className="mt-2 text-sm text-white/90 sm:text-base">
                Book your slot online in 30 seconds or plan your savings with our smart calculators.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-bob-navy px-6 py-3.5 text-sm font-bold text-white shadow-elevated transition hover:bg-bob-navyLight"
              >
                Book Visit Now
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/calculators"
                className="inline-flex items-center gap-2 rounded-full bg-white/15 px-6 py-3.5 text-sm font-bold text-white backdrop-blur transition hover:bg-white/25"
              >
                <Calculator className="h-4 w-4" />
                Calculators
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
