import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { BullzillaLogoMark } from './ui/TechnicalPrimitives';

interface IntroSequenceProps {
  onComplete: () => void;
}

export function IntroSequence({ onComplete }: IntroSequenceProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const completedRef = useRef(false);

  const finish = () => {
    if (completedRef.current) return;
    completedRef.current = true;
    onComplete();
  };

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      finish();
      return;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: finish,
      });

      // 1. Thin electric-green horizontal scan line
      tl.fromTo(
        '.intro-scanline',
        { scaleX: 0, opacity: 1 },
        { scaleX: 1, duration: 0.34, ease: 'power3.out', transformOrigin: 'left center' }
      )
        // 2. Bullzilla insignia sharp masked reveal
        .fromTo(
          '.intro-insignia',
          { clipPath: 'inset(100% 0% 0% 0%)', opacity: 0, y: 12 },
          { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1, y: 0, duration: 0.28, ease: 'power3.out' },
          '-=0.06'
        )
        // 3. Text "BULLZILLA — HEAVYWEIGHT DIVISION"
        .fromTo(
          '.intro-wordmark',
          { clipPath: 'inset(0% 100% 0% 0%)', opacity: 0 },
          { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1, duration: 0.32, ease: 'power2.out' },
          '-=0.14'
        )
        // 4. Giant "01" quick vertical reveal
        .fromTo(
          '.intro-number',
          { yPercent: 60, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.24, ease: 'expo.out' },
          '-=0.12'
        )
        // Brief hold so viewer registers the identity
        .to('.intro-content', { opacity: 0, y: -16, duration: 0.18, ease: 'power2.in' }, '+=0.14')
        // 5. Smooth diagonal mask wipe uncovering hero
        .to(
          overlayRef.current,
          {
            clipPath: 'polygon(0% 0%, 0% 0%, 0% 100%, 0% 100%)',
            duration: 0.42,
            ease: 'power4.inOut',
          },
          '-=0.06'
        );
    }, overlayRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={overlayRef}
      onClick={finish}
      onKeyDown={(e) => {
        if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') finish();
      }}
      role="dialog"
      aria-label="Bullzilla broadcast intro"
      tabIndex={0}
      style={{ clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)' }}
      className="fixed inset-0 z-50 flex cursor-pointer items-center justify-center bg-[#050705] overflow-hidden select-none"
    >
      {/* Subtle tactical scan grid */}
      <div className="pointer-events-none absolute inset-0 dossier-grid opacity-45" />

      {/* Center scanning green laser line */}
      <div
        className="intro-scanline pointer-events-none absolute left-0 right-0 top-1/2 h-px -translate-y-1/2 bg-[#76ff03]"
        style={{ boxShadow: '0 0 18px rgba(118,255,3,0.75)' }}
      />

      {/* Centered broadcast graphic */}
      <div className="intro-content relative z-10 flex flex-col items-center justify-center gap-4 px-6 text-center">
        <div className="intro-insignia opacity-0">
          <BullzillaLogoMark className="h-24 w-24 sm:h-28 sm:w-28" />
        </div>

        <div className="intro-wordmark flex flex-col items-center gap-1 opacity-0">
          <span className="font-display text-3xl sm:text-5xl font-bold uppercase tracking-[0.06em] text-[#f2f4f0] leading-none">
            BULLZILLA
          </span>
          <span className="font-condensed text-xs sm:text-sm font-semibold uppercase tracking-[0.32em] text-[#76ff03]">
            Heavyweight Division
          </span>
        </div>

        <div className="overflow-hidden mt-1">
          <span className="intro-number block font-display text-6xl sm:text-7xl font-bold leading-none text-[#76ff03] tabular-nums opacity-0">
            01
          </span>
        </div>
      </div>

      {/* Subtle corner skip hint */}
      <span className="pointer-events-none absolute bottom-6 right-6 font-mono text-[10px] uppercase tracking-[0.2em] text-[#98a194]/70">
        Skip intro
      </span>
    </div>
  );
}
