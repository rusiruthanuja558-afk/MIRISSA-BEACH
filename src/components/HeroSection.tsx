import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowDown, Compass, Images, Pause, Play } from 'lucide-react';
import { MIRISSA_IMAGES } from '../data/assets';
import type { SiteContent } from '../data/translations';
import type { Language } from '../utils/tourism';
import { SafeImage } from './SafeImage';

interface HeroSectionProps {
  lang: Language;
  content: SiteContent['hero'];
}

const SLIDE_IMAGES = [
  MIRISSA_IMAGES.heroAerial,
  MIRISSA_IMAGES.coconutTreeHill,
  MIRISSA_IMAGES.parrotRockSunrise,
  MIRISSA_IMAGES.whaleWatchingOcean,
];

export function HeroSection({ lang, content }: HeroSectionProps) {
  const heroRef = useRef<HTMLElement>(null);
  const bgParallaxRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [typedText, setTypedText] = useState(content.typewriterPhrases[0] ?? '');
  const [phraseIdx, setPhraseIdx] = useState(0);

  // Split subtitle into words for clean word-by-word reveal
  const subtitleWords = useMemo(() => content.subtitle.split(' '), [content.subtitle]);

  // Split title cleanly: letter-by-letter in English, whole words in Sinhala to preserve ligatures
  const titleTokens = useMemo(() => {
    if (lang === 'si') {
      return content.title.split(' ').map((word) => ({ type: 'word' as const, text: word }));
    }
    return content.title.split(' ').map((word) => ({
      type: 'chars' as const,
      text: word,
      chars: Array.from(word),
    }));
  }, [content.title, lang]);

  // Automatic photo slideshow rotation
  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % content.slides.length);
    }, 6800);
    return () => window.clearInterval(timer);
  }, [playing, content.slides.length]);

  // Typewriter cycling tagline
  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const phrases = content.typewriterPhrases;
    const currentPhrase = phrases[phraseIdx % phrases.length] ?? '';

    if (prefersReduced) {
      setTypedText(currentPhrase);
      return;
    }

    let charCount = 0;
    let deleting = false;
    let timeoutId: number;

    const tick = () => {
      if (!deleting) {
        charCount += 1;
        setTypedText(currentPhrase.slice(0, charCount));
        if (charCount >= currentPhrase.length) {
          deleting = true;
          timeoutId = window.setTimeout(tick, 2400);
          return;
        }
        timeoutId = window.setTimeout(tick, 38);
      } else {
        charCount -= 1;
        setTypedText(currentPhrase.slice(0, charCount));
        if (charCount <= 0) {
          setPhraseIdx((prev) => (prev + 1) % phrases.length);
          return;
        }
        timeoutId = window.setTimeout(tick, 20);
      }
    };

    timeoutId = window.setTimeout(tick, 260);
    return () => window.clearTimeout(timeoutId);
  }, [phraseIdx, content.typewriterPhrases]);

  // Reset phrase index cleanly on language switch
  useEffect(() => {
    setPhraseIdx(0);
    setTypedText(content.typewriterPhrases[0] ?? '');
  }, [lang, content.typewriterPhrases]);

  // GSAP letter-by-letter title & word-by-word subtitle choreography
  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.hero-kicker',
        { y: 18, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out' }
      );
      gsap.fromTo(
        '.hero-title-unit',
        { y: 42, opacity: 0, rotateX: -35 },
        {
          y: 0,
          opacity: 1,
          rotateX: 0,
          duration: 0.75,
          stagger: lang === 'en' ? 0.035 : 0.1,
          ease: 'power3.out',
          delay: 0.08,
        }
      );
      gsap.fromTo(
        '.hero-sub-word',
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.055,
          ease: 'power2.out',
          delay: 0.45,
        }
      );
      gsap.fromTo(
        '.hero-cta-group',
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, ease: 'power2.out', delay: 0.72 }
      );
    }, el);

    return () => ctx.revert();
  }, [lang]);

  // Subtle parallax scroll effect on hero background
  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let rafId = 0;
    const handleScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        if (!bgParallaxRef.current) return;
        const y = Math.min(window.scrollY, 900);
        bgParallaxRef.current.style.transform = `translate3d(0, ${y * 0.22}px, 0)`;
      });
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const currentSlide = content.slides[activeIndex] ?? content.slides[0];

  return (
    <section
      id="home"
      ref={heroRef}
      aria-label="Hero showcase"
      className="relative min-h-screen w-full flex flex-col justify-center overflow-hidden bg-[#023E5C]"
    >
      {/* Parallax Background Slideshow */}
      <div
        ref={bgParallaxRef}
        className="absolute inset-0 will-change-transform"
        aria-hidden="true"
      >
        {content.slides.map((slide, idx) => {
          const isActive = idx === activeIndex;
          return (
            <div
              key={slide.id}
              className={`absolute inset-0 transition-opacity duration-[1600ms] ease-out ${
                isActive ? 'opacity-100 z-[1]' : 'opacity-0 z-0'
              }`}
            >
              <SafeImage
                src={SLIDE_IMAGES[idx] ?? MIRISSA_IMAGES.heroAerial}
                alt={slide.alt}
                loading={idx === 0 ? 'eager' : 'lazy'}
                className={`w-full h-full object-cover object-center ${
                  isActive ? 'ken-burns-active' : 'scale-100'
                }`}
              />
            </div>
          );
        })}

        {/* Measured Contrast Scrim keeping bright sky-blue coastal warmth + crisp WCAG text */}
        <div className="absolute inset-0 z-[2] bg-gradient-to-b from-[#023E5C]/44 via-[#023E5C]/20 to-[#023E5C]/58" />
        <div className="absolute inset-0 z-[2] bg-gradient-to-r from-[#023E5C]/34 via-transparent to-[#0077B6]/16" />
      </div>

      {/* Soft Sunlight Radial Shimmer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[820px] h-[440px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.44)_0%,rgba(189,233,255,0.18)_44%,transparent_72%)] animate-sun-glow z-[3]"
      />

      {/* Soft Luminous Drifting Cloud Wisps (No hard vector edges) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-10 z-[3] overflow-hidden">
        <div className="animate-cloud-a flex justify-around items-center">
          <div className="w-[340px] h-24 rounded-full bg-white/18 blur-3xl -ml-16" />
          <div className="w-[420px] h-28 rounded-full bg-[#E8F7FF]/20 blur-3xl mt-6" />
        </div>
      </div>
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-28 z-[3] overflow-hidden">
        <div className="animate-cloud-b flex justify-center">
          <div className="w-[520px] h-24 rounded-full bg-[#BDE9FF]/16 blur-3xl" />
        </div>
      </div>

      {/* Foreground Cinematic Editorial Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 pt-28 pb-36 md:pb-40 text-center">
        <p className="hero-kicker animate-gentle-float text-xs md:text-sm font-medium tracking-[0.18em] text-[#E8F7FF] drop-shadow-sm mb-5">
          {content.kicker}
        </p>

        {/* Letter-by-letter (EN) / Word-by-word (SI) Hero Headline */}
        <h1
          className={`font-display font-semibold text-white drop-shadow-[0_6px_28px_rgba(2,62,92,0.45)] leading-[1.05] tracking-tight mb-5 ${
            lang === 'si'
              ? 'text-4xl sm:text-5xl md:text-6xl lg:text-7xl'
              : 'text-[2.45rem] sm:text-6xl md:text-7xl lg:text-[5.5rem]'
          }`}
          style={{ perspective: '800px' }}
        >
          {titleTokens.map((token, tIdx) => (
            <span key={`${lang}-${tIdx}`} className="inline-block whitespace-nowrap mr-[0.26em] last:mr-0">
              {token.type === 'chars' ? (
                token.chars.map((char, cIdx) => (
                  <span key={`${tIdx}-${cIdx}`} className="hero-title-unit inline-block will-change-transform">
                    {char}
                  </span>
                ))
              ) : (
                <span className="hero-title-unit inline-block will-change-transform">{token.text}</span>
              )}
            </span>
          ))}
        </h1>

        {/* Word-by-word Subtitle Reveal */}
        <p className="text-lg sm:text-xl md:text-2xl font-medium text-[#E8F7FF] drop-shadow-sm max-w-3xl mx-auto mb-3">
          {subtitleWords.map((word, wIdx) => (
            <span key={`${lang}-sub-${wIdx}`} className="hero-sub-word inline-block mr-[0.28em] last:mr-0">
              {word}
            </span>
          ))}
        </p>

        {/* Subtle Typewriter Phrase */}
        <p
          aria-live="polite"
          className="min-h-[1.75rem] text-sm sm:text-base text-white/90 font-normal max-w-2xl mx-auto mb-8"
        >
          <span>{typedText}</span>
          <span className="type-cursor" aria-hidden="true" />
        </p>

        {/* Primary Action Trio */}
        <div className="hero-cta-group flex flex-wrap items-center justify-center gap-3 sm:gap-4 mb-10">
          <a
            href="#about"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#0077B6] text-white text-sm font-semibold shadow-[0_14px_34px_-10px_rgba(0,119,182,0.65)] hover:bg-[#023E5C] transition-all whitespace-nowrap shrink-0 min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <Compass className="w-4 h-4" aria-hidden="true" />
            <span>{content.primaryCta}</span>
          </a>
          <a
            href="#mirissa-beach"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full glass-btn text-white text-sm font-semibold transition-all whitespace-nowrap shrink-0 min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <span>{content.secondaryCta}</span>
          </a>
          <a
            href="#gallery"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full glass-btn-light text-[#023E5C] text-sm font-semibold hover:bg-white transition-all whitespace-nowrap shrink-0 min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0077B6]"
          >
            <Images className="w-4 h-4 text-[#0077B6]" aria-hidden="true" />
            <span>{content.tertiaryCta}</span>
          </a>
        </div>

        {/* Frosted Glass Slideshow Control Panel */}
        <div className="inline-flex flex-wrap items-center justify-center gap-3 sm:gap-4 px-4 py-2.5 rounded-full glass-btn text-white text-xs sm:text-sm">
          <button
            type="button"
            onClick={() => setPlaying((prev) => !prev)}
            aria-label={playing ? content.pauseLabel : content.playLabel}
            className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-white/20 hover:bg-white/35 transition-colors cursor-pointer"
          >
            {playing ? <Pause className="w-3.5 h-3.5" aria-hidden="true" /> : <Play className="w-3.5 h-3.5 ml-0.5" aria-hidden="true" />}
          </button>

          <div className="flex items-center gap-2" role="tablist" aria-label="Hero slides">
            {content.slides.map((slide, idx) => (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={idx === activeIndex}
                aria-label={`${content.slideLabel} ${idx + 1}: ${slide.caption}`}
                onClick={() => setActiveIndex(idx)}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  idx === activeIndex ? 'w-7 bg-white' : 'w-2 bg-white/45 hover:bg-white/75'
                }`}
              />
            ))}
          </div>

          <span className="hidden sm:inline text-white/40" aria-hidden="true">·</span>
          <span className="text-xs sm:text-sm font-medium text-white/95 whitespace-nowrap">
            {currentSlide.caption}
          </span>
        </div>
      </div>

      {/* Subtle Scroll Cue */}
      <a
        href="#about"
        aria-label={content.primaryCta}
        className="absolute bottom-20 md:bottom-24 left-1/2 -translate-x-1/2 z-10 inline-flex items-center justify-center w-10 h-10 rounded-full glass-btn text-white hover:bg-white/30 transition-colors animate-gentle-float"
      >
        <ArrowDown className="w-4 h-4" aria-hidden="true" />
      </a>

      {/* Animated Layered Ocean Waves Transition */}
      <div aria-hidden="true" className="pointer-events-none absolute bottom-0 inset-x-0 z-10 leading-none overflow-hidden">
        <svg
          viewBox="0 0 1440 130"
          preserveAspectRatio="none"
          className="w-[108%] -ml-[4%] h-16 sm:h-24 md:h-28 block"
        >
          <path
            className="animate-wave-slow"
            fill="rgba(189, 233, 255, 0.45)"
            d="M0,58 C180,98 340,18 540,56 C760,98 960,26 1180,62 C1310,84 1390,52 1440,42 L1440,130 L0,130 Z"
          />
          <path
            className="animate-wave-fast"
            fill="rgba(232, 247, 255, 0.72)"
            d="M0,76 C220,38 420,112 680,74 C920,38 1140,104 1440,68 L1440,130 L0,130 Z"
          />
          <path
            fill="#FFFFFF"
            d="M0,98 C260,72 520,124 780,92 C1040,62 1260,112 1440,88 L1440,130 L0,130 Z"
          />
        </svg>
      </div>
    </section>
  );
}
