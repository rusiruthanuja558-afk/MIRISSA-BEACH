import { useState } from 'react';
import { Compass, ExternalLink, MapPin } from 'lucide-react';
import { LANDMARK_COORDS, type SiteContent } from '../data/translations';
import {
  buildGoogleMapsUrl,
  getLandmarkById,
  getSeasonRating,
} from '../utils/tourism';

interface TravelGuideAndMapProps {
  guide: SiteContent['travelGuide'];
  map: SiteContent['map'];
}

export function TravelGuideAndMap({ guide, map }: TravelGuideAndMapProps) {
  const [selectedMonth, setSelectedMonth] = useState(1); // February (peak default)
  const [selectedLandmarkId, setSelectedLandmarkId] = useState('hill');

  const rating = getSeasonRating(selectedMonth);
  const seasonInfo = guide.seasonLabels[rating];

  const activeCoord = getLandmarkById(LANDMARK_COORDS, selectedLandmarkId) ?? LANDMARK_COORDS[0];
  const activeCopy =
    map.landmarks.find((item) => item.id === activeCoord.id) ?? map.landmarks[0];

  const seasonAccentClass =
    rating === 'peak'
      ? 'text-[#0077B6]'
      : rating === 'shoulder'
      ? 'text-[#023E5C]'
      : 'text-[#035388]';

  return (
    <>
      {/* 14. Travel Guide */}
      <section id="travel-guide" className="relative py-20 md:py-24 bg-gradient-to-b from-[#F4FBFF] to-[#E8F7FF]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="reveal-section max-w-2xl mb-12">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#0077B6] mb-3">
              {guide.kicker}
            </p>
            <h2 className="font-display ocean-gradient-text text-4xl sm:text-5xl font-semibold tracking-tight mb-4">
              {guide.title}
            </h2>
            <p className="text-[15px] sm:text-base text-[#023E5C]/80 leading-[1.72]">
              {guide.description}
            </p>
          </div>

          {/* Interactive Monthly Season Guide */}
          <div className="reveal-section glass-panel rounded-[2rem] p-6 sm:p-10 mb-10">
            <p className="text-xs font-semibold tracking-[0.1em] text-[#023E5C]/70 mb-4">
              {guide.monthPrompt}
            </p>
            <div
              role="tablist"
              aria-label={guide.monthPrompt}
              className="grid grid-cols-4 sm:grid-cols-6 lg:grid-cols-12 gap-2 mb-8"
            >
              {guide.months.map((month, idx) => {
                const isActive = idx === selectedMonth;
                return (
                  <button
                    key={month}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedMonth(idx)}
                    className={`py-2.5 px-2 rounded-xl text-xs sm:text-sm font-semibold cursor-pointer transition-all min-h-[40px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0077B6] ${
                      isActive
                        ? 'bg-[#0077B6] text-white shadow-sm'
                        : 'bg-white/70 text-[#023E5C]/80 hover:bg-white hover:text-[#0077B6]'
                    }`}
                  >
                    {month}
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-6 border-t border-[#0077B6]/12">
              <div className="lg:col-span-6 space-y-2">
                <h3 className={`font-display text-2xl sm:text-3xl font-semibold ${seasonAccentClass}`}>
                  {seasonInfo.title}
                </h3>
                <p className="text-[15px] text-[#023E5C]/80 leading-[1.7]">
                  {seasonInfo.summary}
                </p>
              </div>
              <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <p className="text-xs font-semibold text-[#0077B6] mb-1">
                    {guide.monthPrompt.includes('මාසය') ? 'මුහුද සහ පිහිනීම' : 'Sea & Swim'}
                  </p>
                  <p className="text-sm text-[#023E5C]/85 leading-relaxed">{seasonInfo.sea}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#0077B6] mb-1">
                    {guide.monthPrompt.includes('මාසය') ? 'තල්මසුන් නැරඹීම' : 'Whale Watching'}
                  </p>
                  <p className="text-sm text-[#023E5C]/85 leading-relaxed">{seasonInfo.whale}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Routes & Visitor Essentials */}
          <div className="reveal-section grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="rounded-3xl bg-white/80 border border-[#87CEEB]/35 p-7 sm:p-9">
              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#023E5C] mb-6">
                {guide.gettingThereTitle}
              </h3>
              <dl className="divide-y divide-[#0077B6]/12">
                {guide.routes.map((route) => (
                  <div key={route.from} className="py-4 first:pt-0 last:pb-0 space-y-1">
                    <div className="flex items-baseline justify-between gap-4">
                      <dt className="font-semibold text-[#023E5C]">{route.from}</dt>
                      <dd className="text-sm font-semibold text-[#0077B6] tabular-nums shrink-0">
                        {route.duration}
                      </dd>
                    </div>
                    <p className="text-sm text-[#023E5C]/75 leading-relaxed">{route.note}</p>
                  </div>
                ))}
              </dl>
            </div>

            <div className="rounded-3xl bg-white/80 border border-[#87CEEB]/35 p-7 sm:p-9">
              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#023E5C] mb-6">
                {guide.essentialsTitle}
              </h3>
              <dl className="divide-y divide-[#0077B6]/12">
                {guide.essentials.map((item) => (
                  <div key={item.title} className="py-4 first:pt-0 last:pb-0 space-y-1">
                    <dt className="font-semibold text-[#023E5C]">{item.title}</dt>
                    <dd className="text-sm text-[#023E5C]/75 leading-relaxed">{item.detail}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* 15. Interactive Coastal Map */}
      <section id="interactive-map" className="relative py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="reveal-section max-w-2xl mb-12">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#0077B6] mb-3">
              {map.kicker}
            </p>
            <h2 className="font-display ocean-gradient-text text-4xl sm:text-5xl font-semibold tracking-tight mb-4">
              {map.title}
            </h2>
            <p className="text-[15px] sm:text-base text-[#023E5C]/80 leading-[1.72]">
              {map.description}
            </p>
          </div>

          <div className="reveal-section grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Illustrated Interactive Mirissa Coastal Map */}
            <div className="lg:col-span-7 relative rounded-[2rem] overflow-hidden border border-[#87CEEB]/45 bg-gradient-to-b from-[#EFFBFF] via-[#C6EAFF] to-[#87CEEB] shadow-[0_24px_56px_-22px_rgba(0,119,182,0.22)] min-h-[360px] sm:min-h-[440px]">
              {/* Stylised Coastline SVG */}
              <svg
                viewBox="0 0 800 500"
                className="absolute inset-0 w-full h-full"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                {/* Landmass / Palm Peninsula */}
                <path
                  d="M0,0 L800,0 L800,220 C755,212 720,185 685,190 C650,196 635,232 610,232 C580,232 560,210 515,210 C455,210 420,238 355,235 C295,232 255,260 220,256 C188,252 172,218 148,195 C120,170 72,186 0,205 Z"
                  fill="#F3FAF4"
                />
                {/* Soft Sand Shoreline */}
                <path
                  d="M0,205 C72,186 120,170 148,195 C172,218 188,252 220,256 C255,260 295,232 355,235 C420,238 455,210 515,210 C560,210 580,232 610,232 C635,232 650,196 685,190 C720,185 755,212 800,220"
                  fill="none"
                  stroke="#EED9B7"
                  strokeWidth="12"
                  strokeLinecap="round"
                />
                {/* Ocean Contour Lines */}
                <path
                  d="M0,260 C180,295 360,260 540,285 C670,304 750,275 800,270"
                  fill="none"
                  stroke="rgba(0,119,182,0.18)"
                  strokeWidth="1.5"
                />
                <path
                  d="M0,330 C210,365 400,320 600,350 C705,365 760,340 800,335"
                  fill="none"
                  stroke="rgba(0,119,182,0.22)"
                  strokeWidth="1.5"
                  strokeDasharray="6 6"
                />
                <path
                  d="M0,410 C220,445 430,395 650,425 C725,436 770,415 800,408"
                  fill="none"
                  stroke="rgba(0,119,182,0.28)"
                  strokeWidth="1.5"
                />
                {/* Parrot Rock tiny islet */}
                <ellipse cx="512" cy="248" rx="12" ry="8" fill="#B8C8BE" stroke="#0077B6" strokeWidth="1" opacity="0.7" />
              </svg>

              {/* Compass Rose Label */}
              <div className="pointer-events-none absolute top-4 right-4 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/75 backdrop-blur-md text-[11px] font-semibold text-[#023E5C]">
                <Compass className="w-3.5 h-3.5 text-[#0077B6]" aria-hidden="true" />
                <span>N · 5.95°</span>
              </div>

              {/* Interactive Landmark Pins */}
              {LANDMARK_COORDS.map((coord) => {
                const landmarkCopy = map.landmarks.find((item) => item.id === coord.id);
                if (!landmarkCopy) return null;
                const isSelected = coord.id === activeCoord.id;

                return (
                  <button
                    key={coord.id}
                    type="button"
                    onClick={() => setSelectedLandmarkId(coord.id)}
                    aria-pressed={isSelected}
                    aria-label={landmarkCopy.name}
                    style={{ left: `${coord.xPercent}%`, top: `${coord.yPercent}%` }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold cursor-pointer transition-all whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#023E5C] ${
                      isSelected
                        ? 'z-20 bg-[#0077B6] text-white scale-110 shadow-[0_12px_26px_-8px_rgba(0,119,182,0.7)]'
                        : 'z-10 bg-white/92 text-[#023E5C] hover:bg-white hover:text-[#0077B6] shadow-md border border-[#87CEEB]/50'
                    }`}
                  >
                    <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span className="hidden sm:inline">{landmarkCopy.name}</span>
                  </button>
                );
              })}

              {/* Small Indian Ocean label */}
              <p className="pointer-events-none absolute bottom-4 left-5 text-xs font-medium tracking-[0.2em] text-[#023E5C]/55">
                INDIAN OCEAN
              </p>
            </div>

            {/* Synchronized Glass Detail Card */}
            <div className="lg:col-span-5 glass-panel rounded-[2rem] p-7 sm:p-9 flex flex-col justify-between gap-6">
              <div>
                <p className="text-xs font-semibold tracking-[0.12em] text-[#0077B6] mb-2">
                  {map.selectPrompt} · {activeCopy.category}
                </p>
                <h3 className="font-display text-3xl sm:text-4xl font-semibold text-[#023E5C] tracking-tight mb-3">
                  {activeCopy.name}
                </h3>
                <p className="text-[15px] text-[#023E5C]/80 leading-[1.72] mb-5">
                  {activeCopy.description}
                </p>
                <p className="text-sm text-[#0077B6] font-medium leading-relaxed">
                  {activeCopy.tip}
                </p>
              </div>

              <div className="space-y-5">
                <dl className="divide-y divide-[#0077B6]/12 border-t border-[#0077B6]/12 text-sm">
                  <div className="py-3 flex justify-between gap-4">
                    <dt className="text-[#023E5C]/65">{map.distanceLabel}</dt>
                    <dd className="font-semibold text-[#023E5C] text-right">{activeCopy.distance}</dd>
                  </div>
                  <div className="py-3 flex justify-between gap-4">
                    <dt className="text-[#023E5C]/65">{map.bestTimeLabel}</dt>
                    <dd className="font-semibold text-[#023E5C] text-right">{activeCopy.bestTime}</dd>
                  </div>
                  <div className="py-3 flex justify-between gap-4">
                    <dt className="text-[#023E5C]/65">{map.coordinatesLabel}</dt>
                    <dd className="font-semibold text-[#023E5C] tabular-nums text-right">
                      {activeCoord.lat.toFixed(4)}° N, {activeCoord.lng.toFixed(4)}° E
                    </dd>
                  </div>
                </dl>

                <a
                  href={buildGoogleMapsUrl(activeCoord.lat, activeCoord.lng, activeCopy.name)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 w-full px-6 py-3.5 rounded-full bg-[#0077B6] text-white text-sm font-semibold hover:bg-[#023E5C] transition-colors min-h-[44px]"
                >
                  <span>{map.openInMaps}</span>
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
