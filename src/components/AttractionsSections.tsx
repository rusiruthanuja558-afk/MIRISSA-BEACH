import { ExternalLink } from 'lucide-react';
import { MIRISSA_IMAGES } from '../data/assets';
import { LANDMARK_COORDS, type SiteContent } from '../data/translations';
import { buildGoogleMapsUrl } from '../utils/tourism';
import { SafeImage } from './SafeImage';

interface AttractionsSectionsProps {
  about: SiteContent['about'];
  attractions: SiteContent['attractions'];
}

function getMapHref(id: string, label: string): string {
  const coord = LANDMARK_COORDS.find((item) => item.id === id) ?? LANDMARK_COORDS[2];
  return buildGoogleMapsUrl(coord.lat, coord.lng, label);
}

export function AttractionsSections({ about, attractions }: AttractionsSectionsProps) {
  return (
    <>
      {/* 2. About Mirissa */}
      <section id="about" className="relative py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="reveal-section grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold tracking-[0.14em] text-[#0077B6] mb-3">
                {about.kicker}
              </p>
              <h2 className="font-display ocean-gradient-text text-4xl sm:text-5xl font-semibold tracking-tight leading-[1.08] mb-5">
                {about.title}
              </h2>
              <p className="text-lg sm:text-xl font-medium text-[#023E5C] leading-relaxed">
                {about.lead}
              </p>
            </div>
            <div className="lg:col-span-7 space-y-5 text-[15px] sm:text-base text-[#023E5C]/80 leading-[1.75] max-w-[68ch]">
              {about.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </div>

          {/* Horizontal Coastal Facts Strip (Single clean row below editorial intro) */}
          <div className="reveal-section mt-14 pt-10 border-t border-[#0077B6]/15 grid grid-cols-2 lg:grid-cols-4 gap-8">
            {about.facts.map((fact) => (
              <div key={fact.label} className="space-y-1">
                <p className="font-display text-3xl sm:text-4xl font-semibold text-[#0077B6] tabular-nums tracking-tight">
                  {fact.value}
                </p>
                <p className="text-sm font-semibold text-[#023E5C]">{fact.label}</p>
                <p className="text-xs text-[#023E5C]/65">{fact.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Mirissa Beach — Balanced Split Feature */}
      <section id="mirissa-beach" className="relative py-20 md:py-24 bg-gradient-to-b from-white via-[#F1FAFF] to-[#E8F7FF]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="reveal-section grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-7 overflow-hidden rounded-3xl shadow-[0_24px_60px_-20px_rgba(0,119,182,0.22)]">
              <SafeImage
                src={MIRISSA_IMAGES.heroAerial}
                alt={attractions.mirissaBeach.alt}
                fallbackTitle={attractions.mirissaBeach.title}
                className="w-full h-72 sm:h-96 lg:h-full object-cover hover:scale-[1.03] transition-transform duration-700"
              />
            </div>

            <div className="lg:col-span-5 glass-panel rounded-3xl p-7 sm:p-10 flex flex-col justify-between gap-8">
              <div>
                <p className="text-xs font-semibold tracking-[0.14em] text-[#0077B6] mb-3">
                  {attractions.mirissaBeach.kicker}
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#023E5C] tracking-tight mb-3">
                  {attractions.mirissaBeach.title}
                </h2>
                <p className="text-base font-medium text-[#0077B6] mb-4">
                  {attractions.mirissaBeach.subtitle}
                </p>
                <p className="text-[15px] text-[#023E5C]/80 leading-[1.72]">
                  {attractions.mirissaBeach.description}
                </p>
              </div>

              <div className="space-y-5">
                <dl className="divide-y divide-[#0077B6]/12 border-t border-[#0077B6]/12">
                  {attractions.mirissaBeach.highlights.map((item) => (
                    <div key={item.label} className="py-3 flex items-baseline justify-between gap-4 text-sm">
                      <dt className="text-[#023E5C]/65 shrink-0">{item.label}</dt>
                      <dd className="font-semibold text-[#023E5C] text-right">{item.value}</dd>
                    </div>
                  ))}
                </dl>
                <a
                  href={getMapHref('beach', attractions.mirissaBeach.title)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#0077B6] hover:text-[#023E5C] transition-colors"
                >
                  <span>{attractions.mapLinkLabel}</span>
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Coconut Tree Hill — Full-Bleed Panoramic Showcase with Glass Overlay */}
      <section id="coconut-tree-hill" className="relative py-20 md:py-24 bg-[#E8F7FF]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="reveal-section relative rounded-[2rem] overflow-hidden shadow-[0_26px_70px_-24px_rgba(2,62,92,0.3)] min-h-[460px] md:min-h-[540px] flex items-end">
            <SafeImage
              src={MIRISSA_IMAGES.coconutTreeHill}
              alt={attractions.coconutTreeHill.alt}
              fallbackTitle={attractions.coconutTreeHill.title}
              className="absolute inset-0 w-full h-full object-cover object-[70%_40%]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#023E5C]/75 via-[#023E5C]/22 to-transparent" />

            <div className="relative z-10 w-full p-5 sm:p-8 md:p-10">
              <div className="max-w-lg rounded-3xl bg-white/80 backdrop-blur-xl border border-white/95 p-6 sm:p-7 shadow-[0_20px_50px_-15px_rgba(2,62,92,0.25)]">
                <p className="text-xs font-semibold tracking-[0.14em] text-[#0077B6] mb-2">
                  {attractions.coconutTreeHill.kicker}
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#023E5C] tracking-tight mb-2">
                  {attractions.coconutTreeHill.title}
                </h2>
                <p className="text-sm sm:text-base font-medium text-[#0077B6] mb-3">
                  {attractions.coconutTreeHill.subtitle}
                </p>
                <p className="text-[15px] text-[#023E5C]/82 leading-[1.7] mb-5">
                  {attractions.coconutTreeHill.description}
                </p>
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-[#023E5C]/75 mb-5">
                  {attractions.coconutTreeHill.highlights.map((item, idx) => (
                    <span key={item.label} className="inline-flex items-center gap-2">
                      {idx > 0 && <span className="text-[#0077B6]/45" aria-hidden="true">·</span>}
                      <span>
                        <strong className="font-semibold text-[#023E5C]">{item.label}:</strong> {item.value}
                      </span>
                    </span>
                  ))}
                </div>
                <a
                  href={getMapHref('hill', attractions.coconutTreeHill.title)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0077B6] text-white text-sm font-semibold hover:bg-[#023E5C] transition-colors"
                >
                  <span>{attractions.mapLinkLabel}</span>
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Parrot Rock — Reversed Asymmetric Editorial Split */}
      <section id="parrot-rock" className="relative py-20 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="reveal-section grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-5 order-2 lg:order-1 flex flex-col justify-between gap-8 py-2">
              <div>
                <p className="text-xs font-semibold tracking-[0.14em] text-[#0077B6] mb-3">
                  {attractions.parrotRock.kicker}
                </p>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#023E5C] tracking-tight leading-[1.08] mb-3">
                  {attractions.parrotRock.title}
                </h2>
                <p className="text-base font-medium text-[#0077B6] mb-4">
                  {attractions.parrotRock.subtitle}
                </p>
                <p className="text-[15px] sm:text-base text-[#023E5C]/80 leading-[1.75]">
                  {attractions.parrotRock.description}
                </p>
              </div>

              <div className="space-y-5">
                <dl className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-3 border-t border-[#0077B6]/15 pt-5">
                  {attractions.parrotRock.highlights.map((item) => (
                    <div key={item.label} className="flex flex-col sm:flex-col lg:flex-row lg:items-baseline lg:justify-between gap-1 text-sm">
                      <dt className="text-[#023E5C]/65">{item.label}</dt>
                      <dd className="font-semibold text-[#023E5C]">{item.value}</dd>
                    </div>
                  ))}
                </dl>
                <a
                  href={getMapHref('parrot', attractions.parrotRock.title)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#0077B6] hover:text-[#023E5C] transition-colors"
                >
                  <span>{attractions.mapLinkLabel}</span>
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 order-1 lg:order-2 overflow-hidden rounded-3xl shadow-[0_24px_60px_-20px_rgba(0,119,182,0.2)]">
              <SafeImage
                src={MIRISSA_IMAGES.parrotRockSunrise}
                alt={attractions.parrotRock.alt}
                fallbackTitle={attractions.parrotRock.title}
                className="w-full h-72 sm:h-96 lg:h-full object-cover hover:scale-[1.03] transition-transform duration-700"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 6. Secret Beach & 7. Mirissa Harbour — Dual Companion Coastal Chapters */}
      <section className="relative py-20 md:py-24 bg-gradient-to-b from-[#F4FBFF] to-[#E8F7FF]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
          {/* 6. Secret Beach */}
          <article
            id="secret-beach"
            className="reveal-section glass-panel rounded-[2rem] overflow-hidden flex flex-col"
          >
            <div className="aspect-[4/3] overflow-hidden">
              <SafeImage
                src={MIRISSA_IMAGES.secretBeachCove}
                alt={attractions.secretBeach.alt}
                fallbackTitle={attractions.secretBeach.title}
                className="w-full h-full object-cover hover:scale-[1.04] transition-transform duration-700"
              />
            </div>
            <div className="p-7 sm:p-9 flex flex-col flex-1 justify-between gap-6">
              <div>
                <p className="text-xs font-semibold tracking-[0.14em] text-[#0077B6] mb-2">
                  {attractions.secretBeach.kicker}
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#023E5C] tracking-tight mb-2">
                  {attractions.secretBeach.title}
                </h2>
                <p className="text-sm sm:text-base font-medium text-[#0077B6] mb-3">
                  {attractions.secretBeach.subtitle}
                </p>
                <p className="text-[15px] text-[#023E5C]/80 leading-[1.72]">
                  {attractions.secretBeach.description}
                </p>
              </div>
              <div className="space-y-4">
                <div className="border-t border-[#0077B6]/12 pt-4 flex flex-wrap gap-x-4 gap-y-1.5 text-xs sm:text-sm text-[#023E5C]/75">
                  {attractions.secretBeach.highlights.map((item, idx) => (
                    <span key={item.label} className="inline-flex items-center gap-2">
                      {idx > 0 && <span className="text-[#0077B6]/40" aria-hidden="true">·</span>}
                      <span>
                        <strong className="font-semibold text-[#023E5C]">{item.value}</strong>
                      </span>
                    </span>
                  ))}
                </div>
                <a
                  href={getMapHref('secret', attractions.secretBeach.title)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#0077B6] hover:text-[#023E5C] transition-colors"
                >
                  <span>{attractions.mapLinkLabel}</span>
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </article>

          {/* 7. Mirissa Harbour */}
          <article
            id="mirissa-harbour"
            className="reveal-section glass-panel rounded-[2rem] overflow-hidden flex flex-col"
          >
            <div className="aspect-[4/3] overflow-hidden">
              <SafeImage
                src={MIRISSA_IMAGES.mirissaHarbourSunset}
                alt={attractions.mirissaHarbour.alt}
                fallbackTitle={attractions.mirissaHarbour.title}
                className="w-full h-full object-cover hover:scale-[1.04] transition-transform duration-700"
              />
            </div>
            <div className="p-7 sm:p-9 flex flex-col flex-1 justify-between gap-6">
              <div>
                <p className="text-xs font-semibold tracking-[0.14em] text-[#0077B6] mb-2">
                  {attractions.mirissaHarbour.kicker}
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#023E5C] tracking-tight mb-2">
                  {attractions.mirissaHarbour.title}
                </h2>
                <p className="text-sm sm:text-base font-medium text-[#0077B6] mb-3">
                  {attractions.mirissaHarbour.subtitle}
                </p>
                <p className="text-[15px] text-[#023E5C]/80 leading-[1.72]">
                  {attractions.mirissaHarbour.description}
                </p>
              </div>
              <div className="space-y-4">
                <div className="border-t border-[#0077B6]/12 pt-4 flex flex-wrap gap-x-4 gap-y-1.5 text-xs sm:text-sm text-[#023E5C]/75">
                  {attractions.mirissaHarbour.highlights.map((item, idx) => (
                    <span key={item.label} className="inline-flex items-center gap-2">
                      {idx > 0 && <span className="text-[#0077B6]/40" aria-hidden="true">·</span>}
                      <span>
                        <strong className="font-semibold text-[#023E5C]">{item.value}</strong>
                      </span>
                    </span>
                  ))}
                </div>
                <a
                  href={getMapHref('harbour', attractions.mirissaHarbour.title)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#0077B6] hover:text-[#023E5C] transition-colors"
                >
                  <span>{attractions.mapLinkLabel}</span>
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </article>
        </div>
      </section>
    </>
  );
}
