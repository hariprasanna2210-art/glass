import { useSearchParams } from 'react-router-dom';
import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { ContactForm, ENQUIRY_TYPES, type EnquiryType } from '../components/ContactForm';
import { KineticPageHero, TiltGlassCard } from '../components/MotionPrimitives';
import { PageSEO } from '../components/PageSEO';
import { Reveal } from '../components/RevealSection';
import { buildMailtoUrl, buildWhatsAppUrl, COMPANY_INFO } from '../data/company';

export function Contact() {
  const [searchParams] = useSearchParams();
  const initialProduct = searchParams.get('product') || '';
  const typeParam = searchParams.get('type') as EnquiryType | null;
  const initialEnquiryType: EnquiryType =
    typeParam && ENQUIRY_TYPES.includes(typeParam)
      ? typeParam
      : initialProduct
        ? 'Glass Product Purchase'
        : 'Manufacturing Enquiry';

  const whatsappDirect = buildWhatsAppUrl(
    initialProduct
      ? `Hello KL Groups of Industries, I would like to enquire about ${initialProduct}.`
      : 'Hello KL Groups of Industries, I would like to discuss a glass requirement.',
  );

  const emailDirect = buildMailtoUrl(
    initialProduct
      ? `Enquiry regarding ${initialProduct} — KL Groups of Industries`
      : 'Business Enquiry — KL Groups of Industries',
    'Hello KL Groups of Industries Team,\n\nI would like to enquire about:\n',
  );

  return (
    <main className="pt-16 lg:pt-[72px] bg-[#05070B] text-[#F4F7FB]">
      <PageSEO
        title="Contact Us | KL Groups of Industries — Request a Glass Quotation"
        description="Contact KL Groups of Industries for glass manufacturing enquiries, product purchases, wholesale bulk orders, and customized architectural glass requirements."
        path="/contact"
      />

      <KineticPageHero
        kicker="CONTACT & BUSINESS ENQUIRIES"
        title={
          <>
            Let&rsquo;s Discuss Your <span className="text-[#38BDF8]">Glass Requirement</span>
          </>
        }
        description="Connect with KL Groups of Industries for manufacturing consultations, wholesale and retail glass purchases, bulk supply schedules, or customized architectural glazing."
      />

      <section className="relative py-16 lg:py-24 bg-[#05070B] overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-20 -left-24 w-96 h-96 rounded-full bg-[#38BDF8]/8 blur-[130px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-16 -right-24 w-96 h-96 rounded-full bg-[#F59E0B]/8 blur-[130px]"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
          {/* 4 3D-Tilt Obsidian Contact Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-14">
            <Reveal>
              <TiltGlassCard maxTilt={5} className="p-6">
                <div className="w-11 h-11 rounded-xl bg-white/[0.04] border border-white/10 text-[#38BDF8] flex items-center justify-center mb-4">
                  <MapPin className="w-5 h-5" />
                </div>
                <h2 className="text-sm font-semibold text-[#F4F7FB] mb-1.5">Company Address</h2>
                <p className="text-sm text-[#9AA8BC] leading-relaxed">{COMPANY_INFO.address}</p>
              </TiltGlassCard>
            </Reveal>

            <Reveal delay={0.05}>
              <TiltGlassCard
                maxTilt={5}
                spotlightColor="rgba(245, 158, 11, 0.14)"
                className="p-6"
              >
                <div className="w-11 h-11 rounded-xl bg-white/[0.04] border border-white/10 text-[#F59E0B] flex items-center justify-center mb-4">
                  <Phone className="w-5 h-5" />
                </div>
                <h2 className="text-sm font-semibold text-[#F4F7FB] mb-1.5">Phone Number</h2>
                <p className="text-sm text-[#9AA8BC] leading-relaxed">{COMPANY_INFO.phone}</p>
              </TiltGlassCard>
            </Reveal>

            <Reveal delay={0.1}>
              <TiltGlassCard maxTilt={5} className="p-6">
                <div className="w-11 h-11 rounded-xl bg-white/[0.04] border border-white/10 text-[#38BDF8] flex items-center justify-center mb-4">
                  <Mail className="w-5 h-5" />
                </div>
                <h2 className="text-sm font-semibold text-[#F4F7FB] mb-1.5">Business Email</h2>
                <a
                  href={emailDirect}
                  className="text-sm font-medium text-[#38BDF8] hover:text-white transition-colors break-all"
                >
                  {COMPANY_INFO.email}
                </a>
              </TiltGlassCard>
            </Reveal>

            <Reveal delay={0.15}>
              <TiltGlassCard
                maxTilt={5}
                spotlightColor="rgba(245, 158, 11, 0.14)"
                className="p-6"
              >
                <div className="w-11 h-11 rounded-xl bg-white/[0.04] border border-white/10 text-[#F59E0B] flex items-center justify-center mb-4">
                  <Clock className="w-5 h-5" />
                </div>
                <h2 className="text-sm font-semibold text-[#F4F7FB] mb-1.5">Business Hours</h2>
                <p className="text-sm text-[#9AA8BC] leading-relaxed">
                  {COMPANY_INFO.businessHours}
                </p>
              </TiltGlassCard>
            </Reveal>
          </div>

          {/* Two-column Obsidian Enquiry Form & Direct Channels */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <Reveal className="lg:col-span-8 rounded-3xl obsidian-glass p-7 sm:p-10">
              <div className="mb-7 pb-5 border-b border-white/[0.08]">
                <p className="text-xs font-mono tracking-[0.18em] text-[#38BDF8] mb-1.5">
                  PROJECT &amp; TRADE ENQUIRY
                </p>
                <h2 className="text-2xl sm:text-3xl font-semibold text-[#F4F7FB] tracking-tight mb-2">
                  Send a Business Enquiry
                </h2>
                <p className="text-sm text-[#9AA8BC]">
                  Complete the fields below so our manufacturing and trading team can respond with
                  accurate glass options and quotations.
                </p>
              </div>
              <ContactForm
                initialProduct={initialProduct}
                initialEnquiryType={initialEnquiryType}
              />
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-4 space-y-6">
              {/* Direct Channels Card */}
              <div className="rounded-3xl obsidian-glass overflow-hidden">
                <div className="optical-rule h-px w-full" aria-hidden="true" />
                <div className="p-7 space-y-5">
                  <div>
                    <p className="text-xs font-mono tracking-[0.18em] text-[#38BDF8] mb-1.5">
                      DIRECT CHANNELS
                    </p>
                    <h3 className="text-xl font-semibold text-[#F4F7FB] mb-2">
                      {COMPANY_INFO.name}
                    </h3>
                    <p className="text-sm text-[#9AA8BC] leading-relaxed">
                      Need immediate assistance with glass sheet sizes, bulk trade orders, or custom
                      processing specifications?
                    </p>
                  </div>

                  <div className="flex flex-col gap-3">
                    <a
                      href={whatsappDirect}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#F4F7FB] hover:bg-[#38BDF8] text-[#05070B] text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>WhatsApp Enquiry</span>
                    </a>
                    <a
                      href={emailDirect}
                      className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl border border-white/15 bg-white/[0.04] text-[#F4F7FB] hover:border-[#F59E0B] hover:text-[#FBBF24] text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
                    >
                      <Mail className="w-4 h-4 text-[#F59E0B]" />
                      <span>Send Direct Email</span>
                    </a>
                  </div>
                </div>
              </div>

              {/* Dark Architectural Grid Google Maps Embed Placeholder */}
              <div className="rounded-3xl obsidian-glass overflow-hidden">
                <div className="relative h-64 bg-[#070B12] p-6 flex flex-col items-center justify-center text-center">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 architectural-grid opacity-90"
                  />
                  <div className="relative z-10 max-w-xs">
                    <div className="w-12 h-12 rounded-2xl bg-[#38BDF8]/15 border border-[#38BDF8]/40 text-[#38BDF8] flex items-center justify-center mx-auto mb-3">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <h3 className="text-sm font-semibold text-[#F4F7FB] mb-1">
                      Google Maps Location Placeholder
                    </h3>
                    <p className="text-xs text-[#9AA8BC] leading-relaxed">
                      Embed your verified Google Maps iframe URL or coordinates for{' '}
                      <span className="font-semibold text-[#F4F7FB]">{COMPANY_INFO.name}</span> once
                      the facility address is configured.
                    </p>
                  </div>
                </div>
                <div className="px-5 py-3.5 border-t border-white/[0.08] flex items-center justify-between text-xs text-[#9AA8BC]">
                  <span>Location: {COMPANY_INFO.address}</span>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </main>
  );
}
