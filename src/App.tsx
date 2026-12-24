import { useCallback, useState } from 'react';
import { Check } from 'lucide-react';
import { GALLERY_ITEMS } from './data/bullzilla';
import { IntroSequence } from './components/IntroSequence';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { TokenomicsSection } from './components/TokenomicsSection';
import { HowToBuySection } from './components/HowToBuySection';
import { RoadmapAndGallerySection } from './components/RoadmapAndGallerySection';
import { GalleryLightbox } from './components/GalleryLightbox';
import { CommunityAndFooter } from './components/CommunityAndFooter';
import { ArenaMarquee, CrossedHeroMarquee } from './components/ArenaMarquee';

const TAPE_ITEMS_PRIMARY = [
  'BULLZILLA',
  'THE HEAVYWEIGHT DIVISION',
  'NO FEAR',
  'NO RETREAT',
  'NO SURRENDER',
  'BNB CHAIN',
  '0 / 0 TAX',
  'LOCKED AT LAUNCH',
];

const TAPE_ITEMS_CROSS_BACK = [
  'BULLZILLA IS AWAKE',
  'HEAVYWEIGHT CHAMPION',
  'BUILT THROUGH CHAOS',
  'BNB CHAIN DIVISION',
  '0 / 0 TAX',
  'NO BACKING DOWN',
];

const TAPE_ITEMS_SECONDARY = [
  'ROUND 01 — THE AWAKENING',
  'KING OF THE BULLS',
  'BUILT THROUGH CHAOS',
  '$BULLZILLA',
  'FAIR LAUNCH STRUCTURE',
  "CHAMPIONS AREN'T BUILT ALONE",
  'THE HERD IS GROWING',
];

export default function App() {
  const [introDone, setIntroDone] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = useCallback((message: string) => {
    setToast(message);
    window.setTimeout(() => {
      setToast((prev) => (prev === message ? null : prev));
    }, 2400);
  }, []);

  const handleIntroComplete = useCallback(() => {
    setIntroDone(true);
  }, []);

  return (
    <div className="min-h-screen w-full bg-[#060806] text-[#f2f4f0] overflow-x-clip">
      {/* Short 1.5s championship broadcast intro */}
      {!introDone && <IntroSequence onComplete={handleIntroComplete} />}

      <Navbar />

      <main>
        <HeroSection ready={introDone} onNotify={showToast} />
        <CrossedHeroMarquee
          frontItems={TAPE_ITEMS_PRIMARY}
          backItems={TAPE_ITEMS_CROSS_BACK}
        />
        <AboutSection />
        <TokenomicsSection onNotify={showToast} />
        <HowToBuySection />
        <ArenaMarquee items={TAPE_ITEMS_SECONDARY} variant="dark" direction="right" />
        <RoadmapAndGallerySection onSelectImage={setLightboxIndex} />
        <CommunityAndFooter onNotify={showToast} />
      </main>

      {/* Full-size gallery lightbox */}
      <GalleryLightbox
        items={GALLERY_ITEMS}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChange={setLightboxIndex}
      />

      {/* Minimal clipboard confirmation toast */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 left-1/2 z-50 -translate-x-1/2 flex items-center gap-2 border border-[#76ff03]/60 bg-[#0b100b]/95 px-4 py-2.5 font-mono text-xs uppercase tracking-[0.12em] text-[#f2f4f0] shadow-[0_8px_28px_rgba(0,0,0,0.65)]"
        >
          <Check className="h-3.5 w-3.5 text-[#76ff03]" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}
