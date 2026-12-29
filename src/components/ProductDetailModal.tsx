import { useEffect, useState } from 'react';
import { ArrowRight, Box, Check, Image as ImageIcon, Layers, MessageCircle, X } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/company';
import type { GlassProduct } from '../data/products';
import { isMultiLayerSpecimen, Product3DInspector } from './Product3DInspector';
import { SafeImage } from './SafeImage';

interface ProductDetailModalProps {
  product: GlassProduct | null;
  onClose: () => void;
  onRequestQuote: (product: GlassProduct) => void;
}

export function ProductDetailModal({
  product,
  onClose,
  onRequestQuote,
}: ProductDetailModalProps) {
  const [viewMode, setViewMode] = useState<'3d' | 'photo'>('3d');
  const [exploded, setExploded] = useState(false);

  useEffect(() => {
    setViewMode('3d');
    setExploded(false);
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [product, onClose]);

  if (!product) return null;

  const hasPhoto = Boolean(product.image);
  const multiLayer = isMultiLayerSpecimen(product.specimenStyle);
  const whatsappHref = buildWhatsAppUrl(
    `Hello KL Groups of Industries, I would like to enquire about ${product.name} (${product.category}). Please share availability and quotation details.`,
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#020408]/88"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl max-h-[92vh] overflow-y-auto rounded-2xl bg-[#0A0F1A] border border-white/12 shadow-[0_32px_90px_rgba(0,0,0,0.85)] text-[#F4F7FB]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="optical-rule h-px w-full" aria-hidden="true" />

        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="absolute top-4 right-4 z-20 w-10 h-10 rounded-xl bg-[#0D131F] border border-white/15 text-[#F4F7FB] flex items-center justify-center hover:border-[#38BDF8] hover:text-[#38BDF8] transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left: Interactive Live 3D Glass Slab Inspector (with optional Photo switcher) */}
          <div className="lg:col-span-6 bg-[#060910] min-h-[320px] lg:min-h-[520px] flex flex-col border-b lg:border-b-0 lg:border-r border-white/10">
            <div className="flex-1 relative min-h-[280px]">
              {viewMode === 'photo' && product.image ? (
                <SafeImage
                  src={product.image}
                  alt={product.imageAlt || product.name}
                  fallbackTitle={product.name}
                  className="w-full h-full object-cover"
                  loading="eager"
                />
              ) : (
                <Product3DInspector
                  styleType={product.specimenStyle}
                  title={product.name}
                  exploded={exploded}
                />
              )}
            </div>

            {/* Bottom 3D Inspector Bar (no backdrop-filter over WebGL) */}
            <div className="px-4 py-3 bg-[#090D16] border-t border-white/10 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setViewMode('3d')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    viewMode === '3d'
                      ? 'bg-[#38BDF8] text-[#05070B] font-semibold'
                      : 'text-[#9AA8BC] hover:text-white bg-white/[0.04]'
                  }`}
                >
                  <Box className="w-3.5 h-3.5" />
                  <span>3D Glass</span>
                </button>
                {hasPhoto && (
                  <button
                    type="button"
                    onClick={() => setViewMode('photo')}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      viewMode === 'photo'
                        ? 'bg-[#38BDF8] text-[#05070B] font-semibold'
                        : 'text-[#9AA8BC] hover:text-white bg-white/[0.04]'
                    }`}
                  >
                    <ImageIcon className="w-3.5 h-3.5" />
                    <span>Photo</span>
                  </button>
                )}
              </div>

              {viewMode === '3d' && multiLayer ? (
                <button
                  type="button"
                  onClick={() => setExploded((prev) => !prev)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    exploded
                      ? 'bg-[#F59E0B] text-[#05070B] font-semibold'
                      : 'bg-white/[0.05] text-[#9AA8BC] hover:text-white'
                  }`}
                >
                  <Layers className="w-3.5 h-3.5" />
                  <span>{exploded ? 'Assemble' : 'Explode Layers'}</span>
                </button>
              ) : (
                <span className="text-[11px] font-mono text-[#6E7E94]">
                  {viewMode === '3d' ? 'Drag to rotate glass' : 'Architectural reference'}
                </span>
              )}
            </div>
          </div>

          {/* Right: Structured Specifications & Actions */}
          <div className="lg:col-span-6 p-7 sm:p-9 flex flex-col justify-between bg-[#0A0F1A]">
            <div>
              <p className="text-xs font-mono tracking-[0.18em] text-[#38BDF8] mb-2">
                {product.category}
              </p>
              <h2
                id="product-modal-title"
                className="text-2xl sm:text-3xl font-semibold text-[#F4F7FB] tracking-tight mb-4 pr-8"
              >
                {product.name}
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-[#9AA8BC] mb-6">
                {product.fullDescription}
              </p>

              {/* Typical Applications */}
              <div className="mb-6">
                <h3 className="text-xs font-mono uppercase tracking-[0.16em] text-[#F59E0B] mb-3">
                  Typical Applications
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {product.applications.map((app) => (
                    <li key={app} className="flex items-start gap-2 text-sm text-[#E2E8F0]">
                      <Check className="w-4 h-4 text-[#38BDF8] mt-0.5 shrink-0" />
                      <span>{app}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Supply & Processing Notes */}
              {product.technicalNotes.length > 0 && (
                <div className="pt-5 border-t border-white/[0.08] mb-7">
                  <h3 className="text-xs font-mono uppercase tracking-[0.16em] text-[#7DD3FC] mb-2.5">
                    Specification &amp; Supply Notes
                  </h3>
                  <ul className="space-y-2 text-xs leading-relaxed text-[#9AA8BC]">
                    {product.technicalNotes.map((note) => (
                      <li key={note}>· {note}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-5 border-t border-white/[0.08]">
              <button
                type="button"
                onClick={() => onRequestQuote(product)}
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#F4F7FB] hover:bg-[#38BDF8] text-[#05070B] text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
              >
                <span>Enquire About This Product</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-white/15 bg-white/[0.04] text-[#F4F7FB] text-sm font-semibold hover:border-[#38BDF8] hover:text-[#38BDF8] transition-colors whitespace-nowrap shrink-0"
              >
                <MessageCircle className="w-4 h-4 text-[#38BDF8]" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
