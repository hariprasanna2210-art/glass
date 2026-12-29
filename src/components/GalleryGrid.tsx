import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X, ZoomIn, ZoomOut } from 'lucide-react';
import {
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
  type GalleryCategory,
  type GalleryItem,
} from '../data/gallery';
import { ArchitecturalPlate } from './GlassSpecimenVisual';
import { TiltGlassCard } from './MotionPrimitives';
import { SafeImage } from './SafeImage';

interface GalleryGridProps {
  previewCount?: number;
  showFilters?: boolean;
}

export function GalleryGrid({ previewCount, showFilters = true }: GalleryGridProps) {
  const [activeCategory, setActiveCategory] = useState<'All' | GalleryCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [zoomed, setZoomed] = useState(false);

  const filteredItems: GalleryItem[] =
    activeCategory === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.categories.includes(activeCategory));

  const visibleItems = previewCount ? filteredItems.slice(0, previewCount) : filteredItems;
  const activeItem = lightboxIndex !== null ? visibleItems[lightboxIndex] : null;

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
        setZoomed(false);
      } else if (e.key === 'ArrowRight') {
        setZoomed(false);
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % visibleItems.length,
        );
      } else if (e.key === 'ArrowLeft') {
        setZoomed(false);
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + visibleItems.length) % visibleItems.length,
        );
      }
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxIndex, visibleItems.length]);

  const handleCategoryClick = (cat: 'All' | GalleryCategory) => {
    setActiveCategory(cat);
    setLightboxIndex(null);
    setZoomed(false);
  };

  return (
    <div>
      {showFilters && (
        <div className="mb-10">
          <div
            role="tablist"
            aria-label="Filter gallery by category"
            className="flex flex-wrap items-center gap-2"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === 'All'}
              onClick={() => handleCategoryClick('All')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                activeCategory === 'All'
                  ? 'bg-[#38BDF8] text-[#05070B] font-semibold'
                  : 'bg-[#0B101A] border border-white/10 text-[#9AA8BC] hover:text-[#F4F7FB] hover:border-white/25'
              }`}
            >
              All Portfolio
            </button>
            {GALLERY_CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleCategoryClick(category)}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#38BDF8] text-[#05070B] font-semibold'
                      : 'bg-[#0B101A] border border-white/10 text-[#9AA8BC] hover:text-[#F4F7FB] hover:border-white/25'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* 3D-Tilt Animated Obsidian Masonry Portfolio */}
      <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
        {visibleItems.map((item, idx) => {
          const aspectClass =
            item.aspect === 'portrait'
              ? 'aspect-[3/4]'
              : item.aspect === 'square'
                ? 'aspect-square'
                : 'aspect-[16/10]';
          const isAmber = idx % 3 === 1;

          return (
            <figure key={item.id} className="break-inside-avoid">
              <TiltGlassCard
                maxTilt={5}
                spotlightColor={isAmber ? 'rgba(245, 158, 11, 0.14)' : 'rgba(56, 189, 248, 0.14)'}
                className="group hover:border-white/22"
              >
                <button
                  type="button"
                  onClick={() => {
                    setLightboxIndex(idx);
                    setZoomed(false);
                  }}
                  className="w-full text-left block focus-visible:outline-none"
                  aria-label={`Open ${item.title} in lightbox`}
                >
                  <div className={`relative w-full overflow-hidden bg-[#060910] ${aspectClass}`}>
                    {item.image ? (
                      <>
                        <SafeImage
                          src={item.image}
                          alt={item.alt}
                          fallbackTitle={item.title}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108"
                        />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/[0.14] to-transparent animate-glass-sheen"
                        />
                      </>
                    ) : item.plateVariant ? (
                      <div className="w-full h-full transition-transform duration-700 group-hover:scale-105">
                        <ArchitecturalPlate variant={item.plateVariant} title={item.title} />
                      </div>
                    ) : null}

                    <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-[#05070B]/90 via-[#05070B]/35 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-between">
                      <span className="text-xs font-mono tracking-wide text-[#F4F7FB]">
                        Inspect Full View
                      </span>
                      <span className="w-9 h-9 rounded-lg bg-[#38BDF8] text-[#05070B] flex items-center justify-center">
                        <Maximize2 className="w-4 h-4" />
                      </span>
                    </div>
                  </div>

                  <figcaption className="p-5">
                    <p className="text-xs font-mono text-[#38BDF8] mb-1.5">
                      {item.primaryCategory}
                      <span aria-hidden="true" className="text-white/30"> · </span>
                      <span className="text-[#9AA8BC]">{item.locationOrNote}</span>
                    </p>
                    <h3 className="text-base font-semibold text-[#F4F7FB] tracking-tight mb-1.5 group-hover:text-white transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm leading-relaxed text-[#9AA8BC]">
                      {item.caption}
                    </p>
                  </figcaption>
                </button>
              </TiltGlassCard>
            </figure>
          );
        })}
      </div>

      {/* Deep Obsidian Cinema Lightbox */}
      {activeItem && lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-[#030508]/95 flex flex-col justify-between p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={`Gallery preview: ${activeItem.title}`}
          onClick={() => {
            setLightboxIndex(null);
            setZoomed(false);
          }}
        >
          <div
            className="flex items-center justify-between text-[#F4F7FB] max-w-6xl w-full mx-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="text-xs sm:text-sm text-[#9AA8BC] tabular-nums font-mono">
              <span className="text-[#38BDF8] font-semibold">{lightboxIndex + 1}</span> /{' '}
              {visibleItems.length}
              <span aria-hidden="true"> · </span>
              <span>{activeItem.primaryCategory}</span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setZoomed((z) => !z)}
                aria-label={zoomed ? 'Zoom out image' : 'Zoom in image'}
                className="w-10 h-10 rounded-xl bg-[#0D131F] border border-white/15 text-[#F4F7FB] hover:border-[#38BDF8] hover:text-[#38BDF8] flex items-center justify-center transition-colors"
              >
                {zoomed ? <ZoomOut className="w-4 h-4" /> : <ZoomIn className="w-4 h-4" />}
              </button>
              <button
                type="button"
                onClick={() => {
                  setLightboxIndex(null);
                  setZoomed(false);
                }}
                aria-label="Close lightbox"
                className="w-10 h-10 rounded-xl bg-[#0D131F] border border-white/15 text-[#F4F7FB] hover:border-[#F59E0B] hover:text-[#F59E0B] flex items-center justify-center transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div
            className="relative flex-1 flex items-center justify-center my-4 max-w-6xl w-full mx-auto overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => {
                setZoomed(false);
                setLightboxIndex(
                  (lightboxIndex - 1 + visibleItems.length) % visibleItems.length,
                );
              }}
              aria-label="Previous gallery image"
              className="absolute left-0 sm:left-2 z-10 w-11 h-11 rounded-xl bg-[#0D131F] border border-white/15 text-[#F4F7FB] hover:bg-[#38BDF8] hover:text-[#05070B] hover:border-[#38BDF8] flex items-center justify-center transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div
              className={`max-h-[70vh] max-w-4xl w-full rounded-2xl overflow-hidden border border-white/15 bg-[#070B12] p-2 transition-transform duration-300 ${
                zoomed ? 'scale-125 cursor-zoom-out' : 'scale-100 cursor-zoom-in'
              }`}
              onClick={() => setZoomed((z) => !z)}
            >
              {activeItem.image ? (
                <SafeImage
                  src={activeItem.image}
                  alt={activeItem.alt}
                  fallbackTitle={activeItem.title}
                  className="w-full max-h-[66vh] object-contain mx-auto rounded-xl"
                  loading="eager"
                />
              ) : activeItem.plateVariant ? (
                <div className="w-full aspect-[16/10] max-h-[66vh] rounded-xl overflow-hidden">
                  <ArchitecturalPlate
                    variant={activeItem.plateVariant}
                    title={activeItem.title}
                  />
                </div>
              ) : null}
            </div>

            <button
              type="button"
              onClick={() => {
                setZoomed(false);
                setLightboxIndex((lightboxIndex + 1) % visibleItems.length);
              }}
              aria-label="Next gallery image"
              className="absolute right-0 sm:right-2 z-10 w-11 h-11 rounded-xl bg-[#0D131F] border border-white/15 text-[#F4F7FB] hover:bg-[#38BDF8] hover:text-[#05070B] hover:border-[#38BDF8] flex items-center justify-center transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          <div
            className="max-w-3xl w-full mx-auto text-center text-[#F4F7FB]"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-lg font-semibold tracking-tight mb-1">{activeItem.title}</h3>
            <p className="text-xs sm:text-sm text-[#9AA8BC]">{activeItem.caption}</p>
          </div>
        </div>
      )}
    </div>
  );
}
