import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Check,
  Compass,
  Cpu,
  Eye,
  Layers,
  ShieldCheck,
  Target,
} from 'lucide-react';
import { CTASection } from '../components/CTASection';
import { Manufacturing3DScene } from '../components/Manufacturing3DScene';
import { KineticHeading, KineticPageHero, TiltGlassCard } from '../components/MotionPrimitives';
import { PageSEO } from '../components/PageSEO';
import { GlowingDivider, Reveal } from '../components/RevealSection';
import { SafeImage } from '../components/SafeImage';
import { BRAND_ASSETS } from '../data/company';

const WORKFLOW_STEPS = [
  {
    step: '01',
    title: 'Customer Requirement',
    detail:
      'Understanding architectural drawings, glass type preferences, dimensional schedules, and delivery timelines.',
    accent: 'text-[#38BDF8]',
  },
  {
    step: '02',
    title: 'Product Selection / Manufacturing',
    detail:
      'Aligning stock glass sourcing or custom cutting, edge polishing, and processing to project specifications.',
    accent: 'text-[#F59E0B]',
  },
  {
    step: '03',
    title: 'Quality Inspection',
    detail:
      'Visual clarity checks, dimensional accuracy review, and edge-integrity inspection before staging.',
    accent: 'text-[#38BDF8]',
  },
  {
    step: '04',
    title: 'Supply & Delivery',
    detail:
      'Protective packaging and coordinated dispatch for residential, commercial, and bulk contractor orders.',
    accent: 'text-[#F59E0B]',
  },
];

export function About() {
  return (
    <main className="pt-16 lg:pt-[72px] bg-[#05070B] text-[#F4F7FB]">
      <PageSEO
        title="About Us | KL Groups of Industries — Glass Manufacturing & Trading"
        description="Discover KL Groups of Industries: our glass manufacturing division, glass trading capabilities, vision, mission, and quality commitment."
        path="/about"
      />

      <KineticPageHero
        kicker="ABOUT KL GROUPS OF INDUSTRIES"
        title={
          <>
            Building Excellence Through{' '}
            <span className="text-[#38BDF8]">Glass Innovation</span>
          </>
        }
        description="A dedicated destination combining glass manufacturing, trading, supply, and customized architectural glass solutions for modern spaces."
      />

      {/* A. Company Overview & B. Who We Are */}
      <section className="relative py-20 lg:py-28 bg-[#05070B] overflow-hidden">
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <Reveal className="lg:col-span-7 space-y-6">
              <TiltGlassCard maxTilt={4} className="p-8 sm:p-10">
                <p className="text-xs font-mono tracking-[0.2em] text-[#38BDF8] mb-3">
                  COMPANY OVERVIEW
                </p>
                <h2 className="text-2xl sm:text-3xl font-semibold text-[#F4F7FB] tracking-tight mb-4">
                  Uniting Industrial Glass Expertise with{' '}
                  <span className="text-[#38BDF8]">Dependable Trade Supply</span>
                </h2>
                <p className="text-base text-[#9AA8BC] leading-relaxed">
                  KL Groups of Industries operates as a specialized glass manufacturing and trading
                  enterprise positioned to address diverse architectural, interior, residential, and
                  industrial glazing requirements.
                </p>
              </TiltGlassCard>

              <TiltGlassCard
                maxTilt={4}
                spotlightColor="rgba(245, 158, 11, 0.14)"
                className="p-8 sm:p-10"
              >
                <p className="text-xs font-mono tracking-[0.2em] text-[#F59E0B] mb-3">
                  WHO WE ARE
                </p>
                <h3 className="text-2xl font-semibold text-[#F4F7FB] tracking-tight mb-4">
                  Two Complementary Business Divisions
                </h3>
                <p className="text-base text-[#9AA8BC] leading-relaxed mb-4">
                  Our organization is structured around two complementary business divisions:{' '}
                  <strong className="font-semibold text-[#F4F7FB]">Glass Manufacturing</strong> and{' '}
                  <strong className="font-semibold text-[#F4F7FB]">
                    Glass Trading &amp; Sales
                  </strong>
                  . By integrating production capabilities with structured product sourcing and
                  distribution, we help clients simplify glass procurement from concept to site
                  delivery.
                </p>
                <p className="text-base text-[#9AA8BC] leading-relaxed">
                  Whether a project calls for customized processed panels or dependable wholesale
                  sheet supply, our team focuses on clarity, dimensional accuracy, and responsive
                  coordination.
                </p>
              </TiltGlassCard>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-5">
              <TiltGlassCard maxTilt={6} className="overflow-hidden">
                <div className="optical-rule h-px w-full" aria-hidden="true" />
                <div className="p-8 sm:p-10 text-center">
                  <div className="w-full max-w-[260px] mx-auto bg-white/95 rounded-2xl p-5 mb-6">
                    <img
                      src={BRAND_ASSETS.logo}
                      alt="KL Groups of Industries official brand emblem"
                      className="w-full h-auto object-contain"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <h3 className="text-xl font-semibold text-[#F4F7FB] mb-2">
                    KL GROUPS OF INDUSTRIES
                  </h3>
                  <p className="text-xs font-mono tracking-wide text-[#38BDF8]">
                    Glass Manufacturing · Glass Trading · Customized Glass Solutions
                  </p>
                </div>
              </TiltGlassCard>
            </Reveal>
          </div>
        </div>
      </section>

      <GlowingDivider />

      {/* C. Glass Manufacturing Division with Live Interactive 3D Production Line */}
      <section
        id="manufacturing"
        className="relative py-20 lg:py-28 bg-[#080C14] overflow-hidden scroll-mt-20"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 architectural-grid opacity-45"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
          <Reveal className="max-w-3xl mb-10">
            <p className="text-xs font-mono tracking-[0.22em] text-[#F59E0B] mb-3">
              DIVISION 01 · INDUSTRIAL PRECISION
            </p>
            <KineticHeading className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#F4F7FB] tracking-tight mb-4">
              Glass <span className="text-[#38BDF8]">Manufacturing Division</span>
            </KineticHeading>
            <p className="text-base text-[#9AA8BC] leading-relaxed">
              Our manufacturing division centers on disciplined flat glass fabrication, modern
              processing workflows, and project-ready customization to address structural,
              decorative, and functional glass demands.
            </p>
          </Reveal>

          {/* Interactive 3D Factory Line Showcase */}
          <Reveal direction="scale" className="mb-12">
            <Manufacturing3DScene />
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <Reveal className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="group relative aspect-[4/3] rounded-2xl overflow-hidden border border-white/10 bg-[#060910]">
                <SafeImage
                  src={BRAND_ASSETS.manufacturingFacility}
                  alt="KL Groups glass manufacturing facility production line"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/[0.14] to-transparent animate-glass-sheen"
                />
              </div>
              <div className="group relative aspect-[4/3] rounded-2xl overflow-hidden border border-white/10 bg-[#060910]">
                <SafeImage
                  src={BRAND_ASSETS.processingMachinery}
                  alt="Precision glass cutting and CNC edge polishing machinery"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/[0.14] to-transparent animate-glass-sheen"
                />
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                {
                  icon: Cpu,
                  title: 'Manufacturing Process',
                  desc: 'Structured production workflows built around clean handling, flatness, and consistent finish.',
                  color: 'text-[#38BDF8]',
                },
                {
                  icon: Layers,
                  title: 'Glass Processing Capabilities',
                  desc: 'Precision cutting, edge polishing, beveling, drilling, and value-added finishing options.',
                  color: 'text-[#F59E0B]',
                },
                {
                  icon: Compass,
                  title: 'Customized Production',
                  desc: 'Tailored dimensions, architectural cutouts, and glass configurations prepared to order.',
                  color: 'text-[#38BDF8]',
                },
                {
                  icon: ShieldCheck,
                  title: 'Quality Inspection',
                  desc: 'Careful checks for surface clarity, accurate sizing, and clean edges prior to dispatch.',
                  color: 'text-[#F59E0B]',
                },
              ].map((cap) => {
                const Icon = cap.icon;
                return (
                  <TiltGlassCard key={cap.title} maxTilt={5} className="p-5">
                    <Icon className={`w-5 h-5 mb-3 ${cap.color}`} />
                    <h3 className="text-sm font-semibold text-[#F4F7FB] mb-1.5">{cap.title}</h3>
                    <p className="text-xs sm:text-sm text-[#9AA8BC] leading-relaxed">{cap.desc}</p>
                  </TiltGlassCard>
                );
              })}
            </Reveal>
          </div>
        </div>
      </section>

      <GlowingDivider />

      {/* D. Glass Trading Division */}
      <section
        id="trading"
        className="relative py-20 lg:py-28 bg-[#05070B] overflow-hidden scroll-mt-20"
      >
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            <Reveal className="lg:col-span-6 flex flex-col justify-center order-2 lg:order-1">
              <p className="text-xs font-mono tracking-[0.22em] text-[#F59E0B] mb-3">
                DIVISION 02 · SUPPLY &amp; WHOLESALE
              </p>
              <KineticHeading className="text-3xl sm:text-4xl font-semibold text-[#F4F7FB] tracking-tight mb-5">
                Glass <span className="text-[#F59E0B]">Trading Division</span>
              </KineticHeading>
              <p className="text-base text-[#9AA8BC] leading-relaxed mb-7">
                Through our trading and sales division, we bridge product diversity with responsive
                availability—serving retail buyers, glaziers, interior fit-out specialists, and
                large-scale commercial projects.
              </p>

              <ul className="space-y-3.5 mb-8">
                {[
                  {
                    title: 'Product Sourcing',
                    desc: 'Curated sourcing across architectural, decorative, and speciality glass grades.',
                  },
                  {
                    title: 'Comprehensive Product Range',
                    desc: 'Clear float, tinted, reflective, toughened, laminated, frosted, mirror, and custom glass options.',
                  },
                  {
                    title: 'Wholesale Supply',
                    desc: 'Organized warehouse staging and sheet handling tailored for trade partners and dealers.',
                  },
                  {
                    title: 'Bulk Customer Enquiries',
                    desc: 'Dedicated quotation and dispatch coordination for multi-floor projects and recurring orders.',
                  },
                ].map((item) => (
                  <li
                    key={item.title}
                    className="flex items-start gap-3 rounded-2xl bg-[#0B101A] border border-white/[0.08] p-4"
                  >
                    <Check className="w-5 h-5 text-[#F59E0B] mt-0.5 shrink-0" />
                    <div>
                      <h3 className="text-sm font-semibold text-[#F4F7FB]">{item.title}</h3>
                      <p className="text-sm text-[#9AA8BC]">{item.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>

              <div>
                <Link
                  to="/products"
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl bg-[#F4F7FB] hover:bg-[#38BDF8] text-[#05070B] text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Browse Product Catalogue</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </Reveal>

            <Reveal delay={0.1} direction="scale" className="lg:col-span-6 order-1 lg:order-2">
              <div className="group h-full min-h-[340px] lg:min-h-[480px] rounded-2xl overflow-hidden border border-white/10 bg-[#0A0F1A] relative">
                <SafeImage
                  src={BRAND_ASSETS.warehouseSheets}
                  alt="Organized glass trading warehouse with architectural sheet inventory"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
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

      {/* E. Vision, F. Mission & G. Quality Commitment */}
      <section className="relative py-20 lg:py-28 bg-[#080C14] overflow-hidden">
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
            <Reveal>
              <TiltGlassCard maxTilt={5} className="p-8">
                <div className="w-11 h-11 rounded-xl bg-white/[0.04] border border-white/10 text-[#38BDF8] flex items-center justify-center mb-5">
                  <Eye className="w-5 h-5" />
                </div>
                <p className="text-xs font-mono tracking-[0.18em] text-[#38BDF8] mb-2">OUR VISION</p>
                <h2 className="text-2xl font-semibold text-[#F4F7FB] mb-4">
                  Shaping Trust in Glass
                </h2>
                <p className="text-sm sm:text-base leading-relaxed text-[#9AA8BC]">
                  &ldquo;To become a trusted name in glass manufacturing and trading through
                  quality, innovation and customer satisfaction.&rdquo;
                </p>
              </TiltGlassCard>
            </Reveal>

            <Reveal delay={0.08}>
              <TiltGlassCard
                maxTilt={5}
                spotlightColor="rgba(245, 158, 11, 0.14)"
                className="p-8"
              >
                <div className="w-11 h-11 rounded-xl bg-white/[0.04] border border-white/10 text-[#F59E0B] flex items-center justify-center mb-5">
                  <Target className="w-5 h-5" />
                </div>
                <p className="text-xs font-mono tracking-[0.18em] text-[#F59E0B] mb-2">
                  OUR MISSION
                </p>
                <h2 className="text-2xl font-semibold text-[#F4F7FB] mb-4">
                  Dependable Glass Delivery
                </h2>
                <p className="text-sm sm:text-base leading-relaxed text-[#9AA8BC]">
                  &ldquo;To deliver dependable glass solutions through manufacturing expertise,
                  product variety and customer-focused service.&rdquo;
                </p>
              </TiltGlassCard>
            </Reveal>

            <Reveal delay={0.16}>
              <TiltGlassCard maxTilt={5} className="p-8">
                <div className="w-11 h-11 rounded-xl bg-white/[0.04] border border-white/10 text-[#7DD3FC] flex items-center justify-center mb-5">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <p className="text-xs font-mono tracking-[0.18em] text-[#7DD3FC] mb-2">
                  QUALITY COMMITMENT
                </p>
                <h2 className="text-2xl font-semibold text-[#F4F7FB] mb-4">
                  Precision &amp; Safe Handling
                </h2>
                <p className="text-sm sm:text-base leading-relaxed text-[#9AA8BC]">
                  Glass demands attentive handling at every touchpoint. We emphasize optical
                  clarity, clean edge work, accurate measurement verification, and protective
                  transit practices so every delivery supports long-term customer satisfaction.
                </p>
              </TiltGlassCard>
            </Reveal>
          </div>
        </div>
      </section>

      <GlowingDivider />

      {/* H. Illustrative Business Workflow */}
      <section className="relative py-20 lg:py-28 bg-[#05070B] overflow-hidden">
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
          <Reveal className="max-w-2xl mb-14">
            <p className="text-xs font-mono tracking-[0.22em] text-[#38BDF8] mb-3">
              ILLUSTRATIVE BUSINESS WORKFLOW
            </p>
            <KineticHeading className="text-3xl sm:text-4xl font-semibold text-[#F4F7FB] tracking-tight mb-4">
              How an Architectural <span className="text-[#38BDF8]">Glass Order Progresses</span>
            </KineticHeading>
            <p className="text-sm sm:text-base text-[#9AA8BC] leading-relaxed">
              An illustrative overview of the typical journey from initial requirement consultation
              to delivery. Specific steps and timelines are confirmed per project order.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {WORKFLOW_STEPS.map((item, idx) => (
              <Reveal key={item.step} delay={idx * 0.06}>
                <TiltGlassCard maxTilt={5} className="p-7">
                  <div className="flex items-center justify-between mb-5">
                    <span className={`font-mono text-xs font-semibold tabular-nums ${item.accent}`}>
                      Step {item.step}
                    </span>
                    {idx < WORKFLOW_STEPS.length - 1 && (
                      <ArrowRight
                        className="hidden lg:block w-4 h-4 text-white/30"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                  <h3 className="text-lg font-semibold text-[#F4F7FB] tracking-tight mb-2.5">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#9AA8BC] leading-relaxed">{item.detail}</p>
                </TiltGlassCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        heading="Partner with KL Groups of Industries"
        description="Speak with our manufacturing and trading team to align specifications for your upcoming build."
      />
    </main>
  );
}
