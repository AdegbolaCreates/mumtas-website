import { Menu, ShoppingBag, X } from 'lucide-react';
import { useState } from 'react';
import { BRAND_CONFIG } from '../data/brandConfig';
import { PageView } from '../data/catalog';

interface HeaderProps {
  activeView: PageView;
  onNavigate: (view: PageView) => void;
  cartCount: number;
  onOpenCart: () => void;
}

const NAV_ITEMS: { id: PageView; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'culinary', label: 'Culinary' },
  { id: 'beauty', label: 'Beauty' },
  { id: 'lip-studio', label: 'Lip Studio' },
  { id: 'contact', label: 'Contact' },
];

export function Header({
  activeView,
  onNavigate,
  cartCount,
  onOpenCart,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSelect = (view: PageView) => {
    onNavigate(view);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FAF6F1]/95 backdrop-blur-md border-b border-[#2C1B16]/10">
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8 h-16 md:h-[72px] flex items-center justify-between gap-8">
        {/* Zone 1: Single-element Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleSelect('home')}
          className="font-serif text-2xl md:text-[26px] font-semibold tracking-[0.22em] text-[#2C1B16] hover:text-[#7E5F2F] transition-colors whitespace-nowrap shrink-0"
          aria-label="MUMTAS Home"
        >
          {BRAND_CONFIG.name}
        </button>

        {/* Zone 2: 5 concise single-line text nav links */}
        <nav
          className="hidden md:flex items-center gap-8 text-sm font-medium text-[#5C433A]"
          aria-label="Primary Navigation"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                className={`relative py-1 transition-colors whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'text-[#2C1B16]'
                    : 'text-[#5C433A] hover:text-[#2C1B16]'
                }`}
              >
                {item.label}
                <span
                  className={`absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#B5925B] transition-opacity duration-200 ${
                    isActive ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action (Shopping Bag) + Mobile menu toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenCart}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium text-[#FAF6F1] bg-[#2C1B16] hover:bg-[#422A23] transition-colors rounded-sm whitespace-nowrap shrink-0 min-h-[40px]"
            aria-label={`Open shopping bag with ${cartCount} items`}
          >
            <ShoppingBag className="w-4 h-4 shrink-0" />
            <span>Bag</span>
            <span className="tabular-nums text-[#E8CFCB]">({cartCount})</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 text-[#2C1B16] border border-[#2C1B16]/15 rounded-sm"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          className="md:hidden bg-[#FAF6F1] border-t border-[#2C1B16]/10 px-5 py-4 space-y-1"
          aria-label="Mobile Navigation"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                className={`w-full text-left px-3 py-3 text-base font-medium transition-colors flex items-center justify-between min-h-[44px] ${
                  isActive
                    ? 'text-[#2C1B16] bg-[#F0E6D8]'
                    : 'text-[#5C433A] hover:text-[#2C1B16] hover:bg-[#F0E6D8]/50'
                }`}
              >
                <span>{item.label}</span>
                {isActive && <span className="text-xs text-[#7E5F2F]">Active</span>}
              </button>
            );
          })}
        </nav>
      )}
    </header>
  );
}
