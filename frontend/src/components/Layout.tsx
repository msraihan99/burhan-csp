import { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  Bell,
  Calculator,
  CalendarCheck,
  Clock,
  Compass,
  Home,
  Lock,
  MapPin,
  Menu,
  Phone,
  SearchCheck,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import type { Notice } from '../types';
import { BRANCH_INFO } from '../lib/cspData';

interface LayoutProps {
  children: React.ReactNode;
  notices: Notice[];
  backendOnline: boolean;
}

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/services' },
  { label: 'Schemes', to: '/schemes' },
  { label: 'Calculators', to: '/calculators' },
  { label: 'About', to: '/about' },
  { label: 'Track', to: '/track' },
];

const MOBILE_BAR = [
  { label: 'Home', to: '/', icon: Home },
  { label: 'Services', to: '/services', icon: Compass },
  { label: 'Schemes', to: '/schemes', icon: Sparkles },
  { label: 'Book', to: '/contact', icon: CalendarCheck },
  { label: 'Track', to: '/track', icon: SearchCheck },
];

export default function Layout({ children, notices, backendOnline }: LayoutProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  const tickerItems = notices.length
    ? [...notices, ...notices]
    : [
        {
          id: 1,
          badge: 'OPEN',
          title: 'Bank of Baroda CSP',
          content: 'Mon–Sat 9:30 AM – 6:30 PM · AEPS, Account Opening, DBT & Insurance',
        },
      ];

  return (
    <div className="flex min-h-screen flex-col bg-bob-ivory text-bob-navy">
      {/* Live Scrolling Notice Ticker */}
      <div className="relative overflow-hidden border-b border-white/10 bg-gradient-to-r from-bob-navy via-bob-navyLight to-bob-navy text-white no-print">
        <div className="flex items-center">
          <div className="z-10 flex shrink-0 items-center gap-1.5 bg-bob-orange px-3.5 py-2 text-[10px] font-extrabold uppercase tracking-widest text-white shadow-sm">
            <Bell className="h-3 w-3" />
            Live Updates
          </div>
          <div className="overflow-hidden py-2">
            <div className="flex w-max animate-marquee items-center gap-10 whitespace-nowrap pl-6 text-xs font-medium text-white/90 hover:[animation-play-state:paused]">
              {tickerItems.map((n, idx) => (
                <span key={`${n.id}-${idx}`} className="inline-flex items-center gap-2">
                  <span className="rounded bg-white/15 px-1.5 py-0.5 text-[10px] font-bold text-amber-300">
                    {n.badge}
                  </span>
                  <strong className="font-semibold text-white">{n.title}:</strong> {n.content}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Main Sticky Header */}
      <header
        className={`sticky top-0 z-40 border-b transition-colors duration-300 ${
          isHome
            ? 'border-bob-line/70 bg-white/90 backdrop-blur-xl'
            : 'border-bob-line bg-white/95 backdrop-blur-xl'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          <Link to="/" className="group flex items-center gap-3">
            <div className="relative flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-bob-orangeBright via-bob-orange to-bob-orangeDark text-white shadow-glow transition duration-300 group-hover:scale-105 group-hover:rotate-3">
              <span className="font-display text-xl font-extrabold tracking-tight">B</span>
              <span className="absolute -bottom-0.5 -right-0.5 h-3.5 w-3.5 rounded-full border-2 border-white bg-emerald-500" />
            </div>
            <div className="leading-tight">
              <p className="font-display text-base font-extrabold tracking-tight text-bob-navy sm:text-lg">
                Burhan SK
              </p>
              <p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-bob-orangeDark">
                Bank of Baroda CSP
              </p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-1 rounded-full border border-bob-line/80 bg-bob-ivory/90 p-1 lg:flex">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                    isActive
                      ? 'bg-bob-navy text-white shadow-sm'
                      : 'text-bob-navy/70 hover:bg-white hover:text-bob-navy'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden items-center gap-2.5 lg:flex">
            <Link
              to="/admin"
              className="inline-flex items-center gap-1.5 rounded-full border border-bob-line bg-white px-4 py-2 text-xs font-semibold text-bob-navy/80 transition hover:border-bob-navy/30 hover:text-bob-navy"
            >
              <Lock className="h-3.5 w-3.5" />
              Admin
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-bob-orange to-bob-orangeDark px-5 py-2.5 text-xs font-bold text-white shadow-glow transition hover:brightness-110"
            >
              <CalendarCheck className="h-3.5 w-3.5" />
              Book Visit
            </Link>
          </div>

          {/* Mobile Menu Trigger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-bob-line bg-white text-bob-navy transition hover:bg-bob-ivory lg:hidden"
            aria-label="Toggle navigation"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {menuOpen && (
          <div className="border-t border-bob-line bg-white px-4 py-4 shadow-soft lg:hidden">
            <div className="grid grid-cols-2 gap-2">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  onClick={() => setMenuOpen(false)}
                  className={({ isActive }) =>
                    `rounded-2xl px-4 py-3 text-sm font-semibold transition ${
                      isActive
                        ? 'bg-bob-navy text-white'
                        : 'bg-bob-ivory text-bob-navy hover:bg-bob-sand'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </div>
            <div className="mt-3 flex gap-2">
              <Link
                to="/admin"
                onClick={() => setMenuOpen(false)}
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border border-bob-line bg-white px-4 py-3 text-xs font-bold text-bob-navy"
              >
                <Lock className="h-3.5 w-3.5" />
                Admin Console
              </Link>
              <Link
                to="/contact"
                onClick={() => setMenuOpen(false)}
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-bob-orange px-4 py-3 text-xs font-bold text-white"
              >
                Book Visit
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1 pb-20 lg:pb-0">{children}</main>

      {/* Footer */}
      <footer className="relative overflow-hidden bg-bob-navy text-white no-print">
        <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-bob-orange/15 blur-3xl" />
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-bob-orangeBright to-bob-orangeDark font-display text-xl font-extrabold text-white shadow-glow">
                B
              </div>
              <div>
                <p className="font-display text-lg font-extrabold leading-tight">Burhan SK</p>
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-amber-300">
                  Bank of Baroda CSP
                </p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-white/65">
              Authorized Customer Service Point providing fast, trustworthy neighborhood banking,
              AEPS cash services, insurance, pension, and DBT support.
            </p>
            <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-[11px] font-semibold">
              <span
                className={`h-2 w-2 rounded-full ${
                  backendOnline ? 'bg-emerald-400' : 'bg-amber-400'
                }`}
              />
              {backendOnline ? 'Live PostgreSQL Backend Connected' : 'UI Preview Mode Active'}
            </div>
          </div>

          <div>
            <h4 className="font-display text-xs font-bold uppercase tracking-[0.16em] text-amber-300">
              Pages
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-white/70">
              <li>
                <Link to="/services" className="transition hover:text-bob-orangeBright">
                  All Banking Services
                </Link>
              </li>
              <li>
                <Link to="/schemes" className="transition hover:text-bob-orangeBright">
                  Government Schemes
                </Link>
              </li>
              <li>
                <Link to="/calculators" className="transition hover:text-bob-orangeBright">
                  FD, RD, EMI &amp; APY Calculators
                </Link>
              </li>
              <li>
                <Link to="/about" className="transition hover:text-bob-orangeBright">
                  About Burhan SK
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-xs font-bold uppercase tracking-[0.16em] text-amber-300">
              Customer Help
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-white/70">
              <li>
                <Link to="/contact" className="transition hover:text-bob-orangeBright">
                  Book a Service Visit
                </Link>
              </li>
              <li>
                <Link to="/track" className="transition hover:text-bob-orangeBright">
                  Track Request Status
                </Link>
              </li>
              <li>
                <Link to="/admin" className="transition hover:text-bob-orangeBright">
                  Admin Console
                </Link>
              </li>
              <li className="flex items-center gap-2 pt-1 text-xs text-emerald-300">
                <ShieldCheck className="h-4 w-4 shrink-0" />
                Zero OTP / PIN Sharing Policy
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-xs font-bold uppercase tracking-[0.16em] text-amber-300">
              Visit Counter
            </h4>
            <div className="mt-4 space-y-3 text-sm text-white/70">
              <p className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-bob-orangeBright" />
                <span>
                  {BRANCH_INFO.hours}
                  <br />
                  <span className="text-xs text-white/45">{BRANCH_INFO.sundayNote}</span>
                </span>
              </p>
              <p className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-bob-orangeBright" />
                <span>{BRANCH_INFO.address}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-bob-orangeBright" />
                <span>{BRANCH_INFO.phoneDisplay}</span>
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-white/45 sm:flex-row sm:px-6 lg:px-8">
            <p>© {new Date().getFullYear()} Burhan SK — Bank of Baroda CSP. All rights reserved.</p>
            <p>Powered by React · Spring Boot · PostgreSQL</p>
          </div>
        </div>
      </footer>

      {/* Mobile Sticky Bottom App Bar */}
      <nav className="fixed bottom-0 inset-x-0 z-40 border-t border-bob-line bg-white/95 px-2 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl lg:hidden no-print">
        <div className="grid grid-cols-5">
          {MOBILE_BAR.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `flex flex-col items-center justify-center gap-0.5 py-2.5 text-[10px] font-bold transition ${
                    isActive ? 'text-bob-orange' : 'text-bob-navy/55 hover:text-bob-navy'
                  }`
                }
              >
                <Icon className="h-4.5 w-4.5" />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </div>
      </nav>

      {/* Floating Calculator Shortcut (Desktop) */}
      {location.pathname !== '/calculators' && location.pathname !== '/admin' && (
        <Link
          to="/calculators"
          className="fixed bottom-6 right-6 z-30 hidden items-center gap-2 rounded-full bg-bob-navy px-4 py-3 text-xs font-bold text-white shadow-elevated transition hover:-translate-y-0.5 hover:bg-bob-orange lg:inline-flex no-print"
        >
          <Calculator className="h-4 w-4" />
          FD / EMI Calc
        </Link>
      )}
    </div>
  );
}
