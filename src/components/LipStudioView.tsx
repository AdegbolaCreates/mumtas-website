import { ArrowUpRight, Check, Minus, Plus, ShoppingBag, X } from 'lucide-react';
import { useState } from 'react';
import {
  MEDIA_ASSETS,
  buildWhatsAppUrl,
  formatNaira,
} from '../data/brandConfig';
import {
  LIP_PRODUCTS,
  LipCategory,
  LipProduct,
} from '../data/catalog';
import { LipProductStudioVisual, MediaFrame } from './MediaFrame';

export interface CartItem {
  key: string;
  productId: string;
  name: string;
  shadeName: string;
  shadeHex: string;
  price: number;
  size: string;
  quantity: number;
}

interface LipStudioViewProps {
  onAddToCart: (item: Omit<CartItem, 'key'>) => void;
}

const LIP_CATEGORIES: LipCategory[] = [
  'All',
  'Lip Gloss',
  'Lip Oil',
  'Lip Balm',
  'Scrubs & Masks',
  'Gift Sets',
];

export function LipStudioView({ onAddToCart }: LipStudioViewProps) {
  const [selectedCategory, setSelectedCategory] = useState<LipCategory>('All');
  const [selectedShadeMap, setSelectedShadeMap] = useState<Record<string, number>>({});
  const [activeProduct, setActiveProduct] = useState<LipProduct | null>(null);
  const [pdpQuantity, setPdpQuantity] = useState(1);
  const [pdpShowPhoto, setPdpShowPhoto] = useState(false);
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);

  const filteredProducts =
    selectedCategory === 'All'
      ? LIP_PRODUCTS
      : LIP_PRODUCTS.filter((p) => p.category === selectedCategory);

  const getShadeIndex = (productId: string) => selectedShadeMap[productId] ?? 0;

  const setShadeIndex = (productId: string, index: number) => {
    setSelectedShadeMap((prev) => ({ ...prev, [productId]: index }));
  };

  const openProductDetail = (product: LipProduct) => {
    setActiveProduct(product);
    setPdpQuantity(1);
    setPdpShowPhoto(Boolean(product.image));
  };

  const handleQuickAdd = (product: LipProduct, qty = 1) => {
    const shade = product.shades[getShadeIndex(product.id)] || product.shades[0];
    onAddToCart({
      productId: product.id,
      name: product.name,
      shadeName: shade.name,
      shadeHex: shade.hex,
      price: product.price,
      size: product.size,
      quantity: qty,
    });
    setRecentlyAddedId(product.id);
    window.setTimeout(() => {
      setRecentlyAddedId((prev) => (prev === product.id ? null : prev));
    }, 1500);
  };

  const lipStudioWhatsApp = buildWhatsAppUrl(
    'Hello MUMTAS Lip Studio, I would like to enquire about your lip glosses, oils, balms, or gift sets.'
  );

  return (
    <div>
      {/* Storefront Hero */}
      <section className="max-w-[1240px] mx-auto px-5 sm:px-8 pt-10 pb-14 md:pt-14 md:pb-18">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-center">
            <p className="text-xs font-medium tracking-[0.14em] text-[#7E5F2F] mb-4">
              Division 03 · Lip Care Cosmetics Shop
            </p>
            <h1 className="font-serif text-[clamp(2.35rem,4vw,3.75rem)] leading-[1.08] font-medium text-[#2C1B16]">
              Mumtas Lip Studio
            </h1>
            <p className="mt-5 text-[15px] leading-[1.7] text-[#5C433A] max-w-[44ch]">
              Cushiony, high-shine lip glosses, nourishing botanical lip oils, whipped shea
              balms, rose sugar scrubs, and keepsake gift rituals formulated for rich hydration
              and glass-like radiance.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#lip-catalog"
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-medium bg-[#2C1B16] text-[#FAF6F1] hover:bg-[#422A23] transition-colors rounded-sm whitespace-nowrap shrink-0 min-h-[44px]"
              >
                <span>Browse Collection</span>
              </a>
              <a
                href={lipStudioWhatsApp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3.5 text-sm font-medium text-[#2C1B16] border border-[#2C1B16]/25 hover:border-[#2C1B16] hover:bg-[#F0E6D8]/50 transition-colors rounded-sm whitespace-nowrap shrink-0 min-h-[44px]"
              >
                <span>Shade Advice on WhatsApp</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>

            <div className="mt-8 pt-6 border-t border-[#2C1B16]/10 flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-[#5C433A]">
              <span>Non-Sticky Botanical Formulas</span>
              <span aria-hidden="true">·</span>
              <span>Nationwide Delivery Across Nigeria</span>
              <span aria-hidden="true">·</span>
              <span>Gift-Ready Packaging</span>
            </div>
          </div>

          <div className="lg:col-span-7">
            <MediaFrame
              src={MEDIA_ASSETS.lipStudioCollection}
              alt="Mumtas Lip Studio curated gloss tubes, amber lip oil, blush balm, and rose sugar lip scrub on travertine"
              title="Mumtas Lip Studio"
              aspectClass="aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[420px]"
              className="rounded-sm"
            />
          </div>
        </div>
      </section>

      {/* Catalog Section */}
      <section
        id="lip-catalog"
        className="bg-[#F0E6D8]/45 border-t border-[#2C1B16]/8 py-16 md:py-24"
      >
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs font-medium tracking-[0.14em] text-[#7E5F2F] mb-2">
                Curated Collection · {filteredProducts.length}{' '}
                {filteredProducts.length === 1 ? 'Product' : 'Products'}
              </p>
              <h2 className="font-serif text-3xl md:text-4xl font-medium text-[#2C1B16]">
                Shop Lip Care &amp; Glosses
              </h2>
            </div>

            <div
              className="flex flex-wrap items-center gap-1.5 p-1 bg-[#FAF6F1] border border-[#2C1B16]/10 rounded-sm"
              role="tablist"
              aria-label="Filter lip care products"
            >
              {LIP_CATEGORIES.map((category) => {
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

          {/* 3-Column Uniform Product Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredProducts.map((product) => {
              const shadeIdx = getShadeIndex(product.id);
              const activeShade = product.shades[shadeIdx] || product.shades[0];
              const isJustAdded = recentlyAddedId === product.id;

              return (
                <article
                  key={product.id}
                  className="group bg-[#FAF6F1] border border-[#2C1B16]/10 rounded-sm overflow-hidden flex flex-col transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <button
                    type="button"
                    onClick={() => openProductDetail(product)}
                    className="block w-full text-left overflow-hidden"
                    aria-label={`View details for ${product.name}`}
                  >
                    <LipProductStudioVisual
                      product={product}
                      shadeHex={activeShade.hex}
                      shadeName={activeShade.name}
                      aspectClass="aspect-[4/3]"
                    />
                  </button>

                  <div className="p-6 flex flex-col flex-1">
                    <div className="flex items-center justify-between gap-2 text-xs text-[#5C433A] mb-1.5">
                      <span className="text-[#7E5F2F] font-medium">
                        {product.category} · {product.size}
                      </span>
                      <span>{product.availability}</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => openProductDetail(product)}
                      className="text-left"
                    >
                      <h3 className="font-serif text-2xl font-medium text-[#2C1B16] group-hover:text-[#7E5F2F] transition-colors leading-snug">
                        {product.name}
                      </h3>
                    </button>

                    <p className="mt-2 text-xs leading-relaxed text-[#5C433A] flex-1">
                      {product.tagline}
                    </p>

                    {/* Shade Selector */}
                    <div className="mt-4 pt-3.5 border-t border-[#2C1B16]/8">
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="text-[11px] text-[#5C433A]">
                          Shade: <strong className="font-medium text-[#2C1B16]">{activeShade.name}</strong>
                        </span>
                        <span className="text-[11px] text-[#7E5F2F]">{activeShade.finish}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        {product.shades.map((shade, idx) => {
                          const selected = idx === shadeIdx;
                          return (
                            <button
                              key={shade.name}
                              type="button"
                              onClick={() => setShadeIndex(product.id, idx)}
                              title={shade.name}
                              aria-label={`Select shade ${shade.name}`}
                              aria-pressed={selected}
                              className={`w-6 h-6 rounded-full transition-transform ${
                                selected
                                  ? 'ring-2 ring-[#2C1B16] ring-offset-2 ring-offset-[#FAF6F1] scale-105'
                                  : 'border border-[#2C1B16]/20 hover:scale-105'
                              }`}
                              style={{ backgroundColor: shade.hex }}
                            />
                          );
                        })}
                      </div>
                    </div>

                    {/* Price & Actions */}
                    <div className="mt-5 pt-4 border-t border-[#2C1B16]/8 flex items-center justify-between gap-3">
                      <p className="text-base font-semibold text-[#2C1B16] tabular-nums">
                        {formatNaira(product.price)}
                      </p>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => openProductDetail(product)}
                          className="px-3 py-2 text-xs font-medium text-[#2C1B16] border border-[#2C1B16]/20 hover:border-[#2C1B16] transition-colors rounded-sm whitespace-nowrap min-h-[38px]"
                        >
                          Details
                        </button>
                        <button
                          type="button"
                          onClick={() => handleQuickAdd(product, 1)}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium bg-[#2C1B16] text-[#FAF6F1] hover:bg-[#422A23] transition-colors rounded-sm whitespace-nowrap min-h-[38px]"
                        >
                          {isJustAdded ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-[#E8CFCB]" />
                              <span>Added</span>
                            </>
                          ) : (
                            <>
                              <ShoppingBag className="w-3.5 h-3.5" />
                              <span>Add to Bag</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Product Detail View (PDP Modal) */}
      {activeProduct && (() => {
        const shadeIdx = getShadeIndex(activeProduct.id);
        const activeShade = activeProduct.shades[shadeIdx] || activeProduct.shades[0];
        const enquiryUrl = buildWhatsAppUrl(
          `Hello MUMTAS Lip Studio, I have a question about "${activeProduct.name}" in shade "${activeShade.name}" (${formatNaira(
            activeProduct.price
          )}).`
        );

        return (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#2C1B16]/55 backdrop-blur-xs p-4 sm:p-6 overflow-y-auto"
            role="dialog"
            aria-modal="true"
            aria-labelledby="pdp-title"
            onClick={() => setActiveProduct(null)}
          >
            <div
              className="relative w-full max-w-4xl bg-[#FAF6F1] border border-[#2C1B16]/15 rounded-sm overflow-hidden shadow-2xl my-auto max-h-[92vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setActiveProduct(null)}
                className="absolute top-4 right-4 z-20 inline-flex items-center justify-center w-10 h-10 bg-[#FAF6F1]/90 border border-[#2C1B16]/15 text-[#2C1B16] hover:bg-[#F0E6D8] rounded-sm"
                aria-label="Close product details"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="grid grid-cols-1 md:grid-cols-12">
                {/* Left Gallery */}
                <div className="md:col-span-6 bg-[#F0E6D8]/60 p-6 flex flex-col justify-between border-b md:border-b-0 md:border-r border-[#2C1B16]/10">
                  <div>
                    {pdpShowPhoto && activeProduct.image ? (
                      <MediaFrame
                        src={activeProduct.image}
                        alt={activeProduct.name}
                        aspectClass="aspect-[4/3]"
                        className="rounded-sm"
                      />
                    ) : (
                      <LipProductStudioVisual
                        product={activeProduct}
                        shadeHex={activeShade.hex}
                        shadeName={activeShade.name}
                        aspectClass="aspect-[4/3]"
                      />
                    )}
                  </div>

                  {activeProduct.image && (
                    <div className="mt-4 flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setPdpShowPhoto(false)}
                        className={`px-3 py-1.5 text-xs font-medium rounded-sm border transition-colors ${
                          !pdpShowPhoto
                            ? 'bg-[#2C1B16] text-[#FAF6F1] border-[#2C1B16]'
                            : 'bg-[#FAF6F1] text-[#5C433A] border-[#2C1B16]/15'
                        }`}
                      >
                        Shade Preview
                      </button>
                      <button
                        type="button"
                        onClick={() => setPdpShowPhoto(true)}
                        className={`px-3 py-1.5 text-xs font-medium rounded-sm border transition-colors ${
                          pdpShowPhoto
                            ? 'bg-[#2C1B16] text-[#FAF6F1] border-[#2C1B16]'
                            : 'bg-[#FAF6F1] text-[#5C433A] border-[#2C1B16]/15'
                        }`}
                      >
                        Studio Collection Photo
                      </button>
                    </div>
                  )}

                  <div className="mt-6 pt-5 border-t border-[#2C1B16]/10 space-y-3">
                    <p className="text-xs font-semibold text-[#2C1B16]">Key Ingredients</p>
                    <p className="text-xs leading-relaxed text-[#5C433A]">
                      {activeProduct.keyIngredients.join(' · ')}
                    </p>
                    <p className="text-xs font-semibold text-[#2C1B16] pt-1">Ritual Tip</p>
                    <p className="text-xs leading-relaxed text-[#5C433A]">
                      {activeProduct.howToUse}
                    </p>
                  </div>
                </div>

                {/* Right Contiguous Purchase Module */}
                <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between">
                  <div>
                    <p className="text-xs text-[#7E5F2F] mb-2">
                      {activeProduct.category} · {activeProduct.size} · {activeProduct.availability}
                    </p>
                    <h2
                      id="pdp-title"
                      className="font-serif text-3xl font-medium text-[#2C1B16] leading-tight pr-8"
                    >
                      {activeProduct.name}
                    </h2>
                    <p className="mt-3 text-2xl font-semibold text-[#2C1B16] tabular-nums">
                      {formatNaira(activeProduct.price)}
                    </p>
                    <p className="mt-4 text-sm leading-relaxed text-[#5C433A]">
                      {activeProduct.description}
                    </p>

                    {/* Shade Selector */}
                    <div className="mt-6 pt-5 border-t border-[#2C1B16]/10">
                      <div className="flex items-center justify-between text-xs mb-2.5">
                        <span className="text-[#5C433A]">
                          Selected Shade:{' '}
                          <strong className="font-semibold text-[#2C1B16]">
                            {activeShade.name}
                          </strong>
                        </span>
                        <span className="text-[#7E5F2F]">{activeShade.finish}</span>
                      </div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        {activeProduct.shades.map((shade, idx) => {
                          const selected = idx === shadeIdx;
                          return (
                            <button
                              key={shade.name}
                              type="button"
                              onClick={() => setShadeIndex(activeProduct.id, idx)}
                              className={`inline-flex items-center gap-2 px-3 py-1.5 text-xs rounded-sm border transition-colors ${
                                selected
                                  ? 'border-[#2C1B16] bg-[#F0E6D8] text-[#2C1B16] font-medium'
                                  : 'border-[#2C1B16]/15 text-[#5C433A] hover:border-[#2C1B16]/40'
                              }`}
                            >
                              <span
                                className="w-3.5 h-3.5 rounded-full border border-[#2C1B16]/20 shrink-0"
                                style={{ backgroundColor: shade.hex }}
                              />
                              <span>{shade.name}</span>
                            </button>
                          );
                        })}
                      </div>
                      <p className="mt-2.5 text-xs text-[#5C433A]">
                        {activeShade.description}
                      </p>
                    </div>
                  </div>

                  {/* Quantity & Purchase Buttons */}
                  <div className="mt-8 pt-6 border-t border-[#2C1B16]/10 space-y-3">
                    <div className="flex items-center gap-3">
                      <div className="inline-flex items-center border border-[#2C1B16]/20 rounded-sm bg-[#FAF6F1]">
                        <button
                          type="button"
                          onClick={() => setPdpQuantity((q) => Math.max(1, q - 1))}
                          className="w-10 h-11 flex items-center justify-center text-[#2C1B16] hover:bg-[#F0E6D8]"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-10 text-center text-sm font-medium tabular-nums">
                          {pdpQuantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => setPdpQuantity((q) => q + 1)}
                          className="w-10 h-11 flex items-center justify-center text-[#2C1B16] hover:bg-[#F0E6D8]"
                          aria-label="Increase quantity"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          handleQuickAdd(activeProduct, pdpQuantity);
                          setActiveProduct(null);
                        }}
                        className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium bg-[#2C1B16] text-[#FAF6F1] hover:bg-[#422A23] transition-colors rounded-sm min-h-[44px] whitespace-nowrap"
                      >
                        <ShoppingBag className="w-4 h-4" />
                        <span>
                          Add to Bag · {formatNaira(activeProduct.price * pdpQuantity)}
                        </span>
                      </button>
                    </div>

                    <a
                      href={enquiryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-xs font-medium text-[#2C1B16] border border-[#2C1B16]/20 hover:border-[#2C1B16] hover:bg-[#F0E6D8]/50 transition-colors rounded-sm min-h-[42px]"
                    >
                      <span>Enquire About This Product on WhatsApp</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })()}
    </div>
  );
}
