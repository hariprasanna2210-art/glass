import { Link } from 'react-router-dom';
import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import { BRAND_ASSETS, COMPANY_INFO } from '../data/company';
import { PRODUCT_CATEGORIES } from '../data/products';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative bg-[#04060A] text-[#F4F7FB] overflow-hidden border-t border-white/[0.08]">
      <div aria-hidden="true" className="h-px w-full optical-rule" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link to="/" className="inline-flex items-center gap-3">
              <span className="w-11 h-11 rounded-xl bg-white/95 p-1 border border-white/20 flex items-center justify-center shrink-0">
                <img
                  src={BRAND_ASSETS.logo}
                  alt="KL Groups of Industries logo"
                  className="w-full h-full object-contain"
                  referrerPolicy="no-referrer"
                />
              </span>
              <span className="font-display text-base font-semibold tracking-[0.04em] text-[#F4F7FB]">
                KL GROUPS OF INDUSTRIES
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-[#9AA8BC] max-w-sm">
              A complete destination for glass manufacturing, glass trading, supply, and customized
              glass solutions across residential, commercial, and industrial spaces.
            </p>
            <div className="flex items-center gap-4 pt-1 text-xs font-medium text-[#9AA8BC]">
              {COMPANY_INFO.socialLinks.map((social) => (
                <Link
                  key={social.label}
                  to="/contact"
                  className="hover:text-[#38BDF8] transition-colors underline-offset-4 hover:underline"
                >
                  {social.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h2 className="text-xs font-mono uppercase tracking-[0.16em] text-[#F4F7FB] mb-4">
              Quick Links
            </h2>
            <ul className="space-y-2.5 text-sm text-[#9AA8BC]">
              <li>
                <Link to="/" className="hover:text-[#38BDF8] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#38BDF8] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/products" className="hover:text-[#38BDF8] transition-colors">
                  Products &amp; Solutions
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="hover:text-[#38BDF8] transition-colors">
                  Project Gallery
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#38BDF8] transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Divisions & Categories */}
          <div className="lg:col-span-3">
            <h2 className="text-xs font-mono uppercase tracking-[0.16em] text-[#F4F7FB] mb-4">
              Divisions &amp; Products
            </h2>
            <ul className="space-y-2.5 text-sm text-[#9AA8BC]">
              <li>
                <Link to="/about#manufacturing" className="hover:text-[#38BDF8] transition-colors">
                  Glass Manufacturing
                </Link>
              </li>
              <li>
                <Link to="/about#trading" className="hover:text-[#F59E0B] transition-colors">
                  Glass Trading &amp; Sales
                </Link>
              </li>
              {PRODUCT_CATEGORIES.map((category) => (
                <li key={category}>
                  <Link
                    to={`/products?category=${encodeURIComponent(category)}`}
                    className="hover:text-[#38BDF8] transition-colors"
                  >
                    {category}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div className="lg:col-span-3">
            <h2 className="text-xs font-mono uppercase tracking-[0.16em] text-[#F4F7FB] mb-4">
              Contact Information
            </h2>
            <ul className="space-y-3 text-sm text-[#9AA8BC]">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#38BDF8] mt-0.5 shrink-0" />
                <span>{COMPANY_INFO.address}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#F59E0B] mt-0.5 shrink-0" />
                <span>{COMPANY_INFO.phone}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-[#38BDF8] mt-0.5 shrink-0" />
                <span>{COMPANY_INFO.email}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#7DD3FC] mt-0.5 shrink-0" />
                <span>{COMPANY_INFO.businessHours}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Quiet Copyright Bar */}
        <div className="mt-14 pt-6 border-t border-white/[0.08] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#6E7E94]">
          <p>&copy; {year} {COMPANY_INFO.name}. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <Link to="/products" className="hover:text-[#F4F7FB] transition-colors">
              Product Catalogue
            </Link>
            <span aria-hidden="true">·</span>
            <Link to="/contact" className="hover:text-[#F4F7FB] transition-colors">
              Request a Quote
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
