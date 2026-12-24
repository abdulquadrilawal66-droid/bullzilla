import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS, SOCIAL_LINKS } from '../data/bullzilla';
import { BullzillaLogoMark } from './ui/TechnicalPrimitives';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileOpen]);

  return (
    <header
      className={`sticky top-0 z-40 w-full border-b transition-colors duration-200 ${
        scrolled
          ? 'border-white/12 bg-[#060806]/95 backdrop-blur-md'
          : 'border-white/8 bg-[#060806]/85 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-8 px-4 sm:px-6 lg:px-10">
        {/* Zone 1: Brand mark & single-line wordmark */}
        <a
          href="#top"
          className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 group"
          aria-label="Bullzilla home"
        >
          <BullzillaLogoMark className="h-9 w-9 transition-transform duration-200 group-hover:scale-105 shrink-0" />
          <span className="font-display text-2xl font-bold uppercase tracking-[0.04em] text-[#76ff03] leading-none">
            BULLZILLA
          </span>
        </a>

        {/* Zone 2: 4 single-line text navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 lg:gap-9"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative font-condensed text-[15px] font-semibold uppercase tracking-[0.12em] text-[#c5ccc1] transition-colors duration-150 hover:text-[#76ff03] whitespace-nowrap shrink-0 after:absolute after:bottom-[-4px] after:left-0 after:h-[1px] after:w-full after:origin-left after:scale-x-0 after:bg-[#76ff03] after:transition-transform after:duration-200 hover:after:scale-x-100"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action + mobile trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={SOCIAL_LINKS.pancakeSwapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-sweep inline-flex items-center justify-center bg-[#76ff03] px-4 py-2 font-condensed text-sm font-bold uppercase tracking-[0.1em] text-[#050705] transition-colors duration-150 hover:bg-[#8cff26] whitespace-nowrap shrink-0"
          >
            Buy $BULLZILLA
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center border border-white/15 text-[#f2f4f0] transition-colors hover:border-[#76ff03]/60 hover:text-[#76ff03] md:hidden cursor-pointer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-white/10 bg-[#080b08] px-4 py-4 md:hidden"
        >
          <div className="flex flex-col divide-y divide-white/8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-3 font-condensed text-lg font-semibold uppercase tracking-[0.14em] text-[#e6e9e3] transition-colors hover:text-[#76ff03]"
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
