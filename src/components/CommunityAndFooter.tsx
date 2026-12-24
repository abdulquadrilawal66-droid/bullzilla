import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CONTRACT_ADDRESS, SOCIAL_LINKS } from '../data/bullzilla';
import {
  BullzillaLogoMark,
  CopyAddressControl,
  SafeImage,
  SectionKicker,
} from './ui/TechnicalPrimitives';

gsap.registerPlugin(ScrollTrigger);

interface CommunityAndFooterProps {
  onNotify: (msg: string) => void;
}

/** Minimal geometric X social icon matching the clean brand aesthetic */
function XIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

export function CommunityAndFooter({ onNotify }: CommunityAndFooterProps) {
  const communityRef = useRef<HTMLElement>(null);
  const silhouetteRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const ctx = gsap.context(() => {
      if (prefersReduced) {
        gsap.set('.comm-reveal, .comm-silhouette', {
          opacity: 1,
          y: 0,
          scale: 1,
          clipPath: 'none',
        });
        return;
      }

      gsap.fromTo(
        '.comm-reveal',
        { opacity: 0, y: 22 },
        {
          opacity: 1,
          y: 0,
          duration: 0.58,
          stagger: 0.09,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: communityRef.current,
            start: 'top 80%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '.comm-silhouette',
        { opacity: 0, scale: 0.96, y: 24 },
        {
          opacity: 0.42,
          scale: 1,
          y: 0,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: communityRef.current,
            start: 'top 82%',
            once: true,
          },
        }
      );

      // Gentle vertical parallax on desktop
      const mm = gsap.matchMedia();
      mm.add('(min-width: 1024px)', () => {
        gsap.to(silhouetteRef.current, {
          yPercent: -8,
          ease: 'none',
          scrollTrigger: {
            trigger: communityRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.7,
          },
        });
      });
    }, communityRef);

    return () => ctx.revert();
  }, []);

  return (
    <>
      {/* SECTION 07 — COMMUNITY: THE HERD */}
      <section
        id="community"
        ref={communityRef}
        className="relative w-full overflow-hidden border-b border-white/12 bg-[#070a07] scroll-mt-16"
      >
        {/* Subtle atmospheric arena glow */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 60% 75% at 72% 65%, rgba(118,255,3,0.12) 0%, rgba(10,16,10,0.4) 45%, rgba(6,8,6,0.95) 85%)',
          }}
          aria-hidden="true"
        />
        <div className="pointer-events-none absolute inset-0 dossier-grid opacity-25" />

        {/* Bullzilla silhouette rising on the right */}
        <div
          ref={silhouetteRef}
          className="comm-silhouette pointer-events-none absolute right-[-12%] sm:right-[-4%] lg:right-[2%] bottom-[-14%] sm:bottom-[-18%] w-[340px] sm:w-[460px] lg:w-[540px] select-none"
          aria-hidden="true"
        >
          <SafeImage
            src="/assets/bullzilla/bullzilla_hero.png"
            alt=""
            loading="lazy"
            className="h-auto w-full object-contain brightness-[0.38] contrast-[1.25] grayscale-[0.55] drop-shadow-[0_0_28px_rgba(118,255,3,0.22)]"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060806] via-transparent to-transparent" />
        </div>

        <div className="relative z-10 mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10 py-20 sm:py-26 lg:py-32 text-center">
          <div className="comm-reveal flex justify-center">
            <SectionKicker primary="Community" secondary="The Herd" />
          </div>

          <h2 className="comm-reveal mx-auto mt-4 max-w-[820px] font-display text-[clamp(2.5rem,6vw,5rem)] font-bold uppercase leading-[0.94] tracking-[0.01em] text-[#f2f4f0] text-balance">
            Champions aren&apos;t built alone.
          </h2>

          <p className="comm-reveal mx-auto mt-4 max-w-[460px] text-base sm:text-lg text-[#c5ccc1]">
            One herd. One mission. We charge together.
          </p>

          <div className="comm-reveal mt-6 flex flex-col items-center justify-center gap-5">
            <a
              href={SOCIAL_LINKS.xUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-mono text-sm text-[#c5ccc1] transition-colors hover:text-[#76ff03]"
            >
              <XIcon className="h-4 w-4 text-[#76ff03]" />
              <span>{SOCIAL_LINKS.xHandle}</span>
            </a>

            <a
              href={SOCIAL_LINKS.telegramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-sweep inline-flex items-center justify-center bg-[#76ff03] px-9 py-3.5 font-condensed text-base sm:text-lg font-bold uppercase tracking-[0.14em] text-[#050705] shadow-[0_0_24px_rgba(118,255,3,0.22)] transition-all duration-150 hover:bg-[#8cff26] hover:shadow-[0_0_32px_rgba(118,255,3,0.36)]"
            >
              Join the Herd
            </a>
          </div>
        </div>
      </section>

      {/* SECTION 08 — FOOTER */}
      <footer className="relative w-full bg-[#050705] px-4 sm:px-6 lg:px-10 py-14 sm:py-16">
        <div className="mx-auto flex max-w-[960px] flex-col items-center text-center">
          <a
            href="#top"
            className="inline-flex items-center gap-2.5 group"
            aria-label="Back to top"
          >
            <BullzillaLogoMark className="h-10 w-10 opacity-95 transition-opacity group-hover:opacity-100 shrink-0" />
            <span className="font-display text-3xl sm:text-4xl font-bold uppercase tracking-[0.06em] text-[#f2f4f0] leading-none">
              BULLZILLA
            </span>
          </a>

          <p className="mt-4 font-condensed text-xs sm:text-sm font-semibold uppercase tracking-[0.16em] text-[#c5ccc1]">
            No surrender. No backing down.
            <span className="mx-2 text-white/30" aria-hidden="true">
              |
            </span>
            $BULLZILLA · BNB Chain
          </p>

          <div className="mt-2.5">
            <CopyAddressControl variant="inline" onCopy={onNotify} />
          </div>

          {/* Navigation & Official Links */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 font-condensed text-sm font-semibold uppercase tracking-[0.14em]">
            <a
              href={SOCIAL_LINKS.xUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#76ff03] transition-colors hover:text-[#a2ff52]"
            >
              X
            </a>
            <span className="text-white/25" aria-hidden="true">
              ·
            </span>
            <a
              href={SOCIAL_LINKS.telegramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#76ff03] transition-colors hover:text-[#a2ff52]"
            >
              Telegram
            </a>
            <span className="text-white/25" aria-hidden="true">
              ·
            </span>
            <a
              href={SOCIAL_LINKS.dexScreenerUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#76ff03] transition-colors hover:text-[#a2ff52]"
            >
              Chart
            </a>
            <span className="text-white/25" aria-hidden="true">
              ·
            </span>
            <a
              href={SOCIAL_LINKS.pancakeSwapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#76ff03] transition-colors hover:text-[#a2ff52]"
            >
              Buy
            </a>
            <span className="text-white/25" aria-hidden="true">
              ·
            </span>
            <a
              href={SOCIAL_LINKS.bscScanUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#c5ccc1] transition-colors hover:text-[#76ff03]"
            >
              BscScan
            </a>
          </div>

          {/* Technical hairline divider */}
          <div className="mt-8 w-full max-w-[680px] border-t border-white/10 pt-6 space-y-1.5 text-xs text-[#8f988b]">
            <p>
              $BULLZILLA is a community-driven meme coin. Not financial advice. DYOR.
              Crypto can go to zero.
            </p>
            <p className="font-mono text-[11px] tracking-wider text-[#7e877a]">
              © 2026 BullZilla · Contract: {CONTRACT_ADDRESS.slice(0, 6)}...
              {CONTRACT_ADDRESS.slice(-4)}
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
