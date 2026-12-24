import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SOCIAL_LINKS } from '../data/bullzilla';
import {
  CopyAddressControl,
  CrosshairMark,
  SafeImage,
} from './ui/TechnicalPrimitives';

gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
  ready: boolean;
  onNotify: (msg: string) => void;
}

export function HeroSection({ ready, onNotify }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const mascotWrapRef = useRef<HTMLDivElement>(null);
  const bgGlowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ready) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const ctx = gsap.context(() => {
      if (prefersReduced) {
        gsap.set(
          '.hero-title-reveal, .hero-num-reveal, .hero-mascot-reveal, .hero-stagger, .hero-strip-reveal, .hero-meta-reveal',
          { opacity: 1, y: 0, scale: 1, clipPath: 'none' }
        );
        return;
      }

      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      // Technical corner crosshairs & top metadata
      tl.fromTo(
        '.hero-meta-reveal',
        { opacity: 0, y: -8 },
        { opacity: 1, y: 0, duration: 0.45, stagger: 0.08 }
      )
        // Oversized BULLZILLA headline vertical mask reveal
        .fromTo(
          '.hero-title-reveal',
          { clipPath: 'inset(100% 0% 0% 0%)', y: 26, opacity: 0 },
          { clipPath: 'inset(0% 0% 0% 0%)', y: 0, opacity: 1, duration: 0.65, ease: 'expo.out' },
          '-=0.3'
        )
        // Giant electric-green "01" fast vertical entrance
        .fromTo(
          '.hero-num-reveal',
          { yPercent: 32, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.52, ease: 'expo.out' },
          '-=0.52'
        )
        // Full-body Bullzilla artwork scale-up & opacity reveal
        .fromTo(
          '.hero-mascot-reveal',
          { scale: 0.94, opacity: 0, y: 18 },
          { scale: 1, opacity: 1, y: 0, duration: 0.72, ease: 'power3.out' },
          '-=0.5'
        )
        // Left supporting text staggered sequence
        .fromTo(
          '.hero-stagger',
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.48, stagger: 0.075 },
          '-=0.46'
        )
        // Bottom fighter info strip left-to-right reveal
        .fromTo(
          '.hero-strip-reveal',
          { clipPath: 'inset(0% 100% 0% 0%)', opacity: 0 },
          { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1, duration: 0.65, ease: 'power3.inOut' },
          '-=0.25'
        );

      // Subtle scroll parallax for depth on desktop only
      const mm = gsap.matchMedia();
      mm.add('(min-width: 1024px)', () => {
        gsap.to(mascotWrapRef.current, {
          yPercent: 7,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.6,
          },
        });
        gsap.to(bgGlowRef.current, {
          yPercent: -10,
          scale: 1.08,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.8,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [ready]);

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative w-full overflow-hidden border-b border-white/12 bg-[#060806]"
    >
      {/* Subtle tactical grid and radial emerald rim glow */}
      <div className="pointer-events-none absolute inset-0 dossier-grid opacity-35" />
      <div className="pointer-events-none absolute inset-0 scanline-subtle opacity-60" />

      <div
        ref={bgGlowRef}
        className="pointer-events-none absolute right-[2%] top-[10%] h-[420px] w-[420px] sm:h-[580px] sm:w-[580px] lg:h-[680px] lg:w-[680px] rounded-full glow-pulse"
        style={{
          background:
            'radial-gradient(circle, rgba(118,255,3,0.22) 0%, rgba(78,168,0,0.10) 38%, rgba(6,8,6,0) 72%)',
        }}
        aria-hidden="true"
      />

      {/* Inner framed container */}
      <div className="relative mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10 pt-5 sm:pt-7 pb-0">
        {/* Top corner registration marks */}
        <div className="hero-meta-reveal flex items-center justify-between border-b border-white/10 pb-3">
          <div className="flex items-center gap-2.5">
            <CrosshairMark accent className="shrink-0" />
            <span className="font-condensed text-xs sm:text-[13px] font-semibold uppercase tracking-[0.16em] text-[#c5ccc1]">
              <span className="text-[#76ff03]">BNB Chain</span>
              <span className="mx-2 text-white/30" aria-hidden="true">·</span>
              The Heavyweight Division
            </span>
          </div>
          <div className="hidden sm:flex items-center gap-2">
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#98a194]">
              Fighter Dossier
            </span>
            <CrosshairMark className="shrink-0" />
          </div>
        </div>

        {/* Main poster hero composition */}
        <div className="relative min-h-[560px] sm:min-h-[640px] lg:min-h-[700px] pt-4 sm:pt-6 pb-8 lg:pb-10 flex flex-col justify-between">
          {/* Layer 1: Oversized BULLZILLA headline + giant green 01 spanning behind character */}
          <div
            className="pointer-events-none relative z-10 flex items-start justify-between gap-2 select-none"
            aria-hidden="true"
          >
            <div className="hero-title-reveal flex-1 min-w-0 overflow-hidden">
              <div className="font-display font-bold uppercase leading-[0.84] tracking-[-0.02em] text-[#eef1eb] text-[clamp(3.5rem,14.5vw,13.2rem)] whitespace-nowrap">
                BULLZILLA
              </div>
            </div>
            <div className="hero-num-reveal shrink-0 text-right overflow-hidden pr-0.5">
              <div className="font-display font-bold uppercase leading-[0.84] tracking-[-0.03em] text-[#76ff03] text-[clamp(3.5rem,14.5vw,13.2rem)] tabular-nums whitespace-nowrap drop-shadow-[0_0_26px_rgba(118,255,3,0.28)]">
                01
              </div>
            </div>
          </div>

          {/* Semantic H1 for screen readers & SEO without duplicating visual layer */}
          <h1 className="sr-only">BULLZILLA 01 — The Heavyweight Division on BNB Chain</h1>

          {/* Layer 2: Dominant full-body Bullzilla artwork overlapping headline on right */}
          <div
            ref={mascotWrapRef}
            className="hero-mascot-reveal relative lg:absolute z-20 mx-auto -mt-10 sm:-mt-16 lg:mt-0 lg:right-[-2%] xl:right-[0%] lg:bottom-[-4px] w-[92%] max-w-[440px] sm:max-w-[500px] lg:max-w-none lg:w-[56%] xl:w-[54%] pointer-events-none"
          >
            <div className="hero-breathe relative">
              {/* Controlled emerald aura right behind shoulders/eyes */}
              <div
                className="pointer-events-none absolute left-[28%] top-[12%] h-[42%] w-[44%] rounded-full eye-pulse blur-3xl"
                style={{ background: 'rgba(118, 255, 3, 0.24)' }}
                aria-hidden="true"
              />
              <SafeImage
                src="/assets/bullzilla/bullzilla_hero.png"
                alt="Bullzilla heavyweight champion bull mascot with glowing green eyes"
                loading="eager"
                className="relative z-10 h-auto w-full object-contain drop-shadow-[0_24px_44px_rgba(0,0,0,0.85)]"
                fallbackLabel="BULLZILLA FIGHTER"
              />
              {/* Ground blend gradient so feet anchor naturally into the fighter strip */}
              <div
                className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#060806] via-[#060806]/45 to-transparent lg:h-12"
                aria-hidden="true"
              />
            </div>
          </div>

          {/* Layer 3: Left supporting headline, manifesto, CTAs & CA copy box */}
          <div className="relative z-30 mt-2 lg:mt-auto max-w-[480px] pt-2 lg:pt-12">
            <div className="hero-stagger font-condensed text-lg sm:text-xl font-bold uppercase tracking-[0.06em] leading-[1.15] text-[#f2f4f0]">
              <p>No surrender.</p>
              <p>No backing down.</p>
            </div>

            <h2 className="hero-stagger mt-3 font-display text-[clamp(2.4rem,4.6vw,3.85rem)] font-bold uppercase leading-[0.94] tracking-[0.01em] text-[#f2f4f0] text-balance">
              Bullzilla is awake.
            </h2>

            <p className="hero-stagger mt-2.5 text-[15px] sm:text-base text-[#b6bfb2] leading-relaxed">
              King of the Bulls. Built through chaos.
            </p>

            {/* Primary & secondary CTAs */}
            <div className="hero-stagger mt-6 flex flex-wrap items-center gap-3">
              <a
                href={SOCIAL_LINKS.pancakeSwapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-sweep inline-flex items-center justify-center bg-[#76ff03] px-6 py-3 font-condensed text-base font-bold uppercase tracking-[0.12em] text-[#050705] transition-colors duration-150 hover:bg-[#8cff26] whitespace-nowrap"
              >
                Buy $BULLZILLA
              </a>
              <a
                href={SOCIAL_LINKS.telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center border border-white/25 bg-[#0c0f0c]/85 px-6 py-3 font-condensed text-base font-bold uppercase tracking-[0.12em] text-[#f2f4f0] transition-all duration-150 hover:border-[#76ff03] hover:text-[#76ff03] whitespace-nowrap"
              >
                Join the Herd
              </a>
            </div>

            {/* Official Contract Address copy strip */}
            <div className="hero-stagger mt-5">
              <CopyAddressControl onCopy={onNotify} />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom full-width Fighter Information Strip */}
      <div className="hero-strip-reveal relative z-30 border-t border-white/15 bg-[#0a0d0a]">
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-white/12 px-4 sm:px-6 lg:px-10">
          <div className="flex items-center justify-between sm:justify-start gap-2.5 py-3.5 sm:pr-6 font-condensed text-sm sm:text-[15px] font-semibold uppercase tracking-[0.14em]">
            <span className="text-[#98a194]">Fighter:</span>
            <span className="text-[#76ff03]">Bullzilla</span>
          </div>
          <div className="flex items-center justify-between sm:justify-center gap-2.5 py-3.5 sm:px-6 font-condensed text-sm sm:text-[15px] font-semibold uppercase tracking-[0.14em]">
            <span className="text-[#98a194]">Division:</span>
            <span className="text-[#76ff03]">BNB Chain</span>
          </div>
          <div className="flex items-center justify-between sm:justify-end gap-2.5 py-3.5 sm:pl-6 font-condensed text-sm sm:text-[15px] font-semibold uppercase tracking-[0.14em]">
            <span className="text-[#98a194]">Status:</span>
            <span className="text-[#76ff03]">Awake</span>
          </div>
        </div>
      </div>
    </section>
  );
}
