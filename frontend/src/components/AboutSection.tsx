import { Clock, Fingerprint, HeartHandshake, ReceiptText, ShieldCheck } from 'lucide-react';

const pillars = [
  {
    icon: Fingerprint,
    title: 'Biometric AEPS Security',
    desc: 'Every cash withdrawal, balance check, and e-KYC is verified securely via Aadhaar biometrics.',
  },
  {
    icon: ReceiptText,
    title: 'Instant Printed Receipts',
    desc: 'Transparent record keeping with immediate confirmation slip for every transaction.',
  },
  {
    icon: HeartHandshake,
    title: 'Personal Guidance',
    desc: 'Dedicated one-on-one help for senior citizens, students, farmers, and first-time account holders.',
  },
  {
    icon: Clock,
    title: 'Zero Long Branch Queues',
    desc: 'Save travel time and complete essential Bank of Baroda services quickly in your neighborhood.',
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="border-y border-bob-line bg-white py-20">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-5">
          <div className="relative mx-auto max-w-sm lg:max-w-none">
            <div className="overflow-hidden rounded-[2rem] border border-bob-line bg-bob-sand p-2 shadow-soft">
              <img
                src="/images/burhan-hero.jpg"
                alt="Burhan SK at Bank of Baroda CSP"
                className="aspect-[4/5] w-full rounded-[1.5rem] object-cover object-top"
              />
            </div>
            <div className="mt-4 flex items-center justify-between rounded-2xl border border-bob-line bg-bob-ivory px-5 py-3.5">
              <div>
                <p className="font-display text-sm font-bold text-bob-navy">Burhan SK</p>
                <p className="text-xs text-bob-navy/60">Bank Mitra · Bank of Baroda CSP</p>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                <ShieldCheck className="h-3.5 w-3.5" />
                Verified
              </span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-bob-orange">
            About the CSP
          </p>
          <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-bob-navy sm:text-4xl">
            Banking built on trust, dignity &amp; local care
          </h2>
          <p className="mt-4 text-base leading-relaxed text-bob-navy/70">
            Led by <strong className="font-semibold text-bob-navy">Burhan SK</strong>, our Bank of
            Baroda Customer Service Point makes essential banking simple, reliable, and accessible
            for every family in our area. Whether you are opening your first savings account,
            checking pension credits, or securing your family with PMJJBY/PMSBY insurance, you get
            clear guidance with zero confusion.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {pillars.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-bob-line bg-bob-ivory p-5 transition hover:border-bob-orange/35"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-bob-orange shadow-sm">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-display text-base font-bold text-bob-navy">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-bob-navy/65">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
