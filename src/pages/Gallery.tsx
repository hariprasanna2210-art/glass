import { CTASection } from '../components/CTASection';
import { GalleryGrid } from '../components/GalleryGrid';
import { KineticPageHero } from '../components/MotionPrimitives';
import { PageSEO } from '../components/PageSEO';

export function Gallery() {
  return (
    <main className="pt-16 lg:pt-[72px] bg-[#05070B] text-[#F4F7FB]">
      <PageSEO
        title="Gallery | KL Groups of Industries — Architectural & Manufacturing Portfolio"
        description="Browse the KL Groups of Industries visual portfolio showcasing glass manufacturing facilities, CNC processing machinery, architectural facades, and interior glass designs."
        path="/gallery"
      />

      <KineticPageHero
        kicker="VISUAL PORTFOLIO"
        accent="furnace"
        title={
          <>
            Glass Craftsmanship &amp;{' '}
            <span className="text-[#F59E0B]">Architectural Portfolio</span>
          </>
        }
        description="Explore our manufacturing facility views, precision glass processing equipment, material specimens, and architectural glazing applications. Click any frame to inspect in full screen."
      />

      {/* Full-Width 3D-Tilt Obsidian Masonry Portfolio */}
      <section className="relative py-16 lg:py-24 bg-[#05070B] overflow-hidden">
        <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-10">
          <GalleryGrid showFilters={true} />
        </div>
      </section>

      <CTASection
        heading="Have a Specific Architectural Glass Vision?"
        description="Send our team your project drawings or glazing requirements for tailored manufacturing and supply options."
      />
    </main>
  );
}
