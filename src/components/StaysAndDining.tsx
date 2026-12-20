import { ExternalLink, UtensilsCrossed } from 'lucide-react';
import type { SiteContent } from '../data/translations';

interface StaysAndDiningProps {
  hotels: SiteContent['hotels'];
  dining: SiteContent['dining'];
}

export function StaysAndDining({ hotels, dining }: StaysAndDiningProps) {
  return (
    <>
      {/* 11. Hotels & Resorts */}
      <section id="hotels" className="relative py-20 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="reveal-section flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.14em] text-[#0077B6] mb-3">
                {hotels.kicker}
              </p>
              <h2 className="font-display ocean-gradient-text text-4xl sm:text-5xl font-semibold tracking-tight mb-4">
                {hotels.title}
              </h2>
              <p className="text-[15px] sm:text-base text-[#023E5C]/80 leading-[1.72]">
                {hotels.description}
              </p>
            </div>
          </div>

          <div className="reveal-section grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {hotels.categories.map((stay, idx) => (
              <article
                key={stay.title}
                className="rounded-3xl bg-gradient-to-br from-[#F7FCFF] to-[#E8F7FF] border border-[#87CEEB]/35 p-7 sm:p-9 flex flex-col justify-between gap-6 hover:shadow-[0_18px_42px_-16px_rgba(0,119,182,0.18)] transition-all duration-300"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 text-xs text-[#0077B6] font-medium mb-4">
                    <span>{stay.zone}</span>
                    <span className="text-[#023E5C]/45" aria-hidden="true">0{idx + 1}</span>
                  </div>
                  <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#023E5C] mb-2">
                    {stay.title}
                  </h3>
                  <p className="text-xs sm:text-sm font-medium text-[#0077B6] mb-3">
                    {stay.vibe}
                  </p>
                  <p className="text-[15px] text-[#023E5C]/80 leading-[1.7]">
                    {stay.description}
                  </p>
                </div>

                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(stay.query)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#0077B6] hover:text-[#023E5C] transition-colors w-fit pt-3 border-t border-[#0077B6]/12"
                >
                  <span>{hotels.exploreLabel}</span>
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 12. Restaurants & Local Food */}
      <section id="dining" className="relative py-20 md:py-24 bg-gradient-to-b from-[#F4FBFF] to-[#E8F7FF]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="reveal-section max-w-2xl mb-12">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#0077B6] mb-3">
              {dining.kicker}
            </p>
            <h2 className="font-display ocean-gradient-text text-4xl sm:text-5xl font-semibold tracking-tight mb-4">
              {dining.title}
            </h2>
            <p className="text-[15px] sm:text-base text-[#023E5C]/80 leading-[1.72]">
              {dining.description}
            </p>
          </div>

          <div className="reveal-section glass-panel rounded-[2rem] divide-y divide-[#0077B6]/12 overflow-hidden">
            {dining.dishes.map((dish) => (
              <div
                key={dish.name}
                className="p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-4 items-baseline hover:bg-white/60 transition-colors"
              >
                <div className="md:col-span-4 flex items-start gap-3">
                  <UtensilsCrossed className="w-4 h-4 text-[#0077B6] mt-1 shrink-0" aria-hidden="true" />
                  <div>
                    <h3 className="text-lg font-semibold text-[#023E5C]">{dish.name}</h3>
                    <p className="text-xs text-[#0077B6] font-medium mt-0.5">{dish.localNote}</p>
                  </div>
                </div>
                <p className="md:col-span-6 text-sm sm:text-[15px] text-[#023E5C]/80 leading-[1.68]">
                  {dish.description}
                </p>
                <p className="md:col-span-2 md:text-right text-xs font-medium text-[#023E5C]/65 tabular-nums">
                  {dish.time}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
