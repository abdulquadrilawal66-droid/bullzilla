import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { HOW_TO_BUY_STEPS } from '../data/bullzilla';
import { CornerBrackets, SafeImage, SectionKicker } from './ui/TechnicalPrimitives';

gsap.registerPlugin(ScrollTrigger);

export function HowToBuySection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const ctx = gsap.context(() => {
      if (prefersReduced) {
        gsap.set('.htb-line, .htb-card, .htb-num', {
          opacity: 1,
          y: 0,
          scaleX: 1,
        });
        return;
      }

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
        defaults: { ease: 'power3.out' },
      });

      tl.fromTo(
        '.htb-line',
        { scaleX: 0 },
        { scaleX: 1, transformOrigin: 'left center', duration: 0.72, ease: 'power3.inOut' }
      )
        .fromTo(
          '.htb-card',
          { opacity: 0, y: 22 },
          { opacity: 1, y: 0, duration: 0.52, stagger: 0.1 },
          '-=0.52'
        )
        .fromTo(
          '.htb-num',
          { color: '#98a194' },
          { color: '#76ff03', duration: 0.28, stagger: 0.1 },
          '-=0.55'
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="how-to-buy"
      ref={sectionRef}
      className="relative w-full border-b border-white/12 bg-[#080a08]"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10 py-14 sm:py-18 lg:py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <SectionKicker primary="How to Buy" secondary="Pre-Fight Preparation" />
            <h2 className="mt-2 font-display text-[clamp(2rem,3.6vw,3rem)] font-bold uppercase leading-[0.96] text-[#f2f4f0]">
              Enter the ring in four steps.
            </h2>
          </div>
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#98a194]">
            BNB Chain · PancakeSwap
          </span>
        </div>

        {/* Connecting progression line on desktop */}
        <div className="relative mt-8 sm:mt-10">
          <div
            className="htb-line pointer-events-none hidden lg:block absolute left-0 right-0 top-[24px] h-px bg-gradient-to-r from-[#76ff03]/60 via-[#76ff03]/25 to-[#76ff03]/60 z-0"
            aria-hidden="true"
          />

          <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5">
            {HOW_TO_BUY_STEPS.map((step) => (
              <article
                key={step.number}
                className="htb-card group relative flex flex-col border border-white/12 bg-[#0b0e0b] transition-all duration-200 hover:-translate-y-1 hover:border-[#76ff03]/60 hover:bg-[#0e130e]"
              >
                <CornerBrackets size="sm" />

                {/* Top technical header bar */}
                <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
                  <span className="htb-num font-condensed text-xs font-bold uppercase tracking-[0.16em] text-[#76ff03]">
                    How to buy
                  </span>
                  <span className="font-mono text-xs font-semibold text-[#c5ccc1] tabular-nums">
                    {step.number}
                  </span>
                </div>

                {/* Cropped illustration seamlessly blended onto dark card surface */}
                <div className="relative h-[132px] w-full overflow-hidden bg-[#040604] border-b border-white/8">
                  <SafeImage
                    src={step.image}
                    alt={step.alt}
                    loading="lazy"
                    className="h-full w-full object-contain px-2 py-2 transition-transform duration-300 group-hover:scale-105"
                    fallbackLabel={step.title}
                  />
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b0e0b]/45 via-transparent to-transparent"
                    aria-hidden="true"
                  />
                </div>

                {/* Text body */}
                <div className="flex flex-1 flex-col p-4 sm:p-5">
                  <h3 className="font-display text-2xl font-bold uppercase tracking-[0.02em] text-[#f2f4f0] leading-tight">
                    <span className="text-[#76ff03] tabular-nums">{step.number}</span>
                    <span className="mx-1.5 text-white/30" aria-hidden="true">
                      —
                    </span>
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#b2bbb0]">
                    {step.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
