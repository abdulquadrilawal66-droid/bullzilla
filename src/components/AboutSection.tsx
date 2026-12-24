import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  CornerBrackets,
  CrosshairMark,
  SafeImage,
  SectionKicker,
} from './ui/TechnicalPrimitives';

gsap.registerPlugin(ScrollTrigger);

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const ctx = gsap.context(() => {
      if (prefersReduced) {
        gsap.set('.about-portrait-mask, .about-portrait-img, .about-line, .about-mantra', {
          opacity: 1,
          y: 0,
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
        '.about-portrait-mask',
        { clipPath: 'inset(0% 100% 0% 0%)' },
        { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.78, ease: 'expo.inOut' }
      )
        .fromTo(
          '.about-portrait-img',
          { scale: 1.09 },
          { scale: 1, duration: 1.05, ease: 'power3.out' },
          '-=0.72'
        )
        .fromTo(
          '.about-line',
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.5, stagger: 0.08 },
          '-=0.65'
        )
        .fromTo(
          '.about-mantra',
          { clipPath: 'inset(100% 0% 0% 0%)', y: 24, opacity: 0 },
          { clipPath: 'inset(0% 0% 0% 0%)', y: 0, opacity: 1, duration: 0.52, stagger: 0.1, ease: 'expo.out' },
          '-=0.3'
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative w-full border-b border-white/12 bg-[#070907]"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10 py-14 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch gap-8 lg:gap-12">
          {/* Left column: Fighter Portrait */}
          <div className="lg:col-span-6 relative">
            <div className="about-portrait-mask portrait-sweep relative h-full min-h-[320px] sm:min-h-[420px] overflow-hidden border border-white/15 bg-[#040604]">
              <SafeImage
                src="/assets/bullzilla/bullzilla_portrait.jpg"
                alt="Close-up roaring Bullzilla fighter portrait with glowing green eyes and crystal horns"
                loading="lazy"
                className="about-portrait-img h-full w-full object-cover object-center"
                fallbackLabel="BULLZILLA PORTRAIT"
              />

              {/* Controlled emerald eye illumination hotspot positioned over eyes */}
              <div
                className="pointer-events-none absolute left-[35%] top-[43%] h-[16%] w-[30%] rounded-full eye-pulse blur-2xl"
                style={{
                  background:
                    'radial-gradient(circle, rgba(118,255,3,0.42) 0%, rgba(118,255,3,0) 72%)',
                }}
                aria-hidden="true"
              />

              {/* Subtle bottom vignette to integrate into dossier surface */}
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060806]/65 via-transparent to-[#060806]/20"
                aria-hidden="true"
              />

              <CornerBrackets size="md" accent />
            </div>
          </div>

          {/* Right column: Philosophy & Mantra */}
          <div className="lg:col-span-6 relative flex flex-col justify-between py-1 lg:py-3">
            {/* Subtle top-right registration crosshair */}
            <CrosshairMark className="hidden lg:block absolute right-0 top-0 opacity-60" />

            <div>
              <div className="about-line">
                <SectionKicker primary="About" secondary="Know Your Opponent" />
              </div>

              <h2 className="about-line mt-4 font-display text-[clamp(2.35rem,4.6vw,3.9rem)] font-bold uppercase leading-[0.95] tracking-[0.01em] text-[#f2f4f0] text-balance">
                Not built to back down.
              </h2>

              <p className="about-line mt-5 max-w-[54ch] text-[15px] sm:text-base leading-[1.68] text-[#b6bfb2]">
                BullZilla doesn&apos;t just charge — he dominates. Born from conviction and
                raw power, BullZilla represents resilience in a market that constantly tests
                your strength. No fear. No retreat. Just pure bullish energy.
              </p>
            </div>

            {/* Bold sequential statements */}
            <div className="mt-10 lg:mt-12 border-t border-white/12 pt-8 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
              <div className="space-y-1 font-display text-[clamp(2.1rem,3.8vw,3.35rem)] font-bold uppercase leading-[0.94] tracking-[0.015em] text-[#f2f4f0]">
                <div className="overflow-hidden">
                  <p className="about-mantra">No fear.</p>
                </div>
                <div className="overflow-hidden">
                  <p className="about-mantra">No retreat.</p>
                </div>
                <div className="overflow-hidden">
                  <p className="about-mantra text-[#76ff03]">No surrender.</p>
                </div>
              </div>

              <div className="about-line shrink-0 text-left sm:text-right font-mono text-[11px] uppercase tracking-[0.16em] text-[#98a194] tabular-nums">
                <div className="text-[#c5ccc1]">+01</div>
                <div>Fighter Spec</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
