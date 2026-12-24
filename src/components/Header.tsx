import { useEffect, useState } from 'react';
import { ClipboardList, Menu, MessageCircle, Phone, X } from 'lucide-react';
import { BUSINESS, buildWhatsAppUrl } from '../data/showroom';
import { useInquiry } from '../context/InquiryContext';
import { BrandMark } from './BrandMark';

const NAV_LINKS = [
  { label: 'Home', href: '#home', id: 'home' },
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Products', href: '#products', id: 'products' },
  { label: 'Bathrooms', href: '#bathrooms', id: 'bathrooms' },
  { label: 'Kitchens', href: '#kitchens', id: 'kitchens' },
  { label: 'Gallery', href: '#gallery', id: 'gallery' },
  { label: 'Contact', href: '#contact', id: 'contact' },
] as const;

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeId, setActiveId] = useState<string>('home');
  const { totalCount, setIsOpen } = useInquiry();

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 12);

      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(100, Math.max(0, (y / docHeight) * 100)) : 0);

      // Determine active section for subtle nav underline
      let current = 'home';
      for (const link of NAV_LINKS) {
        const section = document.getElementById(link.id);
        if (section && section.getBoundingClientRect().top <= 140) {
          current = link.id;
        }
      }
      setActiveId(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const generalWaUrl = buildWhatsAppUrl(
    'Hello IRFAN Sanitary, I am interested in your products. Please share product details and pricing.',
  );

  return (
    <header
      className={`sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md transition-shadow duration-200 ${
        scrolled ? 'border-b border-[#071D49]/12 shadow-sm' : 'border-b border-[#071D49]/8'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6">
        {/* Left: Brand Wordmark */}
        <a
          href="#home"
          className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D6A62E] rounded-sm whitespace-nowrap shrink-0"
          aria-label="IRFAN Sanitary Home"
        >
          <BrandMark tone="dark" />
        </a>

        {/* Center: Clean Single-Line Navigation with active section underline */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-6 text-[13px] font-medium text-[#071D49]"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-200 hover:text-[#9E7410] after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:bg-[#D6A62E] after:transition-all after:duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D6A62E] rounded-xs ${
                  isActive
                    ? 'text-[#9E7410] after:w-full'
                    : 'after:w-0 hover:after:w-full'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Right: Inquiry List Trigger, Desktop Phone & WhatsApp Action */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          <a
            href={BUSINESS.phoneHref}
            className="hidden xl:inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#071D49] hover:text-[#9E7410] transition-colors whitespace-nowrap shrink-0 tabular-nums"
          >
            <Phone className="w-3.5 h-3.5 text-[#D6A62E]" aria-hidden="true" />
            <span>{BUSINESS.phoneDisplay}</span>
          </a>

          <button
            type="button"
            onClick={() => setIsOpen(true)}
            aria-label={`Open inquiry list (${totalCount} items)`}
            className="relative inline-flex items-center justify-center gap-1.5 h-9 px-2.5 sm:px-3 text-[13px] font-semibold text-[#071D49] border border-[#071D49]/15 rounded-sm hover:border-[#D6A62E] hover:bg-[#F7F8FA] transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D6A62E]"
          >
            <ClipboardList className="w-4 h-4 text-[#D6A62E]" aria-hidden="true" />
            <span className="hidden sm:inline">List</span>
            {totalCount > 0 && (
              <span className="min-w-[18px] h-[18px] px-1 inline-flex items-center justify-center bg-[#071D49] text-white text-[10px] font-bold rounded-xs tabular-nums">
                {totalCount}
              </span>
            )}
          </button>

          <a
            href={generalWaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 text-[13px] font-semibold bg-[#071D49] text-white rounded-sm hover:bg-[#D6A62E] hover:text-[#071D49] transition-colors duration-200 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D6A62E] focus-visible:ring-offset-2"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            <span>Chat With Us</span>
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-sm text-[#071D49] hover:bg-[#F7F8FA] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D6A62E]"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Subtle gold reading progress hairline */}
      <div className="w-full h-[2px] bg-transparent overflow-hidden" aria-hidden="true">
        <div
          className="h-full bg-[#D6A62E] transition-[width] duration-150 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Mobile Navigation Drawer */}
      {menuOpen && (
        <div className="lg:hidden bg-white border-t border-[#071D49]/10 shadow-lg">
          <nav
            aria-label="Mobile navigation"
            className="mx-auto max-w-7xl px-4 sm:px-6 py-4 flex flex-col gap-1"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className={`py-3 px-2 text-sm font-medium border-b border-[#071D49]/6 last:border-b-0 transition-colors ${
                  activeId === link.id ? 'text-[#9E7410]' : 'text-[#071D49] hover:text-[#9E7410]'
                }`}
              >
                {link.label}
              </a>
            ))}
            <div className="pt-4 mt-2 flex flex-col sm:flex-row gap-3">
              <a
                href={generalWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuOpen(false)}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold bg-[#D6A62E] text-[#071D49] rounded-sm hover:bg-[#E6C15A] transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Chat With Us on WhatsApp</span>
              </a>
              <a
                href={BUSINESS.phoneHref}
                onClick={() => setMenuOpen(false)}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold border border-[#071D49]/20 text-[#071D49] rounded-sm hover:border-[#D6A62E] transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#D6A62E]" aria-hidden="true" />
                <span>Call {BUSINESS.phoneDisplay}</span>
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
