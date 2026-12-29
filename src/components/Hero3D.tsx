import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowDown,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Layers,
  RotateCcw,
} from 'lucide-react';
import {
  CinematicSkyscraperScene,
  type FilmChapterIndex,
} from './hero/CinematicSkyscraperScene';

gsap.registerPlugin(ScrollTrigger);

const FILM_CHAPTERS: { index: FilmChapterIndex; label: string; caption: string }[] = [
  { index: 0, label: '01. Opening', caption: 'Low-iron architectural glass emergence' },
  { index: 1, label: '02. Assembly', caption: 'Curtain-wall façade precision alignment' },
  { index: 2, label: '03. Skyscraper', caption: 'High-rise structural glass elevation' },
  { index: 3, label: '04. Composition', caption: 'Architectural wide-angle reveal' },
];

export function Hero3D() {
  const trackRef = useRef<HTMLElement>(null);
  const copyGroupRef = useRef<HTMLDivElement>(null);
  const scrollStoryRef = useRef(0);

  const [activeChapter, setActiveChapter] = useState<FilmChapterIndex>(0);
  const [chapterCommand, setChapterCommand] = useState<{
    chapter: FilmChapterIndex;
    nonce: number;
  } | null>(null);
  const [replayNonce, setReplayNonce] = useState(0);
  const [exploded, setExploded] = useState(false);
  const [dockOpen, setDockOpen] = useState(true);
  const [scrollStageLabel, setScrollStageLabel] = useState<string | null>(null);

  const handleChapterChange = useCallback((chapter: FilmChapterIndex) => {
    setActiveChapter(chapter);
  }, []);

  const handleFilmReady = useCallback(() => {
    // Film settled cleanly into Act 4 wide architectural composition
  }, []);

  // GSAP entrance choreography + GSAP ScrollTrigger scroll-based storytelling
  useEffect(() => {
    const trackEl = trackRef.current;
    const copyEl = copyGroupRef.current;
    if (!trackEl) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isDesktop = window.matchMedia('(min-width: 1024px)').matches;

    const ctx = gsap.context(() => {
      // Refined architectural entrance for left-column typography (zero-latency readability)
      if (copyEl && !prefersReduced) {
        gsap.fromTo(
          copyEl.querySelectorAll('[data-hero-reveal]'),
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            stagger: 0.1,
            ease: 'power3.out',
            clearProps: 'transform',
          },
        );
      }

      // Desktop GSAP ScrollTrigger storytelling across the sticky 100vh architectural canvas
      if (isDesktop && !prefersReduced) {
        ScrollTrigger.create({
          trigger: trackEl,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.75,
          onUpdate: (self) => {
            const p = self.progress;
            scrollStoryRef.current = p;

            if (p < 0.08) {
              setScrollStageLabel(null);
            } else if (p < 0.48) {
              setScrollStageLabel('Inspecting multi-layer IGU & laminated glass construction');
            } else if (p < 0.84) {
              setScrollStageLabel('Curtain-wall façade integration & solar reflections');
            } else {
              setScrollStageLabel('Completed architectural glass skyline');
            }
          },
        });
      }
    }, trackRef);

    return () => {
      ctx.revert();
    };
  }, []);

  const handleSelectChapter = (chapter: FilmChapterIndex) => {
    setActiveChapter(chapter);
    setChapterCommand((prev) => ({ chapter, nonce: (prev?.nonce ?? 0) + 1 }));
  };

  const handleReplay = () => {
    setExploded(false);
    setActiveChapter(0);
    setReplayNonce((n) => n + 1);
  };

  const handleScrollDown = () => {
    const nextEl = document.getElementById('company-introduction');
    if (nextEl) {
      nextEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={trackRef}
      aria-label="KL Groups of Industries — Cinematic Architectural Glass Hero"
      className="relative w-full bg-[#04060A] text-[#F4F7FB] lg:h-[225vh]"
    >
      {/* Full-Viewport 100vh Sticky Cinematic Architectural Stage */}
      <div className="relative lg:sticky lg:top-0 h-screen min-h-[680px] w-full overflow-hidden">
        {/* Layer 0: Full-Bleed 3D Architectural Glass Skyscraper Film Canvas */}
        <div className="absolute inset-0 z-0">
          <CinematicSkyscraperScene
            scrollStoryRef={scrollStoryRef}
            exploded={exploded}
            chapterCommand={chapterCommand}
            replayNonce={replayNonce}
            onChapterChange={handleChapterChange}
            onFilmReady={handleFilmReady}
          />
        </div>

        {/* Layer 1: Calibrated Asymmetric Contrast Scrim (Left Side Dark for Copy, Right Side Crystal Open) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-r from-[#04060A]/94 via-[#04060A]/68 via-45% to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-28 z-[1] bg-gradient-to-b from-[#04060A]/80 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-36 z-[1] bg-gradient-to-t from-[#04060A] via-[#04060A]/60 to-transparent"
        />

        {/* Layer 2: Asymmetric Luxury Editorial Layout (Left Half Copy / Right Half Unobstructed 3D Skyscraper) */}
        <div className="relative z-10 h-full max-w-7xl mx-auto px-6 lg:px-8 pt-24 pb-24 lg:pb-20 flex flex-col justify-between pointer-events-none">
          <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 items-center">
            <div
              ref={copyGroupRef}
              className="lg:col-span-6 xl:col-span-6 flex flex-col items-start text-left max-w-[560px] pointer-events-auto"
            >
              {/* Small Premium Brand Statement */}
              <p
                data-hero-reveal
                className="text-[11px] sm:text-xs font-mono font-medium tracking-[0.22em] text-[#7DD3FC] mb-5"
              >
                ADVANCED ARCHITECTURAL GLASS ENGINEERING
              </p>

              {/* Monumental Asymmetric Architectural Headline */}
              <h1
                data-hero-reveal
                className="font-display text-[clamp(2.3rem,4.3vw,4.15rem)] font-semibold leading-[1.03] tracking-[-0.025em] text-[#F4F7FB] mb-6"
              >
                ENGINEERING
                <br />
                <span className="text-[#CBD5E1]">TRANSPARENCY.</span>
                <br />
                <span className="text-[#38BDF8]">BUILDING THE FUTURE.</span>
              </h1>

              {/* Supporting Statement */}
              <p
                data-hero-reveal
                className="text-sm sm:text-base lg:text-[17px] leading-[1.68] text-[#B4C0D0] max-w-[500px] mb-9"
              >
                We transform architectural visions into precision-engineered glass solutions.
                Discover the strength, clarity and innovation behind modern architectural glass.
              </p>

              {/* Primary & Secondary CTAs */}
              <div
                data-hero-reveal
                className="flex flex-wrap items-center gap-3.5 sm:gap-4"
              >
                <Link
                  to="/products"
                  className="inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3.5 rounded-lg bg-[#F4F7FB] text-[#04060A] text-xs sm:text-[13px] font-semibold tracking-[0.07em] hover:bg-[#38BDF8] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>EXPLORE OUR SOLUTIONS</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3.5 rounded-lg bg-[#0B101A]/90 border border-white/20 text-[#F4F7FB] text-xs sm:text-[13px] font-semibold tracking-[0.07em] hover:border-[#7DD3FC] hover:text-[#7DD3FC] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>DISCUSS YOUR PROJECT</span>
                </Link>
              </div>

              {/* Quiet Dynamic Scene / Scroll Caption (unboxed clean editorial text) */}
              <div
                data-hero-reveal
                className="mt-8 pt-5 border-t border-white/[0.1] w-full max-w-[440px] flex items-center justify-between gap-4 text-xs text-[#8C9BB0]"
              >
                <span className="truncate">
                  {scrollStageLabel ?? FILM_CHAPTERS[activeChapter].caption}
                </span>
                <span className="font-mono text-[11px] text-[#7DD3FC] tabular-nums whitespace-nowrap shrink-0">
                  0{activeChapter + 1} / 04
                </span>
              </div>
            </div>

            {/* Right 6 columns intentionally left 100% open for the 3D Glass Skyscraper & Floating Panels */}
            <div className="hidden lg:block lg:col-span-6" aria-hidden="true" />
          </div>
        </div>

        {/* Layer 3: Bottom-Left Scroll Prompt & Bottom-Center Collapsible Cinema Control Dock */}
        <div className="absolute inset-x-0 bottom-0 z-20 px-6 lg:px-8 pb-4 sm:pb-5 pointer-events-none">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
            {/* Scroll Prompt */}
            <button
              type="button"
              onClick={handleScrollDown}
              className="hidden lg:inline-flex items-center gap-2 text-[11px] font-mono tracking-[0.18em] text-[#9AA8BC] hover:text-[#7DD3FC] transition-colors pointer-events-auto whitespace-nowrap shrink-0"
            >
              <span>SCROLL TO EXPLORE</span>
              <ArrowDown className="w-3.5 h-3.5" />
            </button>

            {/* Unified Collapsible Bottom Cinema Dock (solid dark surface — zero backdrop-filter over WebGL) */}
            <div className="flex flex-col items-center pointer-events-auto mx-auto lg:mx-0">
              <button
                type="button"
                onClick={() => setDockOpen((prev) => !prev)}
                aria-expanded={dockOpen}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-t-md bg-[#0A0F18] border border-b-0 border-white/12 text-[11px] font-mono text-[#9AA8BC] hover:text-[#F4F7FB] transition-colors whitespace-nowrap shrink-0"
              >
                {dockOpen ? (
                  <>
                    <ChevronDown className="w-3 h-3" />
                    <span>Hide Controls</span>
                  </>
                ) : (
                  <>
                    <ChevronUp className="w-3 h-3" />
                    <span>Film Controls</span>
                  </>
                )}
              </button>

              {dockOpen && (
                <div className="inline-flex flex-wrap items-center justify-center gap-1 p-1.5 rounded-lg bg-[#0A0F18] border border-white/12 shadow-[0_18px_40px_rgba(0,0,0,0.72)]">
                  {FILM_CHAPTERS.map((ch) => (
                    <button
                      key={ch.index}
                      type="button"
                      onClick={() => handleSelectChapter(ch.index)}
                      className={`px-2.5 sm:px-3 py-1.5 text-[11px] sm:text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                        activeChapter === ch.index
                          ? 'bg-[#38BDF8] text-[#04060A] font-semibold'
                          : 'text-[#9AA8BC] hover:text-[#F4F7FB] hover:bg-white/[0.06]'
                      }`}
                    >
                      {ch.label}
                    </button>
                  ))}

                  <span
                    aria-hidden="true"
                    className="hidden sm:block w-px h-5 bg-white/12 mx-1"
                  />

                  <button
                    type="button"
                    onClick={() => setExploded((prev) => !prev)}
                    className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 text-[11px] sm:text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                      exploded
                        ? 'bg-[#CBD5E1] text-[#04060A] font-semibold'
                        : 'text-[#9AA8BC] hover:text-[#F4F7FB] hover:bg-white/[0.06]'
                    }`}
                  >
                    <Layers className="w-3.5 h-3.5" />
                    <span>{exploded ? 'Assemble' : 'Explode Layers'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleReplay}
                    aria-label="Replay architectural film sequence"
                    title="Replay architectural film sequence"
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 text-[11px] sm:text-xs text-[#9AA8BC] hover:text-[#7DD3FC] rounded-md transition-colors whitespace-nowrap shrink-0"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Replay</span>
                  </button>
                </div>
              )}
            </div>

            {/* Subtle balance spacer on desktop to center the dock cleanly */}
            <div className="hidden lg:block w-[142px]" aria-hidden="true" />
          </div>
        </div>
      </div>
    </section>
  );
}
