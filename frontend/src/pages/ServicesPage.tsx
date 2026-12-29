import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  ArrowRight,
  Banknote,
  CheckSquare,
  Clock,
  CreditCard,
  FileText,
  Fingerprint,
  HeartHandshake,
  Landmark,
  PiggyBank,
  Receipt,
  Search,
  Send,
  Shield,
  ShieldCheck,
  Square,
  UserPlus,
  X,
  Zap,
} from 'lucide-react';
import type { BankingService } from '../types';

interface ServicesPageProps {
  services: BankingService[];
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

export default function ServicesPage({ services }: ServicesPageProps) {
  const [searchParams] = useSearchParams();
  const initialCat = searchParams.get('cat') || 'All';

  const [activeCategory, setActiveCategory] = useState(
    CATEGORIES.includes(initialCat) ? initialCat : 'All'
  );
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<BankingService | null>(null);
  const [checkedDocs, setCheckedDocs] = useState<Record<string, boolean>>({});

  const filtered = useMemo(() => {
    return services.filter((s) => {
      const catMatch =
        activeCategory === 'All' || s.category.toLowerCase() === activeCategory.toLowerCase();
      const q = query.trim().toLowerCase();
      const textMatch =
        !q ||
        s.title.toLowerCase().includes(q) ||
        s.shortDescription.toLowerCase().includes(q) ||
        s.category.toLowerCase().includes(q);
      return catMatch && textMatch;
    });
  }, [services, activeCategory, query]);

  const openChecklist = (svc: BankingService) => {
    setSelected(svc);
    setCheckedDocs({});
  };

  const docList = selected?.requiredDocuments
    ? selected.requiredDocuments.split(',').map((d) => d.trim()).filter(Boolean)
    : ['Aadhaar Card', 'Bank Passbook'];

  return (
    <div>
      {/* Page Hero */}
      <section className="mesh-hero relative overflow-hidden py-14 text-white sm:py-16">
        <div className="pointer-events-none absolute inset-0 dot-pattern opacity-35" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-block rounded-full glass-dark px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-[0.16em] text-amber-300">
            Authorized Service Catalog
          </span>
          <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-5xl">
            Banking Services
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-white/75 sm:text-base">
            Search services, inspect fees &amp; processing times, and use our interactive document
            checklist before you visit Burhan SK.
          </p>

          {/* Search Bar */}
          <div className="mt-7 max-w-xl">
            <div className="relative">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-white/50" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search AEPS, account, insurance, DBT, electricity bill..."
                className="w-full rounded-full border border-white/20 bg-white/10 py-3.5 pl-11 pr-4 text-sm text-white placeholder-white/50 backdrop-blur outline-none transition focus:border-bob-orangeBright focus:bg-white/15"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Filter & Grid */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`rounded-full px-4 py-2 text-xs font-bold transition ${
                  activeCategory === category
                    ? 'bg-bob-navy text-white shadow-sm'
                    : 'border border-bob-line bg-white text-bob-navy/70 hover:border-bob-orange/40 hover:text-bob-navy'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
          <p className="text-xs font-semibold text-bob-navy/55">
            Showing <strong className="text-bob-navy">{filtered.length}</strong> services
          </p>
        </div>

        {filtered.length === 0 ? (
          <div className="mt-10 rounded-3xl border border-dashed border-bob-line bg-white p-12 text-center">
            <p className="font-display text-lg font-bold text-bob-navy">No matching services</p>
            <p className="mt-1 text-sm text-bob-navy/60">Try clearing your search or category filter.</p>
          </div>
        ) : (
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((service) => {
              const Icon = ICON_MAP[service.iconName || 'Landmark'] || Landmark;
              return (
                <article
                  key={service.id}
                  className="group flex flex-col rounded-3xl border border-bob-line bg-white p-6 shadow-card transition duration-300 hover:-translate-y-1 hover:border-bob-orange/40 hover:shadow-soft"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-bob-orangeSoft text-bob-orange transition group-hover:bg-bob-orange group-hover:text-white">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="rounded-full bg-bob-sand px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-bob-navy/70">
                      {service.category}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-lg font-extrabold text-bob-navy">
                    {service.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-bob-navy/65">
                    {service.shortDescription}
                  </p>

                  <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-bob-line/70 pt-4 text-xs">
                    {service.processingTime && (
                      <span className="inline-flex items-center gap-1 text-bob-navy/65">
                        <Clock className="h-3.5 w-3.5 text-bob-orange" />
                        {service.processingTime}
                      </span>
                    )}
                    {service.feeInfo && (
                      <span className="font-bold text-emerald-700">{service.feeInfo}</span>
                    )}
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-2">
                    <button
                      onClick={() => openChecklist(service)}
                      className="inline-flex items-center gap-1.5 rounded-full border border-bob-line px-3.5 py-2 text-xs font-semibold text-bob-navy/80 transition hover:bg-bob-ivory"
                    >
                      <FileText className="h-3.5 w-3.5" />
                      Checklist
                    </button>
                    <Link
                      to={`/contact?serviceId=${service.id}`}
                      className="inline-flex items-center gap-1.5 rounded-full bg-bob-navy px-4 py-2 text-xs font-bold text-white transition hover:bg-bob-orange"
                    >
                      Book Visit
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* Interactive Document Checklist Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-bob-navy/65 p-4 backdrop-blur-sm"
          onClick={() => setSelected(null)}
        >
          <div
            className="w-full max-w-lg rounded-[2rem] border border-bob-line bg-white p-6 shadow-elevated sm:p-7"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="rounded-full bg-bob-orangeSoft px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-bob-orangeDark">
                  {selected.category}
                </span>
                <h3 className="mt-2 font-display text-2xl font-extrabold text-bob-navy">
                  {selected.title}
                </h3>
              </div>
              <button
                onClick={() => setSelected(null)}
                className="rounded-full p-2 text-bob-navy/50 transition hover:bg-bob-sand hover:text-bob-navy"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <p className="mt-3 text-sm leading-relaxed text-bob-navy/70">
              {selected.detailedDescription || selected.shortDescription}
            </p>

            <div className="mt-5 rounded-2xl border border-bob-line bg-bob-ivory p-4">
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-bob-navy/55">
                Interactive Document Checklist (tap to tick)
              </p>
              <div className="mt-3 space-y-2">
                {docList.map((doc) => {
                  const done = !!checkedDocs[doc];
                  return (
                    <button
                      key={doc}
                      onClick={() => setCheckedDocs((prev) => ({ ...prev, [doc]: !prev[doc] }))}
                      className={`flex w-full items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-left text-sm font-medium transition ${
                        done
                          ? 'border-emerald-200 bg-emerald-50 text-emerald-800 line-through'
                          : 'border-bob-line bg-white text-bob-navy hover:border-bob-orange/40'
                      }`}
                    >
                      {done ? (
                        <CheckSquare className="h-4 w-4 shrink-0 text-emerald-600" />
                      ) : (
                        <Square className="h-4 w-4 shrink-0 text-bob-navy/35" />
                      )}
                      {doc}
                    </button>
                  );
                })}
              </div>
            </div>

            <Link
              to={`/contact?serviceId=${selected.id}`}
              onClick={() => setSelected(null)}
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-bob-orange to-bob-orangeDark px-6 py-3.5 text-sm font-bold text-white shadow-glow transition hover:brightness-110"
            >
              Book Appointment for This Service
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
