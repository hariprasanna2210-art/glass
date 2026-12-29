import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

interface CTASectionProps {
  heading?: string;
  description?: string;
  buttonLabel?: string;
  buttonTo?: string;
}

export function CTASection({
  heading = "Let's Build Something Extraordinary with Glass",
  description = 'Talk to our manufacturing and trading team about your next architectural or commercial glass requirement.',
  buttonLabel = 'Request a Quote',
  buttonTo = '/contact',
}: CTASectionProps) {
  return (
    <section className="py-20 lg:py-24 bg-[#05070B] border-t border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl obsidian-glass px-8 py-14 sm:px-14 sm:py-16 lg:px-20 lg:py-18">
          <div aria-hidden="true" className="absolute top-0 inset-x-0 h-px optical-rule" />

          {/* Animated floating translucent architectural glass planes */}
          <motion.div
            aria-hidden="true"
            animate={{ y: [0, -12, 0], rotate: [10, 14, 10] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute -top-12 -right-8 w-56 h-56 rounded-3xl border border-[#38BDF8]/25 bg-gradient-to-br from-[#38BDF8]/12 to-transparent"
          />
          <motion.div
            aria-hidden="true"
            animate={{ y: [0, 12, 0], rotate: [-12, -16, -12] }}
            transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute -bottom-16 right-28 w-44 h-44 rounded-3xl border border-[#F59E0B]/25 bg-gradient-to-tr from-[#F59E0B]/10 to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-transparent via-white/[0.05] to-transparent animate-glass-sheen"
          />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
            <div className="max-w-2xl">
              <p className="text-xs font-mono tracking-[0.2em] text-[#38BDF8] mb-3">
                KL GROUPS OF INDUSTRIES
              </p>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#F4F7FB] mb-3 leading-[1.12]">
                {heading}
              </h2>
              <p className="text-base sm:text-lg text-[#9AA8BC] leading-relaxed">{description}</p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                to={buttonTo}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl bg-[#F4F7FB] text-[#05070B] text-sm font-semibold hover:bg-[#38BDF8] transition-colors whitespace-nowrap shrink-0"
              >
                <span>{buttonLabel}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/products"
                className="inline-flex items-center justify-center px-6 py-3.5 rounded-xl border border-white/15 bg-white/[0.04] text-[#F4F7FB] text-sm font-semibold hover:border-[#F59E0B] hover:text-[#FBBF24] transition-colors whitespace-nowrap shrink-0"
              >
                Browse Glass
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
