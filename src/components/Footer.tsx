import { ArrowUpRight } from 'lucide-react';
import { BRAND_CONFIG, buildWhatsAppUrl } from '../data/brandConfig';
import { PageView } from '../data/catalog';

interface FooterProps {
  onNavigate: (view: PageView) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const generalSupportUrl = buildWhatsAppUrl(
    'Hello MUMTAS, I would love to speak with your concierge about your services and products.'
  );

  return (
    <footer className="bg-[#2C1B16] text-[#F0E6D8] border-t border-[#B5925B]/20">
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-14 border-b border-[#FAF6F1]/12">
          {/* Brand Column */}
          <div className="md:col-span-4 space-y-4">
            <p className="font-serif text-3xl tracking-[0.22em] text-[#FAF6F1]">
              {BRAND_CONFIG.name}
            </p>
            <p className="font-serif italic text-lg text-[#E8CFCB]">
              {BRAND_CONFIG.tagline}
            </p>
            <p className="text-sm text-[#E5D6C3]/80 leading-relaxed max-w-[34ch] tracking-[0.01em]">
              A Nigerian luxury lifestyle house uniting bespoke cakes and catering,
              refined makeup artistry, and nourishing lip care under one signature standard.
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-2 space-y-4">
            <h3 className="font-sans text-xs font-semibold tracking-[0.14em] text-[#B5925B]">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm text-[#E5D6C3]/85">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home')}
                  className="hover:text-[#FAF6F1] transition-colors"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('culinary')}
                  className="hover:text-[#FAF6F1] transition-colors"
                >
                  Mumtas Culinary
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('beauty')}
                  className="hover:text-[#FAF6F1] transition-colors"
                >
                  Mumtas Beauty
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('lip-studio')}
                  className="hover:text-[#FAF6F1] transition-colors"
                >
                  Lip Studio Shop
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="hover:text-[#FAF6F1] transition-colors"
                >
                  Contact &amp; Booking
                </button>
              </li>
            </ul>
          </div>

          {/* Divisions */}
          <div className="md:col-span-3 space-y-4">
            <h3 className="font-sans text-xs font-semibold tracking-[0.14em] text-[#B5925B]">
              House Divisions
            </h3>
            <ul className="space-y-3 text-sm text-[#E5D6C3]/85">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('culinary')}
                  className="text-left group"
                >
                  <span className="block text-[#FAF6F1] group-hover:text-[#E8CFCB] transition-colors">
                    Mumtas Culinary
                  </span>
                  <span className="text-xs text-[#E5D6C3]/65">
                    Cakes, pastries, small chops &amp; event catering
                  </span>
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('beauty')}
                  className="text-left group"
                >
                  <span className="block text-[#FAF6F1] group-hover:text-[#E8CFCB] transition-colors">
                    Mumtas Beauty
                  </span>
                  <span className="text-xs text-[#E5D6C3]/65">
                    Bridal, traditional, editorial &amp; soft glam
                  </span>
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('lip-studio')}
                  className="text-left group"
                >
                  <span className="block text-[#FAF6F1] group-hover:text-[#E8CFCB] transition-colors">
                    Mumtas Lip Studio
                  </span>
                  <span className="text-xs text-[#E5D6C3]/65">
                    Lip glosses, oils, balms, scrubs &amp; gift sets
                  </span>
                </button>
              </li>
            </ul>
          </div>

          {/* Concierge & Socials */}
          <div className="md:col-span-3 space-y-4">
            <h3 className="font-sans text-xs font-semibold tracking-[0.14em] text-[#B5925B]">
              Concierge &amp; Social
            </h3>
            <div className="space-y-2.5 text-sm text-[#E5D6C3]/85">
              <p>{BRAND_CONFIG.location}</p>
              <p className="text-xs text-[#E5D6C3]/65">{BRAND_CONFIG.hours}</p>
              <p className="pt-1">
                <a
                  href={generalSupportUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#FAF6F1] hover:text-[#E8CFCB] transition-colors tabular-nums"
                >
                  <span>WhatsApp: {BRAND_CONFIG.whatsappDisplay}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </p>
              <p>
                <a
                  href={`mailto:${BRAND_CONFIG.email}`}
                  className="text-[#E5D6C3]/85 hover:text-[#FAF6F1] transition-colors"
                >
                  {BRAND_CONFIG.email}
                </a>
              </p>
            </div>

            <div className="pt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#E8CFCB]">
              <a
                href={BRAND_CONFIG.tiktokUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-[#FAF6F1] transition-colors"
              >
                <span>TikTok {BRAND_CONFIG.tiktokHandle}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a
                href={BRAND_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-[#FAF6F1] transition-colors"
              >
                <span>Instagram {BRAND_CONFIG.instagramHandle}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#E5D6C3]/65">
          <p>
            &copy; {new Date().getFullYear()} {BRAND_CONFIG.name}. All rights reserved.
          </p>
          <p>
            Orders and bookings are confirmed directly with our concierge via WhatsApp.
          </p>
        </div>
      </div>
    </footer>
  );
}
