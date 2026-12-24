interface ArenaMarqueeProps {
  items: string[];
  variant?: 'lime' | 'dark';
  direction?: 'left' | 'right';
}

function MarqueeDivider({ variant }: { variant: 'lime' | 'dark' }) {
  return (
    <svg
      viewBox="0 0 12 12"
      fill="none"
      className={`h-2.5 w-2.5 shrink-0 ${
        variant === 'lime' ? 'text-[#050705]/75' : 'text-[#76ff03]'
      }`}
      aria-hidden="true"
    >
      <path d="M6 0L12 6L6 12L0 6L6 0Z" fill="currentColor" />
    </svg>
  );
}

function MarqueeTrack({
  items,
  variant,
  direction,
  textClassName = '',
}: {
  items: string[];
  variant: 'lime' | 'dark';
  direction: 'left' | 'right';
  textClassName?: string;
}) {
  const isLime = variant === 'lime';
  const trackClass = direction === 'right' ? 'marquee-track-right' : 'marquee-track-left';

  const renderSequence = (keyPrefix: string) => (
    <div className="flex shrink-0 items-center gap-6 sm:gap-8 pr-6 sm:pr-8">
      {items.map((text, idx) => (
        <span
          key={`${keyPrefix}-${idx}`}
          className="inline-flex items-center gap-6 sm:gap-8 whitespace-nowrap"
        >
          <span
            className={`font-display font-bold uppercase tracking-[0.06em] leading-none ${
              textClassName || 'text-lg sm:text-xl'
            } ${
              isLime ? 'text-[#050705]' : idx % 2 === 0 ? 'text-[#f2f4f0]' : 'text-[#98a194]'
            }`}
          >
            {text}
          </span>
          <MarqueeDivider variant={variant} />
        </span>
      ))}
    </div>
  );

  return (
    <div className={`flex w-max ${trackClass}`}>
      {renderSequence('a')}
      {renderSequence('b')}
    </div>
  );
}

export function ArenaMarquee({
  items,
  variant = 'dark',
  direction = 'left',
}: ArenaMarqueeProps) {
  const isLime = variant === 'lime';

  return (
    <div
      className={`marquee-wrap relative w-full overflow-hidden select-none ${
        isLime
          ? 'bg-[#76ff03] border-y border-[#9fff4f] py-3 sm:py-3.5'
          : 'bg-[#090c09] border-b border-white/12 py-3.5 sm:py-4'
      }`}
      aria-hidden="true"
    >
      {!isLime && (
        <>
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 sm:w-20 bg-gradient-to-r from-[#090c09] to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 sm:w-20 bg-gradient-to-l from-[#090c09] to-transparent" />
        </>
      )}

      <MarqueeTrack items={items} variant={variant} direction={direction} />
    </div>
  );
}

/** Iconic crossed X-shaped fight-tape marquee framing the base of the Hero section */
export function CrossedHeroMarquee({
  frontItems,
  backItems,
}: {
  frontItems: string[];
  backItems: string[];
}) {
  return (
    <div
      className="crossed-marquee-wrap relative z-30 w-full overflow-hidden bg-[#070907] py-10 sm:py-12 lg:py-14 select-none border-b border-white/8"
      aria-hidden="true"
    >
      {/* Subtle radial green arena wash behind the ribbon crossing */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 55% 80% at 50% 50%, rgba(118,255,3,0.11) 0%, rgba(6,8,6,0) 72%)',
        }}
      />

      <div className="relative h-14 sm:h-16 flex items-center justify-center">
        {/* Back Ribbon: Dark steel tape tilted +2.4deg scrolling right */}
        <div
          className="absolute left-1/2 top-1/2 w-[118vw] min-w-[1200px] -translate-x-1/2 -translate-y-1/2 rotate-[2.4deg] border-y border-white/20 bg-[#101410] py-2.5 sm:py-3 shadow-[0_8px_24px_rgba(0,0,0,0.6)]"
        >
          <MarqueeTrack
            items={backItems}
            variant="dark"
            direction="right"
            textClassName="text-base sm:text-lg"
          />
        </div>

        {/* Front Ribbon: Electric-lime fight tape tilted -2.4deg scrolling left */}
        <div
          className="relative z-10 w-[118vw] min-w-[1200px] shrink-0 -rotate-[2.4deg] border-y border-[#a9ff5c] bg-[#76ff03] py-2.5 sm:py-3 shadow-[0_14px_34px_rgba(0,0,0,0.72),0_0_24px_rgba(118,255,3,0.18)]"
        >
          <MarqueeTrack
            items={frontItems}
            variant="lime"
            direction="left"
            textClassName="text-lg sm:text-xl"
          />
        </div>
      </div>
    </div>
  );
}
