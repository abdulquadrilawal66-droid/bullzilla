import { useEffect, useRef, type MouseEvent } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Maximize2 } from 'lucide-react';
import { GALLERY_ITEMS, ROADMAP_ROUNDS, type GalleryItem } from '../data/bullzilla';
import { SafeImage, SectionKicker } from './ui/TechnicalPrimitives';

gsap.registerPlugin(ScrollTrigger);

interface RoadmapAndGallerySectionProps {
  onSelectImage: (index: number) => void;
}

export function RoadmapAndGallerySection({ onSelectImage }: RoadmapAndGallerySectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const ctx = gsap.context(() => {
      if (prefersReduced) {
        gsap.set('.rm-spine, .rm-marker, .rm-item, .gal-card', {
          opacity: 1,
          y: 0,
          x: 0,
          scale: 1,
          scaleY: 1,
          clipPath: 'none',
        });
        return;
      }

      // Roadmap vertical progression sequence
      const rmTl = gsap.timeline({
        scrollTrigger: {
          trigger: '#roadmap',
          start: 'top 76%',
          once: true,
        },
        defaults: { ease: 'power3.out' },
      });

      rmTl
        .fromTo(
          '.rm-spine',
          { scaleY: 0 },
          { scaleY: 1, transformOrigin: 'top center', duration: 0.9, ease: 'power2.inOut' }
        )
        .fromTo(
          '.rm-marker',
          { scale: 0, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.34, stagger: 0.16, ease: 'back.out(1.7)' },
          '-=0.78'
        )
        .fromTo(
          '.rm-item',
          { opacity: 0, x: -16 },
          { opacity: 1, x: 0, duration: 0.48, stagger: 0.16 },
          '-=0.76'
        );

      // Gallery asymmetrical staggered mask reveals
      gsap.fromTo(
        '.gal-card',
        { clipPath: 'inset(16% 0% 0% 0%)', opacity: 0, y: 18 },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          opacity: 1,
          y: 0,
          duration: 0.62,
          stagger: 0.09,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '#gallery',
            start: 'top 78%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const topRow = GALLERY_ITEMS.filter((item) => item.span === 'top');
  const bottomRow = GALLERY_ITEMS.filter((item) => item.span === 'bottom');

  const handleTilt = (e: MouseEvent<HTMLButtonElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    e.currentTarget.style.transform = `perspective(700px) rotateX(${(-py * 5).toFixed(2)}deg) rotateY(${(px * 6).toFixed(2)}deg)`;
  };

  const resetTilt = (e: MouseEvent<HTMLButtonElement>) => {
    e.currentTarget.style.transform = '';
  };

  const renderGalleryCard = (item: GalleryItem, idx: number, aspectClass: string) => (
    <button
      key={item.id}
      type="button"
      onClick={() => onSelectImage(idx)}
      onMouseMove={handleTilt}
      onMouseLeave={resetTilt}
      className={`gal-card group relative block w-full overflow-hidden border border-white/14 bg-[#0a0d0a] text-left transition-[border-color,transform] duration-200 ease-out hover:border-[#76ff03]/70 cursor-pointer focus-visible:border-[#76ff03] will-change-transform ${aspectClass}`}
      aria-label={`View ${item.code} ${item.title} full size`}
    >
      <SafeImage
        src={item.image}
        alt={item.alt}
        loading="lazy"
        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.06]"
        fallbackLabel={item.title}
      />

      {/* Contrast scrim + expand cue */}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050705]/92 via-[#050705]/20 to-transparent opacity-85 transition-opacity duration-300 group-hover:opacity-100"
        aria-hidden="true"
      />

      <span className="pointer-events-none absolute top-2.5 right-2.5 flex h-7 w-7 items-center justify-center border border-white/20 bg-[#060806]/75 text-[#f2f4f0] opacity-0 transition-all duration-200 group-hover:opacity-100 group-hover:border-[#76ff03]/70 group-hover:text-[#76ff03]">
        <Maximize2 className="h-3.5 w-3.5" />
      </span>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 px-3 py-2.5">
        <div className="flex items-baseline gap-1.5 font-condensed text-xs sm:text-[13px] font-bold uppercase tracking-[0.1em] text-[#f2f4f0]">
          <span className="text-[#76ff03] tabular-nums">{item.code}</span>
          <span className="text-white/35" aria-hidden="true">
            —
          </span>
          <span className="truncate">{item.title}</span>
        </div>
      </div>
    </button>
  );

  return (
    <section
      ref={sectionRef}
      className="relative w-full border-b border-white/12 bg-[#060806]"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10 py-14 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-start">
          {/* SECTION 05 — LEFT: ROADMAP */}
          <div id="roadmap" className="lg:col-span-5 scroll-mt-24">
            <SectionKicker primary="Roadmap" secondary="The Championship Run" />
            <h2 className="mt-2.5 font-display text-[clamp(2rem,3.4vw,2.9rem)] font-bold uppercase leading-[0.95] text-[#f2f4f0]">
              Four rounds to legacy.
            </h2>

            <div className="relative mt-9">
              {/* Vertical progression spine */}
              <div
                className="rm-spine pointer-events-none absolute left-[106px] sm:left-[122px] top-3 bottom-4 w-px bg-gradient-to-b from-[#76ff03] via-[#76ff03]/45 to-white/15"
                aria-hidden="true"
              />

              <ol className="space-y-8 sm:space-y-9">
                {ROADMAP_ROUNDS.map((phase) => (
                  <li key={phase.round} className="relative grid grid-cols-[94px_24px_1fr] sm:grid-cols-[110px_24px_1fr] items-start gap-x-2">
                    {/* Left Round label */}
                    <span
                      className={`rm-item pt-0.5 font-condensed text-sm sm:text-[15px] font-bold uppercase tracking-[0.12em] tabular-nums ${
                        phase.active ? 'text-[#76ff03]' : 'text-[#98a194]'
                      }`}
                    >
                      {phase.round}
                    </span>

                    {/* Center marker node */}
                    <div className="relative flex justify-center pt-1.5">
                      <span
                        className={`rm-marker relative z-10 block h-3 w-3 rounded-full border ${
                          phase.active
                            ? 'border-[#76ff03] bg-[#76ff03] marker-pulse'
                            : 'border-[#76ff03]/70 bg-[#0b120b]'
                        }`}
                        aria-hidden="true"
                      />
                    </div>

                    {/* Right title & copy */}
                    <div className="rm-item pl-2">
                      <h3 className="font-display text-xl sm:text-[23px] font-bold uppercase tracking-[0.02em] leading-tight text-[#f2f4f0]">
                        {phase.round} — {phase.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#a8b2a5]">
                        {phase.description}
                      </p>
                      {phase.active && (
                        <span className="mt-2 inline-block font-mono text-[10px] uppercase tracking-[0.18em] text-[#76ff03]">
                          Active round
                        </span>
                      )}
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          {/* SECTION 06 — RIGHT: MEME GALLERY */}
          <div id="gallery" className="lg:col-span-7 scroll-mt-24">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <SectionKicker primary="Meme Gallery" secondary="The Highlight Reel" />
                <h2 className="mt-2.5 font-display text-[clamp(2rem,3.4vw,2.9rem)] font-bold uppercase leading-[0.95] text-[#f2f4f0]">
                  Iconic fight moments.
                </h2>
              </div>
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#98a194]">
                Click to expand
              </span>
            </div>

            {/* Asymmetrical 5-panel grid matching the reference composition */}
            <div className="mt-8 space-y-3.5 sm:space-y-4">
              {/* Row 1: 3 frames */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 sm:gap-4">
                {topRow.map((item, i) =>
                  renderGalleryCard(item, i, 'aspect-[4/3]')
                )}
              </div>

              {/* Row 2: 2 wider frames */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
                {bottomRow.map((item, i) =>
                  renderGalleryCard(item, topRow.length + i, 'aspect-[16/10]')
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
