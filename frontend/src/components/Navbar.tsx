import { useState } from 'react';
import { Lock, Menu, X } from 'lucide-react';

interface NavbarProps {
  onOpenAdmin: () => void;
}

const navLinks = [
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Calculator', href: '#calculator' },
  { label: 'Track Request', href: '#track' },
];

export default function Navbar({ onOpenAdmin }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-bob-line/80 bg-bob-ivory/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <a href="#top" className="flex items-center gap-3 group">
          <div className="relative flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-bob-orange to-bob-orangeDark text-white shadow-glow transition-transform duration-300 group-hover:scale-105">
            <span className="font-display text-xl font-extrabold tracking-tight">B</span>
            <span className="absolute -bottom-0.5 -right-0.5 h-3.5 w-3.5 rounded-full border-2 border-bob-ivory bg-bob-navy" />
          </div>
          <div className="leading-tight">
            <p className="font-display text-base font-extrabold tracking-tight text-bob-navy sm:text-lg">
              Burhan SK
            </p>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-bob-orangeDark">
              Bank of Baroda CSP
            </p>
          </div>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-bob-navy/75 transition-colors hover:text-bob-orange"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <button
            onClick={onOpenAdmin}
            className="inline-flex items-center gap-1.5 rounded-full border border-bob-line bg-white px-4 py-2 text-xs font-semibold text-bob-navy/80 transition hover:border-bob-navy/30 hover:text-bob-navy"
          >
            <Lock className="h-3.5 w-3.5" />
            Admin
          </button>
          <a
            href="#book"
            className="inline-flex items-center justify-center rounded-full bg-bob-orange px-5 py-2.5 text-sm font-semibold text-white shadow-glow transition hover:bg-bob-orangeDark"
          >
            Book a Visit
          </a>
        </div>

        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-bob-line bg-white text-bob-navy md:hidden"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-bob-line bg-white px-4 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3 py-2 text-sm font-medium text-bob-navy hover:bg-bob-ivory"
              >
                {link.label}
              </a>
            ))}
            <div className="mt-2 flex gap-2">
              <button
                onClick={() => {
                  setMobileOpen(false);
                  onOpenAdmin();
                }}
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border border-bob-line px-4 py-2.5 text-sm font-semibold text-bob-navy"
              >
                <Lock className="h-4 w-4" />
                Admin
              </button>
              <a
                href="#book"
                onClick={() => setMobileOpen(false)}
                className="inline-flex flex-1 items-center justify-center rounded-full bg-bob-orange px-4 py-2.5 text-sm font-semibold text-white"
              >
                Book Visit
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
