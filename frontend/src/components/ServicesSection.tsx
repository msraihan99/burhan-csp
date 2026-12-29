import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Banknote,
  Clock,
  CreditCard,
  FileText,
  Fingerprint,
  HeartHandshake,
  Landmark,
  PiggyBank,
  Receipt,
  Send,
  Shield,
  ShieldCheck,
  UserPlus,
  X,
  Zap,
} from 'lucide-react';
import type { BankingService } from '../types';

interface ServicesSectionProps {
  services: BankingService[];
  onSelectService: (service: BankingService) => void;
}

const CATEGORIES = [
  'All',
  'Accounts & KYC',
  'Cash & AEPS',
  'Insurance & Pension',
  'Transfers & Bills',
];

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  UserPlus,
  Banknote,
  Receipt,
  Send,
  Fingerprint,
  ShieldCheck,
  HeartHandshake,
  Shield,
  Landmark,
  PiggyBank,
  Zap,
  CreditCard,
};

export default function ServicesSection({ services, onSelectService }: ServicesSectionProps) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedDetail, setSelectedDetail] = useState<BankingService | null>(null);

  const filtered = useMemo(() => {
    if (activeCategory === 'All') return services;
    return services.filter((s) => s.category.toLowerCase() === activeCategory.toLowerCase());
  }, [services, activeCategory]);

  return (
    <section id="services" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-bob-orange">
            CSP Banking Services
          </p>
          <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-bob-navy sm:text-4xl">
            Everyday banking, close to home
          </h2>
          <p className="mt-3 text-base text-bob-navy/65">
            Select any service to view required documents, processing time, and reserve your slot
            directly with Burhan SK.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                  active
                    ? 'bg-bob-navy text-white shadow-sm'
                    : 'border border-bob-line bg-white text-bob-navy/70 hover:border-bob-orange/40 hover:text-bob-navy'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((service) => {
          const Icon = ICON_MAP[service.iconName || 'Landmark'] || Landmark;
          return (
            <article
              key={service.id}
              className="group flex flex-col rounded-3xl border border-bob-line bg-white p-6 shadow-card transition duration-300 hover:-translate-y-1 hover:border-bob-orange/35 hover:shadow-soft"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-bob-orangeSoft text-bob-orange transition group-hover:bg-bob-orange group-hover:text-white">
                  <Icon className="h-5 w-5" />
                </div>
                <span className="rounded-full bg-bob-sand px-3 py-1 text-[11px] font-semibold text-bob-navy/70">
                  {service.category}
                </span>
              </div>

              <h3 className="mt-5 font-display text-lg font-bold tracking-tight text-bob-navy">
                {service.title}
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-bob-navy/65">
                {service.shortDescription}
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t border-bob-line/70 pt-4 text-xs text-bob-navy/60">
                {service.processingTime && (
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5 text-bob-orange" />
                    {service.processingTime}
                  </span>
                )}
                {service.feeInfo && (
                  <span className="font-semibold text-emerald-700">{service.feeInfo}</span>
                )}
              </div>

              <div className="mt-4 flex items-center justify-between gap-3">
                <button
                  onClick={() => setSelectedDetail(service)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-bob-navy/70 transition hover:text-bob-navy"
                >
                  <FileText className="h-3.5 w-3.5" />
                  Documents
                </button>
                <button
                  onClick={() => onSelectService(service)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-bob-navy px-4 py-2 text-xs font-semibold text-white transition hover:bg-bob-orange"
                >
                  Book Service
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </article>
          );
        })}
      </div>

      {/* Document Detail Modal */}
      {selectedDetail && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-bob-navy/60 p-4 backdrop-blur-sm"
          onClick={() => setSelectedDetail(null)}
        >
          <div
            className="w-full max-w-lg rounded-3xl border border-bob-line bg-white p-7 shadow-soft"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="rounded-full bg-bob-orangeSoft px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-bob-orangeDark">
                  {selectedDetail.category}
                </span>
                <h3 className="mt-3 font-display text-2xl font-bold text-bob-navy">
                  {selectedDetail.title}
                </h3>
              </div>
              <button
                onClick={() => setSelectedDetail(null)}
                className="rounded-full p-2 text-bob-navy/50 transition hover:bg-bob-sand hover:text-bob-navy"
                aria-label="Close details"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-bob-navy/75">
              {selectedDetail.detailedDescription || selectedDetail.shortDescription}
            </p>

            <div className="mt-6 rounded-2xl border border-bob-line bg-bob-ivory p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-bob-navy/50">
                Required Documents
              </p>
              <p className="mt-1.5 text-sm font-medium text-bob-navy">
                {selectedDetail.requiredDocuments || 'Aadhaar Card & Bank Passbook'}
              </p>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="rounded-2xl border border-bob-line bg-white p-3.5">
                <p className="text-[11px] font-semibold uppercase tracking-wide text-bob-navy/50">
                  Processing Time
                </p>
                <p className="mt-1 text-sm font-bold text-bob-navy">
                  {selectedDetail.processingTime || 'Same Day'}
                </p>
              </div>
              <div className="rounded-2xl border border-bob-line bg-white p-3.5">
                <p className="text-[11px] font-semibold uppercase tracking-wide text-bob-navy/50">
                  Fee / Charge
                </p>
                <p className="mt-1 text-sm font-bold text-emerald-700">
                  {selectedDetail.feeInfo || 'As per Bank norm'}
                </p>
              </div>
            </div>

            <button
              onClick={() => {
                const svc = selectedDetail;
                setSelectedDetail(null);
                onSelectService(svc);
              }}
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-bob-orange px-6 py-3.5 text-sm font-semibold text-white shadow-glow transition hover:bg-bob-orangeDark"
            >
              Proceed to Book This Service
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
