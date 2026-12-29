import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { BRAND_ASSETS } from '../data/company';

const NAV_ITEMS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/products', label: 'Products' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/contact', label: 'Contact Us' },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 18);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const solidHeader = scrolled || mobileOpen;

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-200 ${
        solidHeader
          ? 'bg-[#04060A]/96 border-b border-white/[0.1]'
          : 'bg-[#04060A]/45 border-b border-white/[0.06]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 h-16 lg:h-[72px] flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <Link
          to="/"
          className="flex items-center gap-3 whitespace-nowrap shrink-0"
          aria-label="KL Groups of Industries Home"
        >
          <span className="w-9 h-9 rounded-lg bg-white/95 border border-white/20 flex items-center justify-center overflow-hidden p-0.5 shrink-0">
            <img
              src={BRAND_ASSETS.logo}
              alt="KL Groups of Industries monogram logo"
              className="w-full h-full object-contain"
              referrerPolicy="no-referrer"
            />
          </span>
          <span className="font-display text-sm sm:text-base font-semibold tracking-[0.04em] text-[#F4F7FB] whitespace-nowrap shrink-0">
            KL GROUPS OF INDUSTRIES
          </span>
        </Link>

        {/* Zone 2: Clean Single-Line Nav Links with Kinetic Active Indicator */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-7">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `relative py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                  isActive ? 'text-[#F4F7FB]' : 'text-[#9AA8BC] hover:text-[#F4F7FB]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span>{item.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      aria-hidden="true"
                      className="absolute left-0 right-0 bottom-0 h-[2px] rounded-full bg-[#38BDF8]"
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Drawer Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            to="/contact"
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-[#F4F7FB] text-[#05070B] text-xs font-semibold hover:bg-[#38BDF8] transition-colors whitespace-nowrap shrink-0"
          >
            Get a Quote
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl border border-white/15 bg-[#0D131F] text-[#F4F7FB] hover:border-[#38BDF8] transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation-drawer"
          className="lg:hidden bg-[#070B12] border-t border-white/10"
        >
          <nav
            aria-label="Mobile Navigation"
            className="max-w-7xl mx-auto px-6 py-4 flex flex-col gap-1"
          >
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#38BDF8]/12 text-[#38BDF8]'
                      : 'text-[#9AA8BC] hover:bg-white/[0.05] hover:text-[#F4F7FB]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <div className="pt-3 mt-2 border-t border-white/10">
              <Link
                to="/contact"
                className="w-full inline-flex items-center justify-center px-5 py-3 rounded-xl bg-[#F4F7FB] text-[#05070B] text-sm font-semibold hover:bg-[#38BDF8] transition-colors"
              >
                Get a Quote
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
