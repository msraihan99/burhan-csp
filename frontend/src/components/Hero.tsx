import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Clock, ShieldCheck } from 'lucide-react';
import type { CspStats } from '../types';

interface HeroProps {
  stats: CspStats;
  backendOnline: boolean;
}

export default function Hero({ stats, backendOnline }: HeroProps) {
  return (
    <section id="top" className="relative overflow-hidden hero-grid">
      {/* Subtle warm ambient accents */}
      <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-bob-orange/10 blur-3xl" />
      <div className="pointer-events-none absolute -left-24 bottom-0 h-80 w-80 rounded-full bg-amber-200/20 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-14 sm:px-6 md:py-20 lg:grid-cols-12 lg:gap-10 lg:px-8 lg:py-24">
        {/* Left Copy */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="lg:col-span-7"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-bob-orange/25 bg-white px-4 py-1.5 shadow-sm">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-xs font-semibold tracking-wide text-bob-navy">
              Authorized Bank of Baroda CSP · Bank Mitra
            </span>
          </div>

          <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-bob-navy sm:text-5xl lg:text-6xl">
            Trusted neighborhood banking with{' '}
            <span className="relative inline-block text-bob-orange">
              Burhan SK
              <svg
                className="absolute -bottom-2 left-0 w-full text-bob-orange/30"
                viewBox="0 0 220 10"
                fill="none"
              >
                <path
                  d="M2 7C62 1.5 158 1.5 218 7"
                  stroke="currentColor"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-bob-navy/70 sm:text-lg">
            Fast, transparent, and personal Bank of Baroda Customer Service Point right in your
            community. Open accounts, withdraw cash via biometric AEPS, seed Aadhaar DBT, enroll in
            insurance schemes, and book your visit online.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#book"
              className="group inline-flex items-center gap-2 rounded-full bg-bob-orange px-7 py-3.5 text-sm font-semibold text-white shadow-glow transition hover:bg-bob-orangeDark"
            >
              Book a Service Visit
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#services"
              className="inline-flex items-center gap-2 rounded-full border border-bob-line bg-white px-7 py-3.5 text-sm font-semibold text-bob-navy transition hover:border-bob-navy/30 hover:bg-bob-sand/50"
            >
              Explore All Services
            </a>
          </div>

          {/* Trust Row */}
          <div className="mt-10 grid max-w-lg grid-cols-3 gap-4 border-t border-bob-line pt-7">
            <div>
              <p className="font-display text-2xl font-extrabold text-bob-navy tabular-nums sm:text-3xl">
                {stats.totalServices}+
              </p>
              <p className="mt-1 text-xs font-medium text-bob-navy/60">Banking Services</p>
            </div>
            <div>
              <p className="font-display text-2xl font-extrabold text-bob-navy tabular-nums sm:text-3xl">
                100%
              </p>
              <p className="mt-1 text-xs font-medium text-bob-navy/60">Biometric Safe</p>
            </div>
            <div>
              <p className="font-display text-2xl font-extrabold text-bob-orange tabular-nums sm:text-3xl">
                6 Days
              </p>
              <p className="mt-1 text-xs font-medium text-bob-navy/60">Mon–Sat Open</p>
            </div>
          </div>

          {!backendOnline && (
            <p className="mt-4 text-[11px] font-medium text-bob-navy/45">
              Showing preview catalog. Start Spring Boot + PostgreSQL to enable live bookings.
            </p>
          )}
        </motion.div>

        {/* Right Portrait Frame */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.1 }}
          className="relative mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none"
        >
          {/* Decorative offset frame */}
          <div className="absolute -inset-3 rounded-[2.25rem] bg-gradient-to-br from-bob-orange/20 via-transparent to-bob-navy/10 blur-sm" />

          <div className="relative overflow-hidden rounded-[2rem] border border-white/80 bg-white p-2.5 shadow-soft">
            <div className="relative aspect-[3/4] overflow-hidden rounded-[1.5rem] bg-bob-sand">
              <img
                src="/images/burhan-hero.jpg"
                alt="Burhan SK - Bank of Baroda CSP"
                className="h-full w-full object-cover object-top"
              />
              <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-bob-navy/85 via-bob-navy/30 to-transparent" />

              <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3">
                <div className="text-white">
                  <p className="font-display text-lg font-bold leading-tight">Burhan SK</p>
                  <p className="text-xs font-medium text-white/80">
                    Authorized CSP Operator · Bank of Baroda
                  </p>
                </div>
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-bob-orange text-white shadow-glow">
                  <ShieldCheck className="h-5 w-5" />
                </span>
              </div>
            </div>
          </div>

          {/* Floating Status Pill */}
          <div className="absolute -left-3 top-6 hidden items-center gap-2.5 rounded-2xl border border-bob-line bg-white/95 px-4 py-3 shadow-card backdrop-blur sm:flex">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
              <Clock className="h-4 w-4" />
            </div>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wide text-bob-navy/50">
                Branch Hours
              </p>
              <p className="text-xs font-bold text-bob-navy">9:30 AM – 6:30 PM</p>
            </div>
          </div>

          {/* Floating Verification Pill */}
          <div className="absolute -right-3 bottom-24 hidden items-center gap-2 rounded-full border border-bob-line bg-white/95 px-4 py-2 shadow-card backdrop-blur sm:flex">
            <CheckCircle2 className="h-4 w-4 text-bob-orange" />
            <span className="text-xs font-semibold text-bob-navy">Instant Printed Receipt</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
