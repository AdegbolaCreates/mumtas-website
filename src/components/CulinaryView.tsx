import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { useState } from 'react';
import {
  MEDIA_ASSETS,
  buildWhatsAppUrl,
  formatNaira,
} from '../data/brandConfig';
import {
  CULINARY_ITEMS,
  CulinaryCategory,
  CulinaryItem,
} from '../data/catalog';
import { MediaFrame } from './MediaFrame';

interface CulinaryViewProps {
  onRequestQuote: (itemName: string) => void;
}

const CATEGORIES: CulinaryCategory[] = [
  'All',
  'Cakes',
  'Pastries & Treats',
  'Small Chops & Trays',
  'Event Catering',
];

export function CulinaryView({ onRequestQuote }: CulinaryViewProps) {
  const [selectedCategory, setSelectedCategory] = useState<CulinaryCategory>('All');

  const filteredItems =
    selectedCategory === 'All'
      ? CULINARY_ITEMS
      : CULINARY_ITEMS.filter((item) => item.category === selectedCategory);

  const customOrderWhatsApp = buildWhatsAppUrl(
    'Hello MUMTAS Culinary, I would like to place a custom cake or catering order. Here are my event details:'
  );

  const buildItemWhatsApp = (item: CulinaryItem) =>
    buildWhatsAppUrl(
      `Hello MUMTAS Culinary, I would like to order "${item.name}" (${item.priceUnit} ${formatNaira(
        item.startingPrice
      )}). Please share availability and customization options.`
    );

  return (
    <div>
      {/* Hero Banner */}
      <section className="max-w-[1240px] mx-auto px-5 sm:px-8 pt-10 pb-16 md:pt-14 md:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-center">
            <p className="text-xs font-medium tracking-[0.14em] text-[#7E5F2F] mb-4">
              Division 01 · Baking &amp; Catering
            </p>
            <h1 className="font-serif text-[clamp(2.35rem,4vw,3.75rem)] leading-[1.08] font-medium text-[#2C1B16]">
              Mumtas Culinary
            </h1>
            <p className="mt-5 text-[15px] leading-[1.7] text-[#5C433A] max-w-[44ch]">
              Bespoke celebration cakes, small-batch pastries, generous Nigerian small chops
              platters, and full-service event catering—crafted to anchor your most memorable
              gatherings.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href={customOrderWhatsApp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-medium bg-[#2C1B16] text-[#FAF6F1] hover:bg-[#422A23] transition-colors rounded-sm whitespace-nowrap shrink-0 min-h-[44px]"
              >
                <span>Order on WhatsApp</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <button
                type="button"
                onClick={() => onRequestQuote('Custom Catering / Cake Package')}
                className="inline-flex items-center gap-2 px-5 py-3.5 text-sm font-medium text-[#2C1B16] border border-[#2C1B16]/25 hover:border-[#2C1B16] hover:bg-[#F0E6D8]/50 transition-colors rounded-sm whitespace-nowrap shrink-0 min-h-[44px]"
              >
                <span>Catering Inquiry Form</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="mt-8 pt-6 border-t border-[#2C1B16]/10 flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-[#5C433A]">
              <span>Scratch-Baked Daily</span>
              <span aria-hidden="true">·</span>
              <span>Sample Pricing in NGN</span>
              <span aria-hidden="true">·</span>
              <span>Bespoke Dietary Options Available</span>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <MediaFrame
              src={MEDIA_ASSETS.culinaryCake}
              alt="Bespoke two-tier champagne and blush wedding cake with gold leaf"
              title="Signature Cakes"
              aspectClass="aspect-[4/3] sm:aspect-auto sm:h-full sm:min-h-[380px]"
              className="rounded-sm"
            />
            <MediaFrame
              src={MEDIA_ASSETS.culinaryCatering}
              alt="Upscale Nigerian small chops, suya, glazed doughnuts, and catering spread"
              title="Event Catering"
              aspectClass="aspect-[4/3] sm:aspect-auto sm:h-full sm:min-h-[380px]"
              className="rounded-sm"
            />
          </div>
        </div>
      </section>

      {/* Menu Showcase & Filters */}
      <section className="bg-[#F0E6D8]/50 border-y border-[#2C1B16]/8 py-16 md:py-24">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs font-medium tracking-[0.14em] text-[#7E5F2F] mb-2">
                Curated Menu &amp; Packages
              </p>
              <h2 className="font-serif text-3xl md:text-4xl font-medium text-[#2C1B16]">
                Cakes, Pastries &amp; Event Catering
              </h2>
            </div>

            {/* Interactive Category Filter Controls */}
            <div
              className="flex flex-wrap items-center gap-1.5 p-1 bg-[#FAF6F1] border border-[#2C1B16]/10 rounded-sm"
              role="tablist"
              aria-label="Filter culinary offerings"
            >
              {CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-3.5 py-2 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 min-h-[36px] ${
                      active
                        ? 'bg-[#2C1B16] text-[#FAF6F1]'
                        : 'text-[#5C433A] hover:text-[#2C1B16] hover:bg-[#F0E6D8]/60'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            {filteredItems.map((item) => (
              <article
                key={item.id}
                className="bg-[#FAF6F1] border border-[#2C1B16]/10 rounded-sm overflow-hidden flex flex-col"
              >
                {item.image ? (
                  <MediaFrame
                    src={item.image}
                    alt={item.name}
                    title={item.name}
                    aspectClass="aspect-[16/9]"
                  />
                ) : (
                  <div
                    className="aspect-[16/9] p-7 flex flex-col justify-between border-b border-[#2C1B16]/8"
                    style={{
                      background: `linear-gradient(135deg, #FAF6F1 0%, ${item.accentColor} 100%)`,
                    }}
                  >
                    <div className="flex items-center justify-between text-xs text-[#7E5F2F]">
                      <span>{item.category}</span>
                      <span className="tabular-nums">{item.serves}</span>
                    </div>
                    <div>
                      <p className="font-serif text-2xl sm:text-3xl text-[#2C1B16] leading-tight">
                        {item.name}
                      </p>
                      <p className="mt-1.5 text-xs text-[#5C433A]">{item.subtitle}</p>
                    </div>
                  </div>
                )}

                <div className="p-6 sm:p-7 flex flex-col flex-1">
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#5C433A] mb-2">
                    <span className="text-[#7E5F2F] font-medium">{item.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.serves}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.leadTime}</span>
                  </div>

                  <div className="flex items-start justify-between gap-4">
                    <h3 className="font-serif text-2xl font-medium text-[#2C1B16] leading-snug">
                      {item.name}
                    </h3>
                    <div className="text-right shrink-0">
                      <p className="text-[11px] text-[#5C433A]">{item.priceUnit}</p>
                      <p className="text-base font-semibold text-[#2C1B16] tabular-nums">
                        {formatNaira(item.startingPrice)}
                      </p>
                    </div>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-[#5C433A]">
                    {item.description}
                  </p>

                  <ul className="mt-4 pt-4 border-t border-[#2C1B16]/8 space-y-1.5 flex-1">
                    {item.highlights.map((hl) => (
                      <li
                        key={hl}
                        className="flex items-start gap-2 text-xs text-[#5C433A]"
                      >
                        <Check className="w-3.5 h-3.5 text-[#7E5F2F] shrink-0 mt-0.5" />
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 pt-4 border-t border-[#2C1B16]/8 flex flex-wrap items-center gap-3">
                    <a
                      href={buildItemWhatsApp(item)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-medium bg-[#2C1B16] text-[#FAF6F1] hover:bg-[#422A23] transition-colors rounded-sm whitespace-nowrap shrink-0 min-h-[40px]"
                    >
                      <span>Order via WhatsApp</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                    <button
                      type="button"
                      onClick={() => onRequestQuote(item.name)}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-medium text-[#2C1B16] border border-[#2C1B16]/20 hover:border-[#2C1B16] transition-colors rounded-sm whitespace-nowrap shrink-0 min-h-[40px]"
                    >
                      <span>Customize Quote</span>
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Bespoke Ordering Rhythm */}
      <section className="max-w-[1240px] mx-auto px-5 sm:px-8 py-16 md:py-20">
        <div className="max-w-xl mb-10">
          <p className="text-xs font-medium tracking-[0.14em] text-[#7E5F2F] mb-2">
            How Custom Orders Work
          </p>
          <h2 className="font-serif text-3xl font-medium text-[#2C1B16]">
            Thoughtful preparation from first message to final garnish.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-6 border-t border-[#2C1B16]/10">
          <div className="space-y-2">
            <p className="text-xs font-medium text-[#7E5F2F] tabular-nums">01.</p>
            <h3 className="font-serif text-2xl font-medium text-[#2C1B16]">
              Share Your Celebration
            </h3>
            <p className="text-sm leading-relaxed text-[#5C433A]">
              Send your date, guest count, preferred cake flavours, or catering tray mix via
              WhatsApp or our catering inquiry form.
            </p>
          </div>
          <div className="space-y-2">
            <p className="text-xs font-medium text-[#7E5F2F] tabular-nums">02.</p>
            <h3 className="font-serif text-2xl font-medium text-[#2C1B16]">
              Menu &amp; Quote Confirmation
            </h3>
            <p className="text-sm leading-relaxed text-[#5C433A]">
              Our culinary concierge confirms availability, finalises bespoke pricing in Naira,
              and locks in your booking schedule directly with you.
            </p>
          </div>
          <div className="space-y-2">
            <p className="text-xs font-medium text-[#7E5F2F] tabular-nums">03.</p>
            <h3 className="font-serif text-2xl font-medium text-[#2C1B16]">
              Fresh Preparation &amp; Delivery
            </h3>
            <p className="text-sm leading-relaxed text-[#5C433A]">
              Every cake, pastry box, and small chops platter is crafted fresh to order and
              presented ready for your table.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
