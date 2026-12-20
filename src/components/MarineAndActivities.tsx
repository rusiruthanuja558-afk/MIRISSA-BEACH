import { Compass, Fish, Sailboat, Sun, Waves } from 'lucide-react';
import { MIRISSA_IMAGES } from '../data/assets';
import type { SiteContent } from '../data/translations';
import { SafeImage } from './SafeImage';

interface MarineAndActivitiesProps {
  whaleWatching: SiteContent['whaleWatching'];
  marineLife: SiteContent['marineLife'];
  activities: SiteContent['activities'];
}

function SpeciesIllustration({ id }: { id: 'whale' | 'turtle' | 'dolphin' | 'reef' }) {
  if (id === 'whale') {
    return (
      <svg viewBox="0 0 120 72" className="w-24 h-14 text-[#0077B6]" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 42 C24 22, 62 18, 92 34 C99 38, 106 34, 112 24 C109 36, 107 42, 112 52 C104 46, 97 44, 88 46 C62 52, 26 52, 12 42 Z" fill="rgba(135, 206, 235, 0.25)" />
        <path d="M24 44 C40 48, 60 47, 74 44" opacity="0.65" />
        <path d="M48 22 C48 14, 44 10, 40 8" opacity="0.6" />
        <path d="M52 21 C54 14, 58 10, 62 9" opacity="0.6" />
        <circle cx="26" cy="37" r="1.6" fill="currentColor" stroke="none" />
      </svg>
    );
  }
  if (id === 'turtle') {
    return (
      <svg viewBox="0 0 120 72" className="w-24 h-14 text-[#0077B6]" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <ellipse cx="58" cy="37" rx="26" ry="17" fill="rgba(135, 206, 235, 0.25)" />
        <path d="M84 37 C94 34, 102 35, 105 39 C102 43, 93 43, 84 40" fill="rgba(189, 233, 255, 0.45)" />
        <path d="M68 23 C78 12, 90 12, 92 17 C86 22, 80 25, 74 26" />
        <path d="M68 51 C76 60, 86 61, 88 56 C82 52, 76 50, 72 48" />
        <path d="M40 26 C32 20, 26 22, 26 27 C31 29, 36 30, 38 30" />
        <path d="M40 48 C32 54, 26 52, 26 47 C31 45, 36 44, 38 44" />
        <path d="M46 28 L58 24 L70 28 L72 37 L68 46 L58 49 L46 46 L44 37 Z" opacity="0.55" />
      </svg>
    );
  }
  if (id === 'dolphin') {
    return (
      <svg viewBox="0 0 120 72" className="w-24 h-14 text-[#0077B6]" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M18 46 C34 22, 68 18, 92 34 C99 39, 106 42, 110 42 C102 46, 94 45, 86 43 C66 36, 44 36, 26 48 C22 52, 18 58, 12 58 C16 52, 16 49, 10 46 Z" fill="rgba(135, 206, 235, 0.25)" />
        <path d="M58 24 L62 12 L71 25" fill="rgba(189, 233, 255, 0.4)" />
        <path d="M22 58 C42 54, 62 62, 82 58 C94 55, 104 56, 110 58" opacity="0.4" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 120 72" className="w-24 h-14 text-[#0077B6]" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M22 36 C38 18, 70 18, 86 36 C70 54, 38 54, 22 36 Z" fill="rgba(135, 206, 235, 0.28)" />
      <path d="M86 36 L104 24 L100 36 L104 48 Z" fill="rgba(189, 233, 255, 0.45)" />
      <path d="M44 24 C48 32, 48 40, 44 48" opacity="0.65" />
      <path d="M58 22 C62 32, 62 40, 58 50" opacity="0.65" />
      <circle cx="34" cy="34" r="2" fill="currentColor" stroke="none" />
    </svg>
  );
}

function ActivityIcon({ id }: { id: 'surf' | 'snorkel' | 'kayak' | 'cruise' | 'yoga' }) {
  const cls = 'w-5 h-5 text-[#0077B6]';
  switch (id) {
    case 'surf':
      return <Waves className={cls} aria-hidden="true" />;
    case 'snorkel':
      return <Fish className={cls} aria-hidden="true" />;
    case 'kayak':
      return <Compass className={cls} aria-hidden="true" />;
    case 'cruise':
      return <Sailboat className={cls} aria-hidden="true" />;
    case 'yoga':
      return <Sun className={cls} aria-hidden="true" />;
  }
}

export function MarineAndActivities({
  whaleWatching,
  marineLife,
  activities,
}: MarineAndActivitiesProps) {
  return (
    <>
      {/* 8. Whale Watching — Deep Ocean Luxury Feature */}
      <section id="whale-watching" className="relative py-20 md:py-28 bg-[#023E5C] text-white overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 right-0 w-[560px] h-[560px] rounded-full bg-[radial-gradient(circle,rgba(135,206,235,0.22)_0%,transparent_70%)]"
        />
        <div className="max-w-7xl mx-auto px-5 sm:px-8 relative z-10">
          <div className="reveal-section grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-7 overflow-hidden rounded-3xl shadow-[0_28px_70px_-20px_rgba(0,0,0,0.45)] border border-white/15">
              <SafeImage
                src={MIRISSA_IMAGES.whaleWatchingOcean}
                alt="Blue whale raising its tail fluke off Mirissa, Sri Lanka"
                fallbackTitle={whaleWatching.title}
                className="w-full h-72 sm:h-96 lg:h-full object-cover hover:scale-[1.03] transition-transform duration-700"
              />
            </div>

            <div className="lg:col-span-5 flex flex-col justify-between gap-8 py-2">
              <div>
                <p className="text-xs font-semibold tracking-[0.14em] text-[#87CEEB] mb-3">
                  {whaleWatching.kicker}
                </p>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-white tracking-tight leading-[1.08] mb-5">
                  {whaleWatching.title}
                </h2>
                <p className="text-[15px] sm:text-base text-[#E8F7FF]/88 leading-[1.75]">
                  {whaleWatching.description}
                </p>
              </div>

              <div className="space-y-6">
                <dl className="grid grid-cols-2 gap-x-6 gap-y-5 border-y border-white/15 py-6">
                  {whaleWatching.details.map((item) => (
                    <div key={item.label}>
                      <dt className="text-xs text-[#BDE9FF]/80 mb-1">{item.label}</dt>
                      <dd className="text-sm sm:text-[15px] font-semibold text-white tabular-nums">
                        {item.value}
                      </dd>
                    </div>
                  ))}
                </dl>

                <p className="text-xs sm:text-sm text-[#E8F7FF]/75 leading-relaxed">
                  {whaleWatching.ethicsNote}
                </p>

                <a
                  href="#marine-life"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#87CEEB] text-[#023E5C] text-sm font-semibold hover:bg-[#BDE9FF] transition-colors w-fit"
                >
                  <span>{whaleWatching.ctaLabel}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. Marine Life — Bespoke Editorial Species Showcase */}
      <section id="marine-life" className="relative py-20 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="reveal-section max-w-2xl mb-14">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#0077B6] mb-3">
              {marineLife.kicker}
            </p>
            <h2 className="font-display ocean-gradient-text text-4xl sm:text-5xl font-semibold tracking-tight mb-4">
              {marineLife.title}
            </h2>
            <p className="text-[15px] sm:text-base text-[#023E5C]/80 leading-[1.72]">
              {marineLife.description}
            </p>
          </div>

          <div className="reveal-section grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {marineLife.species.map((item) => (
              <article
                key={item.id}
                className="rounded-3xl bg-gradient-to-b from-[#F4FBFF] to-[#E8F7FF]/80 border border-[#87CEEB]/35 p-6 sm:p-7 flex flex-col justify-between gap-6 hover:-translate-y-1 transition-transform duration-300"
              >
                <div>
                  <div className="mb-5">
                    <SpeciesIllustration id={item.id} />
                  </div>
                  <h3 className="font-display text-2xl font-semibold text-[#023E5C] mb-1">
                    {item.name}
                  </h3>
                  <p className="text-xs italic text-[#0077B6] mb-4">{item.latin}</p>
                  <p className="text-sm text-[#023E5C]/80 leading-[1.68]">{item.summary}</p>
                </div>
                <p className="text-xs font-medium text-[#023E5C]/65 pt-4 border-t border-[#0077B6]/12">
                  {item.season}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 10. Beach Activities — Refined Numbered Ledger */}
      <section id="activities" className="relative py-20 md:py-24 bg-gradient-to-b from-[#F4FBFF] to-[#E8F7FF]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="reveal-section grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-4 lg:sticky lg:top-28">
              <p className="text-xs font-semibold tracking-[0.14em] text-[#0077B6] mb-3">
                {activities.kicker}
              </p>
              <h2 className="font-display ocean-gradient-text text-4xl sm:text-5xl font-semibold tracking-tight mb-4">
                {activities.title}
              </h2>
              <p className="text-[15px] sm:text-base text-[#023E5C]/80 leading-[1.72]">
                {activities.description}
              </p>
            </div>

            <div className="lg:col-span-8 glass-panel rounded-[2rem] divide-y divide-[#0077B6]/12 overflow-hidden">
              {activities.items.map((item) => (
                <div
                  key={item.id}
                  className="p-6 sm:p-8 flex flex-col sm:flex-row sm:items-start gap-5 hover:bg-white/60 transition-colors"
                >
                  <div className="flex items-center gap-3 sm:w-20 shrink-0">
                    <span className="font-display text-2xl font-semibold text-[#0077B6]/70 tabular-nums">
                      {item.index}.
                    </span>
                    <ActivityIcon id={item.id} />
                  </div>
                  <div className="flex-1 space-y-1.5">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="text-lg font-semibold text-[#023E5C]">{item.title}</h3>
                      <span className="text-xs font-medium text-[#0077B6]">{item.timing}</span>
                    </div>
                    <p className="text-sm sm:text-[15px] text-[#023E5C]/78 leading-[1.68]">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
