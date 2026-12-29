import { ArrowUpRight, Box } from 'lucide-react';
import type { GlassProduct } from '../data/products';
import { GlassSpecimenVisual } from './GlassSpecimenVisual';
import { TiltGlassCard } from './MotionPrimitives';
import { SafeImage } from './SafeImage';

interface ProductCardProps {
  product: GlassProduct;
  onViewDetails: (product: GlassProduct) => void;
  onEnquire: (product: GlassProduct) => void;
  showApplications?: boolean;
}

const CATEGORY_ACCENT: Record<string, { text: string; spotlight: string }> = {
  'Architectural Glass': {
    text: 'text-[#38BDF8]',
    spotlight: 'rgba(56, 189, 248, 0.16)',
  },
  'Decorative Glass': {
    text: 'text-[#F59E0B]',
    spotlight: 'rgba(245, 158, 11, 0.16)',
  },
  'Speciality Glass': {
    text: 'text-[#7DD3FC]',
    spotlight: 'rgba(125, 211, 252, 0.16)',
  },
};

export function ProductCard({
  product,
  onViewDetails,
  onEnquire,
  showApplications = true,
}: ProductCardProps) {
  const accent = CATEGORY_ACCENT[product.category] ?? CATEGORY_ACCENT['Architectural Glass'];

  return (
    <TiltGlassCard
      spotlightColor={accent.spotlight}
      maxTilt={6}
      className="group hover:border-white/20"
    >
      {/* Animated Glass Visual Frame */}
      <button
        type="button"
        onClick={() => onViewDetails(product)}
        className="relative aspect-[4/3] w-full overflow-hidden text-left block focus-visible:outline-none bg-[#060910] border-b border-white/[0.08]"
        aria-label={`Inspect ${product.name} in 3D`}
      >
        {product.image ? (
          <>
            <SafeImage
              src={product.image}
              alt={product.imageAlt || product.name}
              fallbackTitle={product.name}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#05070B]/70 via-transparent to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/[0.16] to-transparent animate-glass-sheen"
            />
          </>
        ) : (
          <div className="w-full h-full transition-transform duration-700 group-hover:scale-105">
            <GlassSpecimenVisual styleType={product.specimenStyle} title={product.name} />
          </div>
        )}

        {/* Subtle interactive 3D inspection cue on hover */}
        <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#05070B]/85 border border-white/15 text-[11px] font-mono text-[#F4F7FB] opacity-85 group-hover:opacity-100 group-hover:border-[#38BDF8]/60 transition-all">
          <Box className="w-3 h-3 text-[#38BDF8]" />
          <span>3D View</span>
        </span>
      </button>

      {/* Proper Editorial Typography */}
      <div className="p-6 flex-1 flex flex-col">
        <p className={`text-xs font-mono tracking-[0.14em] mb-2 ${accent.text}`}>
          {product.category}
        </p>

        <h3 className="text-xl font-semibold text-[#F4F7FB] tracking-tight mb-2.5 group-hover:text-white transition-colors">
          {product.name}
        </h3>

        <p className="text-sm leading-relaxed text-[#9AA8BC] mb-5 flex-1">
          {product.shortDescription}
        </p>

        {showApplications && product.applications.length > 0 && (
          <div className="pt-3.5 pb-5 border-t border-white/[0.08] text-xs text-[#9AA8BC]">
            <span className="font-semibold text-[#E2E8F0]">Applications: </span>
            <span>{product.applications.slice(0, 2).join(' · ')}</span>
          </div>
        )}

        <div className="flex items-center gap-2.5 pt-1">
          <button
            type="button"
            onClick={() => onViewDetails(product)}
            className="flex-1 inline-flex items-center justify-center px-4 py-2.5 rounded-xl border border-white/12 bg-white/[0.03] text-[#F4F7FB] text-xs font-semibold hover:border-[#38BDF8]/60 hover:text-[#38BDF8] transition-colors whitespace-nowrap shrink-0"
          >
            Inspect 3D
          </button>
          <button
            type="button"
            onClick={() => onEnquire(product)}
            className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#F4F7FB] text-[#05070B] text-xs font-semibold hover:bg-[#38BDF8] transition-colors whitespace-nowrap shrink-0"
          >
            <span>Enquire</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </TiltGlassCard>
  );
}
