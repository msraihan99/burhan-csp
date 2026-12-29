export interface GovtScheme {
  id: string;
  code: string;
  title: string;
  tagline: string;
  category: 'Insurance' | 'Pension' | 'Savings' | 'Welfare';
  premium: string;
  benefit: string;
  minAge: number;
  maxAge: number;
  description: string;
  highlights: string[];
  documents: string[];
  accent: string;
}

export const GOVT_SCHEMES: GovtScheme[] = [
  {
    id: 'pmjdy',
    code: 'PMJDY',
    title: 'Pradhan Mantri Jan Dhan Yojana',
    tagline: 'Zero-balance savings account for every Indian family',
    category: 'Savings',
    premium: 'Zero Balance',
    benefit: 'RuPay Card + DBT',
    minAge: 10,
    maxAge: 99,
    description:
      'Open a zero-balance Bank of Baroda savings account with e-KYC, receive a RuPay Debit Card, and get direct government subsidies.',
    highlights: [
      'No minimum balance required',
      'Direct Benefit Transfer (DBT) ready',
      'Free RuPay Debit Card eligibility',
      'Easy biometric e-KYC opening',
    ],
    documents: ['Aadhaar Card', 'Passport-size Photo', 'Active Mobile Number'],
    accent: 'from-orange-500 to-amber-500',
  },
  {
    id: 'pmjjby',
    code: 'PMJJBY',
    title: 'Pradhan Mantri Jeevan Jyoti Bima',
    tagline: 'Affordable life protection backed by Govt. of India',
    category: 'Insurance',
    premium: '₹436 / year',
    benefit: '₹2 Lakh Cover',
    minAge: 18,
    maxAge: 50,
    description:
      'Renewable 1-year term life insurance offering ₹2 Lakh protection to your nominee in case of death due to any reason.',
    highlights: [
      '₹2,00,000 life insurance cover',
      'Only ₹436 annual auto-debit premium',
      'Simple enrollment with no medical test',
      'Available for BOB savings account holders',
    ],
    documents: ['BOB Savings Account', 'Aadhaar Card', 'Nominee Name & Date of Birth'],
    accent: 'from-blue-600 to-indigo-600',
  },
  {
    id: 'pmsby',
    code: 'PMSBY',
    title: 'Pradhan Mantri Suraksha Bima',
    tagline: 'Essential accident insurance at just ₹20 a year',
    category: 'Insurance',
    premium: '₹20 / year',
    benefit: '₹2 Lakh Cover',
    minAge: 18,
    maxAge: 70,
    description:
      'Ultra-affordable annual accident insurance providing ₹2 Lakh for accidental death or full disability and ₹1 Lakh for partial disability.',
    highlights: [
      'Just ₹20 per year (~₹1.66/month)',
      '₹2,00,000 accidental death/disability cover',
      'Automatic annual renewal option',
      'Instant confirmation at our CSP',
    ],
    documents: ['BOB Savings Account', 'Aadhaar Card', 'Nominee Details'],
    accent: 'from-emerald-500 to-teal-600',
  },
  {
    id: 'apy',
    code: 'APY',
    title: 'Atal Pension Yojana',
    tagline: 'Guaranteed monthly pension after age 60',
    category: 'Pension',
    premium: 'Flexible Monthly',
    benefit: '₹1,000–₹5,000/mo',
    minAge: 18,
    maxAge: 40,
    description:
      'Build a reliable retirement income guaranteed by the Government of India with monthly pension tiers from ₹1,000 up to ₹5,000.',
    highlights: [
      'Choice of ₹1k, ₹2k, ₹3k, ₹4k or ₹5k pension',
      'Lifetime pension to subscriber & spouse',
      'Corpus returned to nominee after both',
      'Auto-debit from your BOB savings account',
    ],
    documents: ['BOB Savings Account', 'Aadhaar Card', 'Mobile Number', 'Nominee Details'],
    accent: 'from-violet-600 to-purple-600',
  },
  {
    id: 'dbt',
    code: 'DBT / NPCI',
    title: 'PM-KISAN & Scholarship DBT Seeding',
    tagline: 'Receive government benefits directly in your account',
    category: 'Welfare',
    premium: 'Free Service',
    benefit: 'Direct Credits',
    minAge: 10,
    maxAge: 99,
    description:
      'Ensure your Aadhaar is properly mapped with NPCI so LPG subsidies, PM-KISAN installments, pensions, and student scholarships arrive on time.',
    highlights: [
      'NPCI mapper verification support',
      'PM-KISAN & scholarship credit checks',
      'LPG & welfare subsidy linking',
      'Instant status check via AEPS',
    ],
    documents: ['Original Aadhaar Card', 'BOB Passbook', 'Registered Mobile Number'],
    accent: 'from-rose-500 to-orange-500',
  },
  {
    id: 'ssy',
    code: 'SSY GUIDE',
    title: 'Sukanya Samriddhi Yojana Guidance',
    tagline: 'Long-term savings plan for a daughter’s future',
    category: 'Savings',
    premium: 'From ₹250 / year',
    benefit: 'Tax-Free Growth',
    minAge: 1,
    maxAge: 10,
    description:
      'Guidance for parents of girl children under age 10 to prepare documents and plan high-interest tax-advantaged education & future savings.',
    highlights: [
      'Designed for girl child below 10 years',
      'Low minimum annual deposit of ₹250',
      'Strong government-backed interest rate',
      'Document checklist assistance at CSP',
    ],
    documents: ['Girl Child Birth Certificate', 'Parent Aadhaar & PAN', 'Passport Photos'],
    accent: 'from-pink-500 to-rose-500',
  },
];

export const TESTIMONIALS = [
  {
    name: 'Md. Salim Uddin',
    role: 'Local Shopkeeper',
    quote:
      'Earlier I had to spend half a day traveling to the main branch. With Burhan SK’s CSP, cash withdrawal, transfers, and receipts take barely 5 minutes.',
    rating: 5,
  },
  {
    name: 'Priya Chakraborty',
    role: 'College Student',
    quote:
      'Burhan bhai helped me link my Aadhaar for DBT and check my scholarship credit smoothly. Everything was explained clearly without any confusion.',
    rating: 5,
  },
  {
    name: 'Abdul Karim',
    role: 'Senior Citizen',
    quote:
      'Very polite and patient service for elders. Checking my pension balance and printing a mini statement is always quick and trustworthy here.',
    rating: 5,
  },
];

export const FAQS = [
  {
    q: 'What documents do I need for biometric AEPS cash withdrawal?',
    a: 'You only need your Aadhaar number, the name of your Aadhaar-linked bank, and your thumbprint for secure biometric verification. You receive a printed confirmation slip immediately.',
  },
  {
    q: 'Is there any charge for opening a PMJDY zero-balance account?',
    a: 'No. Opening a Pradhan Mantri Jan Dhan Yojana (PMJDY) zero-balance savings account is free of charge. Just bring your Aadhaar Card, a passport photo, and an active mobile number.',
  },
  {
    q: 'Can I withdraw money from another bank account at this BOB CSP?',
    a: 'Yes! Through Aadhaar Enabled Payment System (AEPS), you can withdraw cash and check balance from any Indian bank account that is linked with your Aadhaar number.',
  },
  {
    q: 'How does the online request tracking code work?',
    a: 'When you book a visit or submit an enquiry on this website, you receive a unique reference code (like BOB-CSP-2026-1001). Enter it on the Track page anytime to see live status updates and remarks from Burhan SK.',
  },
  {
    q: 'Will anyone from the CSP ever ask for my OTP or ATM PIN?',
    a: 'Never. Burhan SK or Bank of Baroda will never ask for your ATM PIN, CVV, internet banking password, or secret OTP over phone or WhatsApp.',
  },
];

export const BRANCH_INFO = {
  owner: 'Burhan SK',
  title: 'Bank of Baroda CSP · Bank Mitra',
  hours: 'Mon – Sat · 9:30 AM – 6:30 PM',
  sundayNote: 'Closed on Sundays & Bank Holidays',
  phoneDisplay: '+91 XXXXX XXXXX',
  whatsappNumber: '919876543210', // Update with real number
  address: 'Burhan SK Bank of Baroda CSP Counter (update exact shop address in src/lib/cspData.ts)',
};
