import { useState, useEffect } from 'react';
import { Bell, ChevronLeft, ChevronRight } from 'lucide-react';
import type { Notice } from '../types';

interface NoticeBannerProps {
  notices: Notice[];
}

export default function NoticeBanner({ notices }: NoticeBannerProps) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (notices.length <= 1) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % notices.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [notices.length]);

  if (!notices.length) return null;

  const current = notices[index % notices.length];

  return (
    <div className="bg-bob-navy text-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2.5 text-xs sm:px-6 lg:px-8">
        <div className="flex min-w-0 items-center gap-3">
          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-bob-orange px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
            <Bell className="h-3 w-3" />
            {current.badge}
          </span>
          <p className="truncate text-white/90">
            <strong className="font-semibold text-white">{current.title}:</strong>{' '}
            {current.content}
          </p>
        </div>

        {notices.length > 1 && (
          <div className="flex shrink-0 items-center gap-1">
            <button
              onClick={() => setIndex((prev) => (prev - 1 + notices.length) % notices.length)}
              className="rounded-full p-1 text-white/70 transition hover:bg-white/10 hover:text-white"
              aria-label="Previous notice"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
            </button>
            <button
              onClick={() => setIndex((prev) => (prev + 1) % notices.length)}
              className="rounded-full p-1 text-white/70 transition hover:bg-white/10 hover:text-white"
              aria-label="Next notice"
            >
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
