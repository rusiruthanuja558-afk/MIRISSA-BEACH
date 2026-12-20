import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SITE_CONTENT } from './data/translations';
import type { Language } from './utils/tourism';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AttractionsSections } from './components/AttractionsSections';
import { MarineAndActivities } from './components/MarineAndActivities';
import { StaysAndDining } from './components/StaysAndDining';
import { GallerySection } from './components/GallerySection';
import { TravelGuideAndMap } from './components/TravelGuideAndMap';
import { ContactAndFooter } from './components/ContactAndFooter';
import { BackToTop } from './components/BackToTop';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [lang, setLang] = useState<Language>('en');
  const rootRef = useRef<HTMLDivElement>(null);

  const content = SITE_CONTENT[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title =
      lang === 'en'
        ? "MIRISSA BEACH – The Pearl of Sri Lanka's South Coast"
        : 'මිරිස්ස වෙරළ තීරය – ශ්‍රී ලංකාවේ දකුණු වෙරළේ මුතු ඇටය';
  }, [lang]);

  // Smooth GSAP scroll-triggered fade-up reveals
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const blocks = gsap.utils.toArray<HTMLElement>('.reveal-section');
      blocks.forEach((block) => {
        gsap.fromTo(
          block,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: block,
              start: 'top 86%',
              once: true,
            },
          }
        );
      });
    }, root);

    return () => ctx.revert();
  }, [lang]);

  const toggleLang = () => {
    setLang((prev) => (prev === 'en' ? 'si' : 'en'));
  };

  return (
    <div ref={rootRef} className="min-h-screen w-full bg-white text-[#023E5C]">
      <Navbar
        lang={lang}
        content={content.nav}
        brandTitle={content.meta.siteName}
        onToggleLang={toggleLang}
      />

      <main>
        <HeroSection lang={lang} content={content.hero} />
        <AttractionsSections about={content.about} attractions={content.attractions} />
        <MarineAndActivities
          whaleWatching={content.whaleWatching}
          marineLife={content.marineLife}
          activities={content.activities}
        />
        <StaysAndDining hotels={content.hotels} dining={content.dining} />
        <GallerySection content={content.gallery} />
        <TravelGuideAndMap guide={content.travelGuide} map={content.map} />
        <ContactAndFooter
          contact={content.contact}
          footer={content.footer}
          months={content.travelGuide.months}
          brandName={content.meta.siteName}
          sinhalaName={content.meta.sinhalaName}
          navLinks={content.nav.mobileLinks.slice(0, 8)}
        />
      </main>

      <BackToTop label={content.footer.backToTop} />
    </div>
  );
}
