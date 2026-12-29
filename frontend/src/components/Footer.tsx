import { Clock, MapPin, ShieldCheck } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-bob-navy text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-3 lg:px-8">
        <div>
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-bob-orange font-display text-lg font-extrabold">
              B
            </div>
            <div>
              <p className="font-display text-base font-bold">Burhan SK</p>
              <p className="text-[11px] uppercase tracking-wider text-amber-200">
                Bank of Baroda CSP
              </p>
            </div>
          </div>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/65">
            Your trusted neighborhood Customer Service Point for Bank of Baroda accounts, AEPS cash
            services, remittances, DBT seeding, and government insurance schemes.
          </p>
        </div>

        <div>
          <h4 className="font-display text-sm font-bold uppercase tracking-wider text-white/80">
            Quick Links
          </h4>
          <ul className="mt-4 space-y-2.5 text-sm text-white/65">
            <li>
              <a href="#services" className="transition hover:text-bob-orange">
                Banking Services
              </a>
            </li>
            <li>
              <a href="#about" className="transition hover:text-bob-orange">
                About Burhan SK
              </a>
            </li>
            <li>
              <a href="#calculator" className="transition hover:text-bob-orange">
                FD / RD / EMI Calculator
              </a>
            </li>
            <li>
              <a href="#track" className="transition hover:text-bob-orange">
                Track Service Request
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-display text-sm font-bold uppercase tracking-wider text-white/80">
            Visit Information
          </h4>
          <div className="mt-4 space-y-3 text-sm text-white/65">
            <p className="flex items-start gap-2.5">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-bob-orange" />
              Mon – Sat: 9:30 AM – 6:30 PM
            </p>
            <p className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-bob-orange" />
              Burhan SK Bank of Baroda CSP Counter (update address in Footer.tsx)
            </p>
            <p className="flex items-start gap-2.5">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
              Never share your OTP, ATM PIN, or password with anyone.
            </p>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-white/45 sm:flex-row sm:px-6 lg:px-8">
          <p>© {new Date().getFullYear()} Burhan SK — Bank of Baroda CSP. All rights reserved.</p>
          <p>Full-Stack Portal · React + Spring Boot + PostgreSQL</p>
        </div>
      </div>
    </footer>
  );
}
