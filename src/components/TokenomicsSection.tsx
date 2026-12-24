import { useEffect, useRef, useState, type MouseEvent } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { TOKEN_RECORD_ROWS } from '../data/bullzilla';
import {
  CopyAddressControl,
  SafeImage,
  SectionKicker,
} from './ui/TechnicalPrimitives';

gsap.registerPlugin(ScrollTrigger);

interface TokenomicsSectionProps {
  onNotify: (msg: string) => void;
}

export function TokenomicsSection({ onNotify }: TokenomicsSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const ctx = gsap.context(() => {
      if (prefersReduced) {
        gsap.set('.tok-title, .tok-row, .tok-divider, .tok-belt', {
          opacity: 1,
          y: 0,
          scaleX: 1,
          scale: 1,
          clipPath: 'none',
        });
        return;
      }

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 76%',
          once: true,
        },
        defaults: { ease: 'power3.out' },
      });

      tl.fromTo(
        '.tok-title',
        { clipPath: 'inset(100% 0% 0% 0%)', y: 20, opacity: 0 },
        { clipPath: 'inset(0% 0% 0% 0%)', y: 0, opacity: 1, duration: 0.55, stagger: 0.08 }
      )
        .fromTo(
          '.tok-divider',
          { scaleX: 0 },
          { scaleX: 1, transformOrigin: 'left center', duration: 0.48, stagger: 0.06, ease: 'power2.out' },
          '-=0.35'
        )
        .fromTo(
          '.tok-row',
          { opacity: 0, x: -12 },
          { opacity: 1, x: 0, duration: 0.42, stagger: 0.06 },
          '-=0.45'
        )
        .fromTo(
          '.tok-belt',
          { opacity: 0, scale: 0.92, y: 18 },
          { opacity: 1, scale: 1, y: 0, duration: 0.72, ease: 'power3.out' },
          '-=0.58'
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleBeltMove = (e: MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: -py * 8,
      ry: px * 10,
    });
  };

  const resetTilt = () => setTilt({ rx: 0, ry: 0 });

  return (
    <section
      id="tokenomics"
      ref={sectionRef}
      className="relative w-full overflow-hidden border-b border-white/12 bg-[#060806]"
    >
      <div className="pointer-events-none absolute inset-0 dossier-grid opacity-25" />

      <div className="relative mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10 py-14 sm:py-20 lg:py-24">
        <div className="tok-title">
          <SectionKicker primary="Tokenomics" secondary="The Fighter's Record" />
        </div>

        <h2 className="tok-title mt-3 font-display text-[clamp(2.4rem,4.6vw,3.9rem)] font-bold uppercase leading-[0.95] tracking-[0.01em] text-[#f2f4f0]">
          The record speaks.
        </h2>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-12">
          {/* Left column: Official Fighter Record Table */}
          <div className="lg:col-span-7">
            <div className="border-t border-white/18">
              {TOKEN_RECORD_ROWS.map((row) => (
                <div key={row.label} className="relative">
                  <div className="tok-row grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 py-4 sm:py-4.5 items-baseline transition-colors hover:bg-white/[0.02]">
                    <dt className="sm:col-span-4 font-condensed text-xs sm:text-[13px] font-semibold uppercase tracking-[0.16em] text-[#98a194]">
                      {row.label}
                    </dt>
                    <dd className="sm:col-span-8 font-display text-xl sm:text-[26px] font-bold uppercase tracking-[0.03em] text-[#f2f4f0] tabular-nums leading-tight">
                      {row.value}
                    </dd>
                  </div>
                  <div className="tok-divider h-px w-full bg-white/12" />
                </div>
              ))}
            </div>

            {/* Official Contract line with copy interaction */}
            <div className="tok-row mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border border-white/12 bg-[#0b0e0b] px-4 py-3">
              <span className="font-condensed text-xs font-semibold uppercase tracking-[0.16em] text-[#98a194] shrink-0">
                Official Contract
              </span>
              <CopyAddressControl
                variant="inline"
                onCopy={onNotify}
                className="text-left sm:text-right"
              />
            </div>
          </div>

          {/* Right column: Metallic Championship Belt with subtle 2.5D tilt */}
          <div className="lg:col-span-5 flex items-center justify-center">
            <div
              onMouseMove={handleBeltMove}
              onMouseLeave={resetTilt}
              className="tok-belt relative w-full max-w-[540px] cursor-default select-none"
              style={{ perspective: '1000px' }}
            >
              {/* Restrained green edge aura behind the championship belt */}
              <div
                className="pointer-events-none absolute inset-x-[12%] inset-y-[18%] rounded-full glow-pulse blur-3xl"
                style={{
                  background:
                    'radial-gradient(circle, rgba(118,255,3,0.22) 0%, rgba(118,255,3,0) 70%)',
                }}
                aria-hidden="true"
              />

              <div
                className="metallic-sheen relative overflow-hidden py-4 transition-transform duration-200 ease-out"
                style={{
                  transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                  transformStyle: 'preserve-3d',
                }}
              >
                <SafeImage
                  src="/assets/bullzilla/bullzilla_belt.png"
                  alt="Bullzilla heavyweight championship metallic belt with 0/0 tax and locked LP engravings"
                  loading="lazy"
                  className="relative z-10 h-auto w-full object-contain drop-shadow-[0_20px_36px_rgba(0,0,0,0.9)]"
                  fallbackLabel="CHAMPIONSHIP BELT"
                />
              </div>

              <p className="mt-2 text-center font-mono text-[11px] uppercase tracking-[0.18em] text-[#98a194]">
                Heavyweight Championship · BNB Chain
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
