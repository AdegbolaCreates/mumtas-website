import { ArrowUpRight, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useState } from 'react';
import { buildWhatsAppUrl, formatNaira } from '../data/brandConfig';
import { CartItem } from './LipStudioView';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onClearCart: () => void;
  onShopLipStudio: () => void;
}

export function CartDrawer({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onShopLipStudio,
}: CartDrawerProps) {
  const [customerName, setCustomerName] = useState('');
  const [deliveryCity, setDeliveryCity] = useState('');

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);

  const buildOrderMessage = () => {
    const lines = items.map(
      (item, idx) =>
        `${idx + 1}. ${item.name} — Shade: ${item.shadeName} (${item.size}) x${
          item.quantity
        } = ${formatNaira(item.price * item.quantity)}`
    );
    const intro = customerName.trim()
      ? `Hello MUMTAS Lip Studio, my name is ${customerName.trim()}. I would like to place an order:`
      : 'Hello MUMTAS Lip Studio, I would like to place the following order:';
    const locationLine = deliveryCity.trim()
      ? `\nDelivery City / Area: ${deliveryCity.trim()}`
      : '';
    return `${intro}\n\n${lines.join('\n')}\n\nEstimated Subtotal: ${formatNaira(
      subtotal
    )}${locationLine}\n\nPlease confirm availability, delivery fee, and payment details.`;
  };

  const whatsappOrderUrl = buildWhatsAppUrl(buildOrderMessage());

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#2C1B16]/50 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-drawer-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-[#FAF6F1] h-full flex flex-col border-l border-[#2C1B16]/12 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-5 border-b border-[#2C1B16]/10 flex items-center justify-between">
          <div>
            <h2
              id="cart-drawer-title"
              className="font-serif text-2xl font-medium text-[#2C1B16]"
            >
              Your Shopping Bag
            </h2>
            <p className="text-xs text-[#5C433A] tabular-nums">
              {totalCount} {totalCount === 1 ? 'item' : 'items'} · Mumtas Lip Studio
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center justify-center w-10 h-10 text-[#2C1B16] hover:bg-[#F0E6D8] rounded-sm transition-colors"
            aria-label="Close shopping bag"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        {items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
            <div className="w-12 h-12 rounded-full bg-[#F0E6D8] flex items-center justify-center text-[#7E5F2F] mb-4">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <h3 className="font-serif text-2xl text-[#2C1B16]">Your bag is empty</h3>
            <p className="mt-2 text-sm text-[#5C433A] max-w-[30ch] leading-relaxed">
              Explore our non-sticky lip glosses, botanical lip oils, whipped shea balms, and
              luxury gift boxes.
            </p>
            <button
              type="button"
              onClick={() => {
                onClose();
                onShopLipStudio();
              }}
              className="mt-6 px-6 py-3 text-sm font-medium bg-[#2C1B16] text-[#FAF6F1] hover:bg-[#422A23] transition-colors rounded-sm min-h-[44px]"
            >
              Explore Lip Studio
            </button>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-6 py-5 divide-y divide-[#2C1B16]/10">
              {items.map((item) => (
                <div key={item.key} className="py-4 first:pt-0 flex gap-4">
                  <div
                    className="w-14 h-14 rounded-sm border border-[#2C1B16]/12 shrink-0 flex items-center justify-center"
                    style={{
                      background: `linear-gradient(145deg, #FAF6F1 0%, ${item.shadeHex}45 100%)`,
                    }}
                  >
                    <span
                      className="w-6 h-6 rounded-full border border-[#2C1B16]/20"
                      style={{ backgroundColor: item.shadeHex }}
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-serif text-lg font-medium text-[#2C1B16] leading-snug">
                        {item.name}
                      </h3>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.key)}
                        className="text-[#5C433A] hover:text-[#2C1B16] p-1 shrink-0"
                        aria-label={`Remove ${item.name} (${item.shadeName})`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <p className="text-xs text-[#5C433A] mt-0.5">
                      {item.shadeName} · {item.size}
                    </p>

                    <div className="mt-3 flex items-center justify-between gap-3">
                      <div className="inline-flex items-center border border-[#2C1B16]/18 rounded-sm">
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.key, -1)}
                          className="w-8 h-8 flex items-center justify-center text-[#2C1B16] hover:bg-[#F0E6D8]"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-8 text-center text-xs font-medium tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.key, 1)}
                          className="w-8 h-8 flex items-center justify-center text-[#2C1B16] hover:bg-[#F0E6D8]"
                          aria-label="Increase quantity"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <p className="text-sm font-semibold text-[#2C1B16] tabular-nums">
                        {formatNaira(item.price * item.quantity)}
                      </p>
                    </div>
                  </div>
                </div>
              ))}

              {/* Optional Customer Note for WhatsApp Handoff */}
              <div className="pt-5 space-y-3">
                <p className="text-xs font-medium text-[#7E5F2F]">
                  Optional Details for Faster Order Confirmation
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Your Name"
                    aria-label="Your Name"
                    className="w-full px-3 py-2 text-xs bg-[#FAF6F1] border border-[#2C1B16]/18 rounded-sm text-[#2C1B16] placeholder:text-[#5C433A]/60"
                  />
                  <input
                    type="text"
                    value={deliveryCity}
                    onChange={(e) => setDeliveryCity(e.target.value)}
                    placeholder="Delivery City (e.g. Lekki, Abuja)"
                    aria-label="Delivery City"
                    className="w-full px-3 py-2 text-xs bg-[#FAF6F1] border border-[#2C1B16]/18 rounded-sm text-[#2C1B16] placeholder:text-[#5C433A]/60"
                  />
                </div>
              </div>
            </div>

            {/* Footer Totals & WhatsApp Order CTA */}
            <div className="p-6 bg-[#F0E6D8]/60 border-t border-[#2C1B16]/10 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-[#5C433A]">Estimated Subtotal</span>
                <span className="text-xl font-semibold text-[#2C1B16] tabular-nums">
                  {formatNaira(subtotal)}
                </span>
              </div>

              <a
                href={whatsappOrderUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-medium bg-[#2C1B16] text-[#FAF6F1] hover:bg-[#422A23] transition-colors rounded-sm min-h-[46px]"
              >
                <span>Order Curated Bag on WhatsApp</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <div className="flex items-center justify-between gap-2 text-[11px] text-[#5C433A]">
                <span>No online card charge is processed here.</span>
                <button
                  type="button"
                  onClick={onClearCart}
                  className="text-[#7E5F2F] hover:text-[#2C1B16] underline underline-offset-2 shrink-0"
                >
                  Clear Bag
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
