import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';
import { ContactForm } from '../components/ContactForm';
import { KineticHeading, KineticPageHero } from '../components/MotionPrimitives';
import { PageSEO } from '../components/PageSEO';
import { ProductCard } from '../components/ProductCard';
import { ProductDetailModal } from '../components/ProductDetailModal';
import { ProductFilter, type CategoryFilterValue } from '../components/ProductFilter';
import { GlowingDivider, Reveal } from '../components/RevealSection';
import { buildWhatsAppUrl } from '../data/company';
import { PRODUCT_CATEGORIES, PRODUCTS, type GlassProduct } from '../data/products';

export function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCatParam = searchParams.get('category');
  const validInitialCat: CategoryFilterValue = PRODUCT_CATEGORIES.includes(
    initialCatParam as (typeof PRODUCT_CATEGORIES)[number],
  )
    ? (initialCatParam as CategoryFilterValue)
    : 'All';

  const [selectedCategory, setSelectedCategory] = useState<CategoryFilterValue>(validInitialCat);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeProduct, setActiveProduct] = useState<GlassProduct | null>(null);
  const [quotationProduct, setQuotationProduct] = useState('');

  useEffect(() => {
    const param = searchParams.get('category');
    if (
      param &&
      PRODUCT_CATEGORIES.includes(param as (typeof PRODUCT_CATEGORIES)[number]) &&
      param !== selectedCategory
    ) {
      setSelectedCategory(param as CategoryFilterValue);
    }
  }, [searchParams, selectedCategory]);

  const handleCategoryChange = (category: CategoryFilterValue) => {
    setSelectedCategory(category);
    if (category === 'All') {
      searchParams.delete('category');
    } else {
      searchParams.set('category', category);
    }
    setSearchParams(searchParams, { replace: true });
  };

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PRODUCTS.filter((product) => {
      const matchesCategory =
        selectedCategory === 'All' || product.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!q) return true;
      return (
        product.name.toLowerCase().includes(q) ||
        product.category.toLowerCase().includes(q) ||
        product.shortDescription.toLowerCase().includes(q) ||
        product.applications.some((app) => app.toLowerCase().includes(q))
      );
    });
  }, [selectedCategory, searchQuery]);

  const handleOpenQuotation = (product: GlassProduct) => {
    setActiveProduct(null);
    setQuotationProduct(product.name);
    const el = document.getElementById('request-quotation-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const whatsappCatalogueUrl = buildWhatsAppUrl(
    'Hello KL Groups of Industries, I am reviewing your Glass Product Catalogue and would like to enquire about availability and quotation.',
  );

  return (
    <main className="pt-16 lg:pt-[72px] bg-[#05070B] text-[#F4F7FB]">
      <PageSEO
        title="Products & Solutions | KL Groups of Industries Glass Catalogue"
        description="Explore Architectural Glass, Decorative Glass, and Speciality Glass solutions from KL Groups of Industries. Inspect every glass in 3D, filter categories, and request a quotation."
        path="/products"
      />

      <KineticPageHero
        kicker="PRODUCTS & 3D GLASS SOLUTIONS"
        title={
          <>
            Interactive Glass <span className="text-[#38BDF8]">Catalogue</span>
          </>
        }
        description="Explore our architectural, decorative, and speciality glass categories. Click any product to inspect it as an interactive 3D glass slab or request a tailored quotation."
        actions={
          <>
            <a
              href={whatsappCatalogueUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#F4F7FB] hover:bg-[#38BDF8] text-[#05070B] text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp Enquiry</span>
            </a>
            <a
              href="#request-quotation-section"
              className="inline-flex items-center justify-center px-6 py-3.5 rounded-xl border border-white/15 bg-white/[0.04] hover:border-[#F59E0B] hover:text-[#FBBF24] text-[#F4F7FB] text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
            >
              Request Quotation
            </a>
          </>
        }
      />

      {/* Catalogue Filter & 3D-Tilt Animated Glass Cards */}
      <section className="relative py-16 lg:py-22 bg-[#05070B] overflow-hidden">
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
          <div className="mb-8 rounded-2xl bg-[#0B101A] border border-white/10 px-5 py-4 text-xs sm:text-sm text-[#9AA8BC]">
            <strong className="font-semibold text-[#38BDF8]">Catalogue Scope Note:</strong>{' '}
            Categories below represent our editable architectural, decorative, and speciality glass
            portfolio. Select <span className="text-[#F4F7FB] font-medium">Inspect 3D</span> on any
            item to rotate its physical glass profile, or contact our team to confirm stock and lead
            times.
          </div>

          <ProductFilter
            selectedCategory={selectedCategory}
            onCategoryChange={handleCategoryChange}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            totalCount={PRODUCTS.length}
            filteredCount={filteredProducts.length}
          />

          {filteredProducts.length === 0 ? (
            <div className="mt-12 rounded-2xl obsidian-glass p-12 text-center">
              <h2 className="text-lg font-semibold text-[#F4F7FB] mb-2">
                No Matching Glass Products Found
              </h2>
              <p className="text-sm text-[#9AA8BC] mb-6">
                Try adjusting your search keywords or reset category filters to browse all glass
                solutions.
              </p>
              <button
                type="button"
                onClick={() => {
                  handleCategoryChange('All');
                  setSearchQuery('');
                }}
                className="px-6 py-3 rounded-xl bg-[#F4F7FB] hover:bg-[#38BDF8] text-[#05070B] text-sm font-semibold transition-colors"
              >
                Show All Products
              </button>
            </div>
          ) : (
            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onViewDetails={setActiveProduct}
                  onEnquire={handleOpenQuotation}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      <GlowingDivider />

      {/* Request Quotation Section */}
      <section
        id="request-quotation-section"
        className="relative py-20 lg:py-26 bg-[#080C14] overflow-hidden scroll-mt-20"
      >
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <Reveal className="lg:col-span-5">
              <p className="text-xs font-mono tracking-[0.22em] text-[#F59E0B] mb-3">
                DIRECT QUOTATION
              </p>
              <KineticHeading className="text-3xl sm:text-4xl font-semibold text-[#F4F7FB] tracking-tight mb-4">
                Request a <span className="text-[#38BDF8]">Product Quotation</span>
              </KineticHeading>
              <p className="text-base text-[#9AA8BC] leading-relaxed mb-6">
                Share the glass category, approximate dimensions or square footage, and project
                requirements. Our sales and manufacturing desk will prepare tailored guidance on
                supply and processing options.
              </p>
              <div className="rounded-2xl obsidian-glass p-6 space-y-3">
                <h3 className="text-sm font-semibold text-[#F4F7FB]">Prefer Quick Messaging?</h3>
                <p className="text-xs sm:text-sm text-[#9AA8BC] leading-relaxed">
                  Reach out directly via WhatsApp with your product name and estimated quantity for
                  fast assistance.
                </p>
                <a
                  href={buildWhatsAppUrl(
                    quotationProduct
                      ? `Hello KL Groups of Industries, I would like a quotation for ${quotationProduct}.`
                      : 'Hello KL Groups of Industries, I would like to request a glass quotation.',
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#38BDF8] hover:text-white transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-7 rounded-3xl obsidian-glass p-7 sm:p-10">
              <ContactForm
                initialProduct={quotationProduct}
                initialEnquiryType="Glass Product Purchase"
              />
            </Reveal>
          </div>
        </div>
      </section>

      <ProductDetailModal
        product={activeProduct}
        onClose={() => setActiveProduct(null)}
        onRequestQuote={handleOpenQuotation}
      />
    </main>
  );
}
