import { useEffect, useState } from 'react';
import { Calendar, CheckCircle2, Copy, Loader2, Send } from 'lucide-react';
import { api } from '../lib/api';
import type { BankingService, ServiceRequestItem } from '../types';

interface BookingSectionProps {
  services: BankingService[];
  selectedService: BankingService | null;
  onRequestCreated?: (req: ServiceRequestItem) => void;
}

const TIME_SLOTS = [
  '09:30 AM – 11:30 AM',
  '11:30 AM – 01:30 PM',
  '02:00 PM – 04:00 PM',
  '04:00 PM – 06:30 PM',
];

export default function BookingSection({
  services,
  selectedService,
  onRequestCreated,
}: BookingSectionProps) {
  const [customerName, setCustomerName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [email, setEmail] = useState('');
  const [villageOrArea, setVillageOrArea] = useState('');
  const [serviceId, setServiceId] = useState<string>('');
  const [preferredDate, setPreferredDate] = useState('');
  const [preferredSlot, setPreferredSlot] = useState(TIME_SLOTS[0]);
  const [message, setMessage] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [created, setCreated] = useState<ServiceRequestItem | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (selectedService) {
      setServiceId(String(selectedService.id));
    }
  }, [selectedService]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      const chosenService = services.find((s) => String(s.id) === serviceId);
      const res = await api.createRequest({
        customerName,
        phoneNumber,
        email: email.trim() || undefined,
        villageOrArea: villageOrArea.trim() || undefined,
        serviceId: chosenService ? chosenService.id : null,
        serviceTitle: chosenService ? chosenService.title : 'General CSP Enquiry',
        preferredDate: preferredDate || undefined,
        preferredSlot,
        message: message.trim() || undefined,
      });
      setCreated(res);
      onRequestCreated?.(res);
      setCustomerName('');
      setPhoneNumber('');
      setEmail('');
      setVillageOrArea('');
      setMessage('');
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Could not submit request. Please check that the Spring Boot backend is running.'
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
    <section id="book" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-bob-orange">
            Online Appointment
          </p>
          <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-bob-navy sm:text-4xl">
            Book your visit or request a service
          </h2>
          <p className="mt-3 text-base leading-relaxed text-bob-navy/65">
            Submit your details ahead of time to skip waiting at the counter. You will receive a
            unique tracking code immediately so you can check progress anytime.
          </p>

          <div className="mt-8 space-y-4 rounded-3xl border border-bob-line bg-white p-6 shadow-card">
            <div className="flex items-start gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-bob-orangeSoft text-bob-orange">
                <Calendar className="h-4 w-4" />
              </div>
              <div>
                <p className="text-sm font-bold text-bob-navy">Working Hours</p>
                <p className="text-xs text-bob-navy/65">Monday – Saturday · 9:30 AM – 6:30 PM</p>
                <p className="text-xs text-bob-navy/50">Sunday closed (Bank holidays observed)</p>
              </div>
            </div>
            <div className="border-t border-bob-line/70 pt-4 text-xs text-bob-navy/65">
              <strong className="text-bob-navy">Reminder:</strong> Please bring your original
              Aadhaar Card, Bank Passbook, and Aadhaar-linked mobile number during your visit.
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="rounded-[2rem] border border-bob-line bg-white p-6 shadow-soft sm:p-8">
            {created ? (
              <div className="py-6 text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <h3 className="mt-5 font-display text-2xl font-extrabold text-bob-navy">
                  Request Confirmed!
                </h3>
                <p className="mt-2 text-sm text-bob-navy/65">
                  Thank you, <strong>{created.customerName}</strong>. Save your tracking code below
                  to check status updates from Burhan SK.
                </p>

                <div className="mx-auto mt-6 flex max-w-sm items-center justify-between rounded-2xl border border-dashed border-bob-orange/50 bg-bob-orangeSoft px-5 py-4">
                  <div className="text-left">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-bob-orangeDark">
                      Tracking Reference Code
                    </p>
                    <p className="mt-0.5 font-display text-xl font-extrabold tracking-wide text-bob-navy">
                      {created.referenceCode}
                    </p>
                  </div>
                  <button
                    onClick={copyRef}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-white px-3 py-2 text-xs font-semibold text-bob-navy shadow-sm transition hover:bg-bob-navy hover:text-white"
                  >
                    <Copy className="h-3.5 w-3.5" />
                    {copied ? 'Copied' : 'Copy'}
                  </button>
                </div>

                <button
                  onClick={() => setCreated(null)}
                  className="mt-6 rounded-full border border-bob-line px-6 py-2.5 text-xs font-semibold text-bob-navy transition hover:bg-bob-ivory"
                >
                  Submit Another Request
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-bob-navy">
                      Full Name *
                    </label>
                    <input
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="e.g., Rahul Sharma"
                      className="w-full rounded-xl border border-bob-line bg-bob-ivory px-4 py-3 text-sm outline-none transition focus:border-bob-orange focus:bg-white focus:ring-2 focus:ring-bob-orange/15"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-bob-navy">
                      Mobile Number *
                    </label>
                    <input
                      required
                      type="tel"
                      pattern="[6-9][0-9]{9}"
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, '').slice(0, 10))}
                      placeholder="10-digit mobile number"
                      className="w-full rounded-xl border border-bob-line bg-bob-ivory px-4 py-3 text-sm outline-none transition focus:border-bob-orange focus:bg-white focus:ring-2 focus:ring-bob-orange/15"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-bob-navy">
                      Village / Area
                    </label>
                    <input
                      value={villageOrArea}
                      onChange={(e) => setVillageOrArea(e.target.value)}
                      placeholder="Your locality"
                      className="w-full rounded-xl border border-bob-line bg-bob-ivory px-4 py-3 text-sm outline-none transition focus:border-bob-orange focus:bg-white focus:ring-2 focus:ring-bob-orange/15"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-bob-navy">
                      Email (optional)
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@example.com"
                      className="w-full rounded-xl border border-bob-line bg-bob-ivory px-4 py-3 text-sm outline-none transition focus:border-bob-orange focus:bg-white focus:ring-2 focus:ring-bob-orange/15"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-bob-navy">
                    Select Banking Service *
                  </label>
                  <select
                    value={serviceId}
                    onChange={(e) => setServiceId(e.target.value)}
                    className="w-full rounded-xl border border-bob-line bg-bob-ivory px-4 py-3 text-sm outline-none transition focus:border-bob-orange focus:bg-white focus:ring-2 focus:ring-bob-orange/15"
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
                    <label className="mb-1.5 block text-xs font-semibold text-bob-navy">
                      Preferred Date
                    </label>
                    <input
                      type="date"
                      value={preferredDate}
                      onChange={(e) => setPreferredDate(e.target.value)}
                      className="w-full rounded-xl border border-bob-line bg-bob-ivory px-4 py-3 text-sm outline-none transition focus:border-bob-orange focus:bg-white focus:ring-2 focus:ring-bob-orange/15"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-bob-navy">
                      Preferred Time Slot
                    </label>
                    <select
                      value={preferredSlot}
                      onChange={(e) => setPreferredSlot(e.target.value)}
                      className="w-full rounded-xl border border-bob-line bg-bob-ivory px-4 py-3 text-sm outline-none transition focus:border-bob-orange focus:bg-white focus:ring-2 focus:ring-bob-orange/15"
                    >
                      {TIME_SLOTS.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-bob-navy">
                    Notes / Questions (optional)
                  </label>
                  <textarea
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share any details so we can prepare your paperwork faster..."
                    className="w-full resize-none rounded-xl border border-bob-line bg-bob-ivory px-4 py-3 text-sm outline-none transition focus:border-bob-orange focus:bg-white focus:ring-2 focus:ring-bob-orange/15"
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
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-bob-orange px-6 py-3.5 text-sm font-semibold text-white shadow-glow transition hover:bg-bob-orangeDark disabled:opacity-60"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Submitting Request...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      Submit Service Request
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
