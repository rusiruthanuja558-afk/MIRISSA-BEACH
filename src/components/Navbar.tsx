import { useEffect, useState } from 'react';
import { Globe, Menu, X } from 'lucide-react';
import type { SiteContent } from '../data/translations';
import type { Language } from '../utils/tourism';

interface NavbarProps {
  lang: Language;
  content: SiteContent['nav'];
  brandTitle: string;
  onToggleLang: () => void;
}

export function Navbar({ lang, content, brandTitle, onToggleLang }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const navLinks = [
    { href: '#about', label: content.about },
    { href: '#mirissa-beach', label: content.attractions },
    { href: '#whale-watching', label: content.marine },
    { href: '#gallery', label: content.gallery },
    { href: '#contact', label: content.contact },
  ];

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled || menuOpen ? 'glass-nav' : 'glass-nav-hero'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 md:h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Single-element Brand Wordmark */}
        <a
          href="#home"
          onClick={handleLinkClick}
          className={`font-display text-lg md:text-2xl font-semibold tracking-tight whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0077B6] rounded-sm ${
            scrolled || menuOpen ? 'text-[#023E5C]' : 'text-white drop-shadow-sm'
          }`}
        >
          {brandTitle}
        </a>

        {/* Zone 2: 5 concise single-line text nav links */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-7 text-sm font-medium"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`relative whitespace-nowrap shrink-0 py-1 transition-colors after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-0 hover:after:w-full after:transition-all after:duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0077B6] rounded-sm ${
                scrolled
                  ? 'text-[#023E5C]/85 hover:text-[#0077B6] after:bg-[#0077B6]'
                  : 'text-white/95 hover:text-white after:bg-white'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Language Switch Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleLang}
            aria-label={lang === 'en' ? 'Switch language to Sinhala' : 'Switch language to English'}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs md:text-sm font-semibold whitespace-nowrap shrink-0 min-h-[40px] cursor-pointer transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0077B6] ${
              scrolled || menuOpen
                ? 'bg-[#0077B6] text-white hover:bg-[#023E5C]'
                : 'glass-btn text-white hover:bg-white/30'
            }`}
          >
            <Globe className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{content.switchLabel}</span>
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? content.closeMenu : content.openMenu}
            className={`md:hidden inline-flex items-center justify-center w-11 h-11 rounded-full cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0077B6] ${
              scrolled || menuOpen
                ? 'text-[#023E5C] hover:bg-[#E8F7FF]'
                : 'text-white hover:bg-white/20'
            }`}
          >
            {menuOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile Glass Drawer */}
      {menuOpen && (
        <nav
          aria-label="Mobile"
          className="md:hidden border-t border-[#87CEEB]/30 bg-white/95 backdrop-blur-xl px-5 py-4 max-h-[75vh] overflow-y-auto"
        >
          <ul className="grid grid-cols-1 divide-y divide-[#0077B6]/10">
            {content.mobileLinks.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={handleLinkClick}
                  className="flex items-center justify-between min-h-[44px] py-2.5 text-[15px] font-medium text-[#023E5C] hover:text-[#0077B6] transition-colors"
                >
                  <span>{item.label}</span>
                  <span className="text-[#87CEEB]" aria-hidden="true">→</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
