import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Check,
  Factory,
  Headphones,
  Layers,
  ShieldCheck,
  Sliders,
  Truck,
} from 'lucide-react';
import { CTASection } from '../components/CTASection';
import { Hero3D } from '../components/Hero3D';
import { Manufacturing3DScene } from '../components/Manufacturing3DScene';
import { GlassMarquee, KineticHeading, TiltGlassCard } from '../components/MotionPrimitives';
import { PageSEO } from '../components/PageSEO';
import { ProductCard } from '../components/ProductCard';
import { ProductDetailModal } from '../components/ProductDetailModal';
import { GlowingDivider, Reveal } from '../components/RevealSection';
import { SafeImage } from '../components/SafeImage';
import { BRAND_ASSETS } from '../data/company';
import { GALLERY_ITEMS } from '../data/gallery';
import { PRODUCTS, type GlassProduct } from '../data/products';

const WHY_CHOOSE_ITEMS = [
  {
    index: '01',
    icon: Factory,
    title: 'Manufacturing & Trading',
    description:
      'Integrated flat glass processing and broad product distribution under one roof to streamline architectural and commercial procurement.',
    accent: 'text-[#38BDF8]',
    spotlight: 'rgba(56, 189, 248, 0.14)',
  },
  {
    index: '02',
    icon: Layers,
    title: 'Wide Product Range',
    description:
      'Access architectural, decorative, and speciality glass categories spanning float, tinted, reflective, toughened, laminated, and frosted solutions.',
    accent: 'text-[#7DD3FC]',
    spotlight: 'rgba(125, 211, 252, 0.13)',
  },
  {
    index: '03',
    icon: Sliders,
    title: 'Customized Glass Solutions',
    description:
      'Cut-to-size dimensions, precision edge finishing, and project-specific configurations tailored to architectural schedules and site drawings.',
    accent: 'text-[#A78BFA]',
    spotlight: 'rgba(167, 139, 250, 0.13)',
  },
  {
    index: '04',
    icon: ShieldCheck,
    title: 'Quality-Focused Approach',
    description:
      'Attentive surface inspection, dimensional verification, and careful edge and transport handling at every stage from order to dispatch.',
    accent: 'text-[#38BDF8]',
    spotlight: 'rgba(56, 189, 248, 0.14)',
  },
  {
    index: '05',
    icon: Truck,
    title: 'Reliable Supply',
    description:
      'Structured staging and protective packaging designed to support both individual residential orders and recurring bulk commercial requirements.',
    accent: 'text-[#CBD5E1]',
    spotlight: 'rgba(203, 213, 225, 0.12)',
  },
  {
    index: '06',
    icon: Headphones,
    title: 'Customer-Centric Service',
    description:
      'Responsive technical coordination from initial product selection and quotation through final delivery for architects, builders, and homeowners.',
    accent: 'text-[#7DD3FC]',
    spotlight: 'rgba(125, 211, 252, 0.13)',
  },
];

const GLASS_APPLICATIONS = [
  {
    title: 'Residential Buildings',
    subtitle: 'Daylit windows, balconies, stair balustrades & enclosures',
    image: BRAND_ASSETS.residentialInterior,
    alt: 'Residential architectural glass interior with frameless panels and glass staircase balustrade',
  },
  {
    title: 'Commercial Architecture',
    subtitle: 'Corporate atriums, showrooms & multi-storey glazing',
    image: BRAND_ASSETS.commercialFacade,
    alt: 'Commercial building atrium with structural double-glazed architectural glass',
  },
  {
    title: 'Office Interiors',
    subtitle: 'Acoustic meeting suites, frosted cabins & open workspaces',
    image: BRAND_ASSETS.studioSpecimens,
    alt: 'Architectural interior glass material specimens for modern offices',
  },
  {
    title: 'Architectural Facades',
    subtitle: 'Solar-control reflective, tinted & Low-E curtain walls',
    image: BRAND_ASSETS.warehouseSheets,
    alt: 'Large-format architectural facade glass sheets arranged on industrial storage racks',
  },
  {
    title: 'Interior Partitions',
    subtitle: 'Frameless toughened dividers & satin-diffused privacy screens',
    image: BRAND_ASSETS.processingMachinery,
    alt: 'Precision edge-finished glass panel engineered for frameless interior partitions',
  },
  {
    title: 'Industrial Applications',
    subtitle: 'Heavy-duty processing lines, enclosures & custom technical glazing',
    image: BRAND_ASSETS.manufacturingFacility,
    alt: 'Industrial flat glass manufacturing conveyor and processing facility',
  },
];

export function Home() {
  const navigate = useNavigate();
  const [selectedProduct, setSelectedProduct] = useState<GlassProduct | null>(null);

  const featuredProducts = PRODUCTS.filter((p) => p.featured).slice(0, 6);
  const previewGallery = GALLERY_ITEMS.filter((item) => Boolean(item.image)).slice(0, 6);

  const handleEnquire = (product: GlassProduct) => {
    setSelectedProduct(null);
    navigate(`/contact?product=${encodeURIComponent(product.name)}`);
  };

  return (
    <main className="bg-[#04060A] text-[#F4F7FB]">
      <PageSEO
        title="KL Groups of Industries | Glass Manufacturing, Trading & Custom Solutions"
        description="KL Groups of Industries brings together glass manufacturing expertise, trading capabilities, and customized architectural glass solutions."
        path="/"
      />

      {/* A. CINEMATIC 100VH ARCHITECTURAL GLASS SKYSCRAPER HERO */}
      <Hero3D />
      <GlassMarquee />

      {/* B. COMPANY INTRODUCTION */}
      <section
        id="company-introduction"
        className="relative py-22 lg:py-30 bg-[#04060A] overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-16 -right-24 w-96 h-96 rounded-full bg-[#38BDF8]/8 blur-[130px]"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-stretch">
            <Reveal className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-xs font-mono tracking-[0.22em] text-[#7DD3FC] mb-3">
                COMPANY PROFILE
              </p>
              <KineticHeading className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[#F4F7FB] mb-6 leading-[1.08]">
                Excellence in Every{' '}
                <span className="text-[#38BDF8]">Layer of Glass</span>
              </KineticHeading>
              <p className="text-base sm:text-lg leading-relaxed text-[#9AA8BC] mb-8">
                KL Groups of Industries brings together glass manufacturing expertise and trading
                capabilities to deliver architectural glass solutions for a wide range of customer
                requirements.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-9">
                <TiltGlassCard maxTilt={5} className="p-5">
                  <p className="text-xs font-mono text-[#7DD3FC] mb-2">01 · Fabrication</p>
                  <p className="text-sm font-semibold text-[#F4F7FB] mb-1.5">Precision Processing</p>
                  <p className="text-sm text-[#9AA8BC] leading-relaxed">
                    Architectural cutting, edge finishing, and custom glass configurations tailored
                    to project requirements.
                  </p>
                </TiltGlassCard>
                <TiltGlassCard
                  maxTilt={5}
                  spotlightColor="rgba(167, 139, 250, 0.13)"
                  className="p-5"
                >
                  <p className="text-xs font-mono text-[#A78BFA] mb-2">02 · Distribution</p>
                  <p className="text-sm font-semibold text-[#F4F7FB] mb-1.5">Multi-Sector Supply</p>
                  <p className="text-sm text-[#9AA8BC] leading-relaxed">
                    Dependable wholesale, retail, and bulk glass distribution across residential,
                    commercial, and industrial builds.
                  </p>
                </TiltGlassCard>
              </div>

              <div>
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl bg-[#F4F7FB] hover:bg-[#38BDF8] text-[#05070B] text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Explore Our Company</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </Reveal>

            <Reveal delay={0.1} direction="scale" className="lg:col-span-6">
              <div className="group relative h-full min-h-[340px] lg:min-h-[470px] rounded-2xl overflow-hidden border border-white/10 bg-[#0A0F1A]">
                <SafeImage
                  src={BRAND_ASSETS.commercialFacade}
                  alt="Contemporary architectural glass facade"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#05070B]/70 via-transparent to-transparent"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/[0.14] to-transparent animate-glass-sheen"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <GlowingDivider />

      {/* C1. DIVISION 01: INTERACTIVE 3D ANIMATED GLASS MANUFACTURING LINE */}
      <section className="relative py-22 lg:py-30 bg-[#080B12] overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 architectural-grid opacity-45"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 left-1/3 w-96 h-96 rounded-full bg-[#38BDF8]/8 blur-[130px]"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <Reveal className="max-w-2xl">
              <p className="text-xs font-mono tracking-[0.22em] text-[#7DD3FC] mb-3">
                BUSINESS DIVISION 01 · LIVE 3D PRODUCTION LINE
              </p>
              <KineticHeading className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[#F4F7FB] mb-4 leading-[1.08]">
                Glass <span className="text-[#38BDF8]">Manufacturing</span> in Motion
              </KineticHeading>
              <p className="text-base sm:text-lg text-[#9AA8BC] leading-relaxed">
                Explore our animated 3D processing line—watch flat glass substrates advance across
                precision rollers through CNC laser scoring, radiant thermal tempering, and optical
                inspection.
              </p>
            </Reveal>

            <Reveal delay={0.1}>
              <Link
                to="/about#manufacturing"
                className="inline-flex items-center gap-2.5 px-6 py-3 rounded-xl border border-white/15 bg-white/[0.04] text-[#F4F7FB] hover:border-[#38BDF8] hover:text-[#38BDF8] text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
              >
                <span>Manufacturing Details</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </Reveal>
          </div>

          {/* Interactive 3D Three.js Manufacturing Line */}
          <Reveal direction="scale" className="mb-8">
            <Manufacturing3DScene />
          </Reveal>

          {/* 4 Structured Manufacturing Pillars */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { title: 'Glass Manufacturing', desc: 'Disciplined flat glass production & structural finishing.' },
              { title: 'CNC Glass Processing', desc: 'Exact dimensional cutting, polishing, beveling & drilling.' },
              { title: 'Customized Solutions', desc: 'Project-specific configurations matched to site drawings.' },
              { title: 'Quality Inspection', desc: 'Optical clarity, flatness, and edge-integrity checks.' },
            ].map((item, idx) => (
              <Reveal key={item.title} delay={idx * 0.05}>
                <div className="h-full rounded-xl bg-[#0C121E] border border-white/[0.08] p-5">
                  <div className="flex items-center gap-2 text-sm font-semibold text-[#F4F7FB] mb-1.5">
                    <Check className="w-4 h-4 text-[#38BDF8] shrink-0" />
                    <span>{item.title}</span>
                  </div>
                  <p className="text-xs leading-relaxed text-[#9AA8BC]">{item.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <GlowingDivider />

      {/* C2. DIVISION 02: GLASS TRADING & SALES */}
      <section className="relative py-22 lg:py-30 bg-[#04060A] overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-12 w-96 h-96 rounded-full bg-[#A78BFA]/8 blur-[130px]"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
          <div className="obsidian-glass rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <Reveal className="lg:col-span-5 p-8 sm:p-10 lg:p-12 flex flex-col justify-center order-2 lg:order-1">
              <p className="text-xs font-mono tracking-[0.2em] text-[#A78BFA] mb-3">
                BUSINESS DIVISION 02 · TRADING &amp; SUPPLY
              </p>
              <KineticHeading className="text-3xl sm:text-4xl font-semibold text-[#F4F7FB] tracking-tight mb-4 leading-tight">
                Glass <span className="text-[#CBD5E1]">Trading &amp; Sales</span>
              </KineticHeading>
              <p className="text-base text-[#9AA8BC] leading-relaxed mb-7">
                Supplying a comprehensive selection of architectural, decorative, and specialty
                glass products for residential, commercial, and industrial applications.
              </p>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                {['Wholesale Supply', 'Retail Sales', 'Bulk Orders', 'Product Distribution'].map(
                  (feat) => (
                    <li
                      key={feat}
                      className="flex items-center gap-2.5 rounded-lg bg-white/[0.03] border border-white/[0.08] px-3.5 py-2.5 text-sm font-medium text-[#E2E8F0]"
                    >
                      <Check className="w-4 h-4 text-[#7DD3FC] shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ),
                )}
              </ul>

              <div>
                <Link
                  to="/products"
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-lg bg-[#F4F7FB] hover:bg-[#38BDF8] text-[#04060A] text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Explore Products</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </Reveal>

            <div className="group lg:col-span-7 relative min-h-[300px] lg:min-h-[450px] order-1 lg:order-2 bg-[#070B12] overflow-hidden">
              <SafeImage
                src={BRAND_ASSETS.warehouseSheets}
                alt="Modern architectural glass warehouse with stacked float and tinted glass sheets"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/[0.14] to-transparent animate-glass-sheen"
              />
            </div>
          </div>
        </div>
      </section>

      <GlowingDivider />

      {/* D. FEATURED 3D-ANIMATED GLASS PRODUCTS */}
      <section className="relative py-22 lg:py-30 bg-[#080C14] overflow-hidden">
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
          <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-mono tracking-[0.22em] text-[#38BDF8] mb-3">
                INTERACTIVE 3D CATALOGUE
              </p>
              <KineticHeading className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[#F4F7FB]">
                Architectural &amp; <span className="text-[#38BDF8]">Specialty Glass</span>
              </KineticHeading>
            </div>
            <Link
              to="/products"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-white/15 bg-white/[0.04] hover:border-[#38BDF8] hover:text-[#38BDF8] text-sm font-semibold text-[#F4F7FB] transition-colors whitespace-nowrap shrink-0"
            >
              <span>View All 15 Products</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {featuredProducts.map((product, idx) => (
              <Reveal key={product.id} delay={idx * 0.06}>
                <ProductCard
                  product={product}
                  onViewDetails={setSelectedProduct}
                  onEnquire={handleEnquire}
                  showApplications={false}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <GlowingDivider />

      {/* E. WHY CHOOSE US (6 3D-TILT ARCHITECTURAL PILLARS) */}
      <section className="relative py-22 lg:py-30 bg-[#04060A] overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/3 right-0 w-96 h-96 rounded-full bg-[#38BDF8]/8 blur-[130px]"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
          <Reveal className="max-w-2xl mb-14">
            <p className="text-xs font-mono tracking-[0.22em] text-[#7DD3FC] mb-3">
              WHY CHOOSE KL GROUPS
            </p>
            <KineticHeading className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[#F4F7FB] mb-4">
              Built for <span className="text-[#38BDF8]">Precision &amp; Reliability</span>
            </KineticHeading>
            <p className="text-base text-[#9AA8BC] leading-relaxed">
              Practical strengths that help architects, contractors, and trade partners source
              glass with confidence.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHY_CHOOSE_ITEMS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.index} delay={idx * 0.05}>
                  <TiltGlassCard spotlightColor={item.spotlight} maxTilt={5} className="p-7">
                    <div className="flex items-center justify-between mb-6">
                      <div className="w-11 h-11 rounded-lg bg-white/[0.04] border border-white/10 flex items-center justify-center">
                        <Icon className={`w-5 h-5 ${item.accent}`} />
                      </div>
                      <span className="font-mono text-xs text-[#6E7E94] tabular-nums">
                        {item.index}.
                      </span>
                    </div>
                    <h3 className="text-xl font-semibold text-[#F4F7FB] tracking-tight mb-2.5">
                      {item.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#9AA8BC]">{item.description}</p>
                  </TiltGlassCard>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <GlowingDivider />

      {/* F. GLASS APPLICATIONS */}
      <section className="relative py-22 lg:py-30 bg-[#080B12] overflow-hidden">
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
          <Reveal className="max-w-2xl mb-14">
            <p className="text-xs font-mono tracking-[0.22em] text-[#7DD3FC] mb-3">
              ARCHITECTURAL APPLICATIONS
            </p>
            <KineticHeading className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[#F4F7FB] mb-4">
              Engineered for <span className="text-[#CBD5E1]">Modern Architecture</span>
            </KineticHeading>
            <p className="text-base text-[#9AA8BC] leading-relaxed">
              Explore where our architectural, decorative, and specialty glass categories perform
              across residential, commercial, and industrial environments.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {GLASS_APPLICATIONS.map((app, idx) => (
              <Reveal key={app.title} delay={idx * 0.05}>
                <TiltGlassCard maxTilt={5} className="group hover:border-[#38BDF8]/45">
                  <Link to="/products" className="block h-full">
                    <div className="relative aspect-[16/10] overflow-hidden bg-[#060910]">
                      <SafeImage
                        src={app.image}
                        alt={app.alt}
                        fallbackTitle={app.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/[0.15] to-transparent animate-glass-sheen"
                      />
                    </div>
                    <div className="p-5">
                      <h3 className="text-lg font-semibold text-[#F4F7FB] tracking-tight mb-1 group-hover:text-[#38BDF8] transition-colors">
                        {app.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#9AA8BC] leading-relaxed">
                        {app.subtitle}
                      </p>
                    </div>
                  </Link>
                </TiltGlassCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <GlowingDivider />

      {/* G. PROJECT GALLERY PREVIEW */}
      <section className="relative py-22 lg:py-30 bg-[#05070B] overflow-hidden">
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
          <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-mono tracking-[0.22em] text-[#38BDF8] mb-3">
                VISUAL PORTFOLIO
              </p>
              <KineticHeading className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[#F4F7FB]">
                Project &amp; Facility <span className="text-[#38BDF8]">Gallery</span>
              </KineticHeading>
            </div>
            <Link
              to="/gallery"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-white/15 bg-white/[0.04] hover:border-[#38BDF8] hover:text-[#38BDF8] text-sm font-semibold text-[#F4F7FB] transition-colors whitespace-nowrap shrink-0"
            >
              <span>View Full Gallery</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {previewGallery.map((item, idx) => {
              const spanClass = idx === 0 || idx === 3 ? 'md:col-span-7' : 'md:col-span-5';
              return (
                <Reveal key={item.id} delay={idx * 0.05} className={spanClass}>
                  <TiltGlassCard maxTilt={4} className="group hover:border-[#38BDF8]/45">
                    <Link to="/gallery" className="block h-full">
                      <div className="relative aspect-[16/10] overflow-hidden bg-[#070B12]">
                        {item.image && (
                          <SafeImage
                            src={item.image}
                            alt={item.alt}
                            fallbackTitle={item.title}
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108"
                          />
                        )}
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/[0.15] to-transparent animate-glass-sheen"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#05070B]/90 via-[#05070B]/20 to-transparent flex flex-col justify-end p-6">
                          <p className="text-xs font-mono text-[#38BDF8] mb-1">
                            {item.primaryCategory}
                          </p>
                          <h3 className="text-lg sm:text-xl font-semibold text-[#F4F7FB] tracking-tight group-hover:text-white transition-colors">
                            {item.title}
                          </h3>
                        </div>
                      </div>
                    </Link>
                  </TiltGlassCard>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* H. CTA SECTION */}
      <CTASection />

      {/* LIVE 3D GLASS PRODUCT INSPECTOR MODAL */}
      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onRequestQuote={handleEnquire}
      />
    </main>
  );
}
