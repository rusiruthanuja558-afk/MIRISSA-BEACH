import { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from 'lucide-react';
import { MIRISSA_IMAGES } from '../data/assets';
import type { SiteContent } from '../data/translations';
import {
  filterGalleryItems,
  stepLightboxIndex,
  type GalleryCategory,
} from '../utils/tourism';
import { SafeImage } from './SafeImage';

interface GallerySectionProps {
  content: SiteContent['gallery'];
}

const GALLERY_IMAGE_MAP: Record<string, string> = {
  'g-aerial': MIRISSA_IMAGES.heroAerial,
  'g-hill': MIRISSA_IMAGES.coconutTreeHill,
  'g-parrot': MIRISSA_IMAGES.parrotRockSunrise,
  'g-whale': MIRISSA_IMAGES.whaleWatchingOcean,
  'g-secret': MIRISSA_IMAGES.secretBeachCove,
  'g-harbour': MIRISSA_IMAGES.mirissaHarbourSunset,
};

export function GallerySection({ content }: GallerySectionProps) {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [zoomed, setZoomed] = useState(false);

  const visibleItems = useMemo(
    () => filterGalleryItems(content.items, activeCategory),
    [content.items, activeCategory]
  );

  // Close or navigate lightbox via keyboard
  useEffect(() => {
    if (lightboxIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLightboxIndex(null);
        setZoomed(false);
      } else if (event.key === 'ArrowRight') {
        setZoomed(false);
        setLightboxIndex((curr) =>
          curr === null ? null : stepLightboxIndex(curr, 1, visibleItems.length)
        );
      } else if (event.key === 'ArrowLeft') {
        setZoomed(false);
        setLightboxIndex((curr) =>
          curr === null ? null : stepLightboxIndex(curr, -1, visibleItems.length)
        );
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxIndex, visibleItems.length]);

  const activePhoto =
    lightboxIndex !== null ? visibleItems[lightboxIndex] ?? null : null;

  const handleSelectCategory = (category: GalleryCategory) => {
    setActiveCategory(category);
    setLightboxIndex(null);
    setZoomed(false);
  };

  const handleStep = (delta: number) => {
    setZoomed(false);
    setLightboxIndex((curr) =>
      curr === null ? null : stepLightboxIndex(curr, delta, visibleItems.length)
    );
  };

  return (
    <section id="gallery" className="relative py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="reveal-section flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#0077B6] mb-3">
              {content.kicker}
            </p>
            <h2 className="font-display ocean-gradient-text text-4xl sm:text-5xl font-semibold tracking-tight mb-3">
              {content.title}
            </h2>
            <p className="text-[15px] sm:text-base text-[#023E5C]/80 leading-[1.72]">
              {content.description}
            </p>
          </div>

          {/* Interactive Filter Tabs */}
          <div
            role="tablist"
            aria-label="Gallery categories"
            className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-2xl bg-[#E8F7FF] border border-[#87CEEB]/35 w-fit"
          >
            {content.categories.map((cat) => {
              const selected = activeCategory === cat.key;
              return (
                <button
                  key={cat.key}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => handleSelectCategory(cat.key)}
                  className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-all min-h-[38px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0077B6] ${
                    selected
                      ? 'bg-[#0077B6] text-white shadow-sm'
                      : 'text-[#023E5C]/80 hover:text-[#0077B6] hover:bg-white/60'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Media-First Responsive Gallery Grid */}
        <div
          data-testid="gallery-grid"
          className="reveal-section grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {visibleItems.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setZoomed(false);
                setLightboxIndex(idx);
              }}
              aria-label={`${content.openPhoto} ${item.title}`}
              className={`group relative overflow-hidden rounded-3xl text-left bg-[#E8F7FF] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0077B6] shadow-[0_14px_34px_-16px_rgba(0,119,182,0.22)] ${
                idx === 0 && activeCategory === 'all' ? 'sm:col-span-2 lg:col-span-2 aspect-[16/10]' : 'aspect-[4/3]'
              }`}
            >
              <SafeImage
                src={GALLERY_IMAGE_MAP[item.id] ?? MIRISSA_IMAGES.heroAerial}
                alt={item.alt}
                fallbackTitle={item.title}
                className={`w-full h-full object-cover ${item.focalClass} group-hover:scale-105 transition-transform duration-700`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#023E5C]/78 via-[#023E5C]/15 to-transparent opacity-90 group-hover:opacity-100 transition-opacity" />
              <div className="absolute bottom-0 inset-x-0 p-5 sm:p-6 flex items-end justify-between gap-4">
                <div>
                  <p className="text-xs text-[#BDE9FF] mb-1">{item.location}</p>
                  <h3 className="font-display text-xl sm:text-2xl font-semibold text-white">
                    {item.title}
                  </h3>
                </div>
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/22 backdrop-blur-md text-white group-hover:bg-white group-hover:text-[#0077B6] transition-colors shrink-0">
                  <ZoomIn className="w-4 h-4" aria-hidden="true" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Full-Screen Lightbox Viewer */}
      {activePhoto && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          className="fixed inset-0 z-50 bg-[#023E5C]/92 backdrop-blur-xl flex flex-col justify-between p-4 sm:p-6"
          onClick={() => {
            setLightboxIndex(null);
            setZoomed(false);
          }}
        >
          {/* Top Bar */}
          <div
            className="flex items-center justify-between gap-4 text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="text-sm tabular-nums text-[#E8F7FF]">
              <span>{lightboxIndex + 1} / {visibleItems.length}</span>
              <span className="mx-2 opacity-40" aria-hidden="true">·</span>
              <span>{activePhoto.location}</span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setZoomed((prev) => !prev)}
                aria-label={zoomed ? content.zoomOut : content.zoomIn}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/15 hover:bg-white/25 text-white text-xs sm:text-sm font-medium cursor-pointer transition-colors min-h-[40px]"
              >
                {zoomed ? (
                  <ZoomOut className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <ZoomIn className="w-4 h-4" aria-hidden="true" />
                )}
                <span className="hidden sm:inline">
                  {zoomed ? content.zoomOut : content.zoomIn}
                </span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setLightboxIndex(null);
                  setZoomed(false);
                }}
                aria-label={content.close}
                className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 text-white cursor-pointer transition-colors"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Center Image Stage */}
          <div
            className="relative flex-1 flex items-center justify-center my-4 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {visibleItems.length > 1 && (
              <button
                type="button"
                onClick={() => handleStep(-1)}
                aria-label={content.prev}
                className="absolute left-1 sm:left-4 z-10 inline-flex items-center justify-center w-11 h-11 rounded-full bg-white/18 hover:bg-white/32 backdrop-blur-md text-white cursor-pointer transition-colors"
              >
                <ChevronLeft className="w-6 h-6" aria-hidden="true" />
              </button>
            )}

            <div className="max-w-5xl max-h-[72vh] w-full flex items-center justify-center overflow-auto rounded-2xl">
              <SafeImage
                src={GALLERY_IMAGE_MAP[activePhoto.id] ?? MIRISSA_IMAGES.heroAerial}
                alt={activePhoto.alt}
                loading="eager"
                className={`max-h-[72vh] w-auto object-contain rounded-2xl transition-transform duration-300 ${
                  zoomed ? 'scale-150 cursor-zoom-out' : 'scale-100 cursor-zoom-in'
                }`}
              />
            </div>

            {visibleItems.length > 1 && (
              <button
                type="button"
                onClick={() => handleStep(1)}
                aria-label={content.next}
                className="absolute right-1 sm:right-4 z-10 inline-flex items-center justify-center w-11 h-11 rounded-full bg-white/18 hover:bg-white/32 backdrop-blur-md text-white cursor-pointer transition-colors"
              >
                <ChevronRight className="w-6 h-6" aria-hidden="true" />
              </button>
            )}
          </div>

          {/* Bottom Caption */}
          <div
            className="max-w-2xl mx-auto text-center text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="font-display text-2xl font-semibold mb-1">{activePhoto.title}</h3>
            <p className="text-sm text-[#E8F7FF]/85">{activePhoto.caption}</p>
          </div>
        </div>
      )}
    </section>
  );
}
