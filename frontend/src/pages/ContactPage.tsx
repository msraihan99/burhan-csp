import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  CheckCircle2,
  Clock,
  Copy,
  Loader2,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { api } from '../lib/api';
import { BRANCH_INFO } from '../lib/cspData';
import type { BankingService, ServiceRequestItem } from '../types';

interface ContactPageProps {
  services: BankingService[];
  onCreated: () => void;
}

const SLOTS = [
  '09:30 AM – 11:30 AM',
  '11:30 AM – 01:30 PM',
  '02:00 PM – 04:00 PM',
  '04:00 PM – 06:30 PM',
];

export default function ContactPage({ services, onCreated }: ContactPageProps) {
  const [searchParams] = useSearchParams();
  const qServiceId = searchParams.get('serviceId') || '';
  const qTopic = searchParams.get('topic') || '';

  const [customerName, setCustomerName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [email, setEmail] = useState('');
  const [villageOrArea, setVillageOrArea] = useState('');
  const [serviceId, setServiceId] = useState(qServiceId);
  const [preferredDate, setPreferredDate] = useState('');
  const [preferredSlot, setPreferredSlot] = useState(SLOTS[0]);
  const [message, setMessage] = useState(qTopic ? `Interested in: ${qTopic}` : '');

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [created, setCreated] = useState<ServiceRequestItem | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (qServiceId) setServiceId(qServiceId);
  }, [qServiceId]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      const svc = services.find((s) => String(s.id) === serviceId);
      const res = await api.createRequest({
        customerName,
        phoneNumber,
        email: email.trim() || undefined,
        villageOrArea: villageOrArea.trim() || undefined,
        serviceId: svc ? svc.id : null,
        serviceTitle: svc ? svc.title : qTopic || 'General CSP Enquiry',
        preferredDate: preferredDate || undefined,
        preferredSlot,
        message: message.trim() || undefined,
      });
      setCreated(res);
      onCreated();
      setCustomerName('');
      setPhoneNumber('');
      setEmail('');
      setVillageOrArea('');
      setMessage('');
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Could not reach Spring Boot backend. Start the backend server to save live bookings.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const copyRef = async () => {
    if (!created) return;
    await navigator.clipboard.writeText(created.referenceCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div>
      <section className="mesh-hero relative overflow-hidden py-14 text-white sm:py-16">
        <div className="pointer-events-none absolute inset-0 dot-pattern opacity-35" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-block rounded-full glass-dark px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-[0.16em] text-amber-300">
            Online Booking &amp; Support
          </span>
          <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-5xl">
            Book Your Visit
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-white/75 sm:text-base">
            Schedule your Bank of Baroda CSP appointment in seconds and receive an instant tracking
            code.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Contact Info Side */}
          <div className="space-y-5 lg:col-span-5">
            <div className="rounded-3xl border border-bob-line bg-white p-6 shadow-card">
              <h2 className="font-display text-xl font-extrabold text-bob-navy">
                CSP Counter Details
              </h2>
              <div className="mt-5 space-y-4 text-sm text-bob-navy/75">
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-bob-orangeSoft text-bob-orange">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-bold text-bob-navy">Opening Hours</p>
                    <p className="text-xs">{BRANCH_INFO.hours}</p>
                    <p className="text-xs text-bob-navy/50">{BRANCH_INFO.sundayNote}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-bob-orangeSoft text-bob-orange">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-bold text-bob-navy">Address</p>
                    <p className="text-xs">{BRANCH_INFO.address}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-bob-orangeSoft text-bob-orange">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-bold text-bob-navy">Phone / Support</p>
                    <p className="text-xs">{BRANCH_INFO.phoneDisplay}</p>
                  </div>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-3">
                <a
                  href={`https://wa.me/${BRANCH_INFO.whatsappNumber}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-emerald-600 px-4 py-3 text-xs font-bold text-white transition hover:bg-emerald-700"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp
                </a>
                <a
                  href={`tel:${BRANCH_INFO.phoneDisplay.replace(/\s+/g, '')}`}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-bob-navy px-4 py-3 text-xs font-bold text-white transition hover:bg-bob-orange"
                >
                  <Phone className="h-4 w-4" />
                  Call Counter
                </a>
              </div>
            </div>

            <div className="rounded-3xl bg-bob-sand/70 p-5 text-xs leading-relaxed text-bob-navy/70">
              <strong className="text-bob-navy">Bring these documents:</strong> Original Aadhaar
              Card, Bank of Baroda Passbook, and your Aadhaar-registered mobile phone for smooth
              e-KYC verification.
            </div>
          </div>

          {/* Booking Form */}
          <div className="lg:col-span-7">
            <div className="rounded-[2rem] border border-bob-line bg-white p-6 shadow-soft sm:p-8">
              {created ? (
                <div className="py-6 text-center">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <h3 className="mt-4 font-display text-2xl font-extrabold text-bob-navy">
                    Appointment Confirmed!
                  </h3>
                  <p className="mt-1 text-sm text-bob-navy/65">
                    Save this reference code to track updates from Burhan SK.
                  </p>
                  <div className="mx-auto mt-6 flex max-w-sm items-center justify-between rounded-2xl border border-dashed border-bob-orange/50 bg-bob-orangeSoft px-5 py-4">
                    <div className="text-left">
                      <p className="text-[10px] font-extrabold uppercase tracking-wider text-bob-orangeDark">
                        Reference Code
                      </p>
                      <p className="font-display text-xl font-extrabold text-bob-navy">
                        {created.referenceCode}
                      </p>
                    </div>
                    <button
                      onClick={copyRef}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-white px-3 py-2 text-xs font-bold text-bob-navy shadow-sm hover:bg-bob-navy hover:text-white"
                    >
                      <Copy className="h-3.5 w-3.5" />
                      {copied ? 'Copied' : 'Copy'}
                    </button>
                  </div>
                  <div className="mt-6 flex flex-wrap justify-center gap-3">
                    <Link
                      to="/track"
                      className="rounded-full bg-bob-navy px-6 py-2.5 text-xs font-bold text-white"
                    >
                      Track Status
                    </Link>
                    <button
                      onClick={() => setCreated(null)}
                      className="rounded-full border border-bob-line px-6 py-2.5 text-xs font-bold text-bob-navy"
                    >
                      New Request
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <h2 className="font-display text-xl font-extrabold text-bob-navy">
                    Service Request Form
                  </h2>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-xs font-bold text-bob-navy">
                        Full Name *
                      </label>
                      <input
                        required
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder="e.g., Rahul Sharma"
                        className="w-full rounded-xl border border-bob-line bg-bob-ivory px-4 py-3 text-sm outline-none focus:border-bob-orange focus:bg-white focus:ring-2 focus:ring-bob-orange/15"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-bold text-bob-navy">
                        Mobile Number *
                      </label>
                      <input
                        required
                        type="tel"
                        pattern="[6-9][0-9]{9}"
                        value={phoneNumber}
                        onChange={(e) =>
                          setPhoneNumber(e.target.value.replace(/\D/g, '').slice(0, 10))
                        }
                        placeholder="10-digit mobile"
                        className="w-full rounded-xl border border-bob-line bg-bob-ivory px-4 py-3 text-sm outline-none focus:border-bob-orange focus:bg-white focus:ring-2 focus:ring-bob-orange/15"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-xs font-bold text-bob-navy">
                        Village / Area
                      </label>
                      <input
                        value={villageOrArea}
                        onChange={(e) => setVillageOrArea(e.target.value)}
                        placeholder="Your locality"
                        className="w-full rounded-xl border border-bob-line bg-bob-ivory px-4 py-3 text-sm outline-none focus:border-bob-orange focus:bg-white"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-bold text-bob-navy">
                        Email (optional)
                      </label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@example.com"
                        className="w-full rounded-xl border border-bob-line bg-bob-ivory px-4 py-3 text-sm outline-none focus:border-bob-orange focus:bg-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-bold text-bob-navy">
                      Select Service
                    </label>
                    <select
                      value={serviceId}
                      onChange={(e) => setServiceId(e.target.value)}
                      className="w-full rounded-xl border border-bob-line bg-bob-ivory px-4 py-3 text-sm outline-none focus:border-bob-orange focus:bg-white"
                    >
                      <option value="">General CSP Enquiry</option>
                      {services.map((s) => (
                        <option key={s.id} value={String(s.id)}>
                          {s.title} ({s.category})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-xs font-bold text-bob-navy">
                        Preferred Date
                      </label>
                      <input
                        type="date"
                        value={preferredDate}
                        onChange={(e) => setPreferredDate(e.target.value)}
                        className="w-full rounded-xl border border-bob-line bg-bob-ivory px-4 py-3 text-sm outline-none focus:border-bob-orange focus:bg-white"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-bold text-bob-navy">
                        Preferred Slot
                      </label>
                      <select
                        value={preferredSlot}
                        onChange={(e) => setPreferredSlot(e.target.value)}
                        className="w-full rounded-xl border border-bob-line bg-bob-ivory px-4 py-3 text-sm outline-none focus:border-bob-orange focus:bg-white"
                      >
                        {SLOTS.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-bold text-bob-navy">
                      Notes / Message (optional)
                    </label>
                    <textarea
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Any questions or details for Burhan SK..."
                      className="w-full resize-none rounded-xl border border-bob-line bg-bob-ivory px-4 py-3 text-sm outline-none focus:border-bob-orange focus:bg-white"
                    />
                  </div>

                  {error && (
                    <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-700">
                      {error}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-bob-orangeBright to-bob-orangeDark px-6 py-3.5 text-sm font-bold text-white shadow-glow transition hover:brightness-110 disabled:opacity-60"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Submitting...
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" />
                        Confirm Service Request
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
