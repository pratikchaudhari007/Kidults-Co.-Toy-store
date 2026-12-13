import { useEffect, useState } from 'react';
import { Check, MapPin, ShoppingBag, X } from 'lucide-react';
import { formatINR, type Product, type ProductVariant } from '../data/catalog';
import { GiftBoxArtwork, ResilientImage } from './ResilientImage';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToBag: (product: Product, variant: ProductVariant, quantity: number) => void;
}

export function ProductDetailModal({
  product,
  onClose,
  onAddToBag,
}: ProductDetailModalProps) {
  const [selectedVariantId, setSelectedVariantId] = useState<string>('');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (product) {
      setSelectedVariantId(product.variants[0]?.id ?? '');
      setQuantity(1);
    }
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const activeVariant =
    product.variants.find((v) => v.id === selectedVariantId) ?? product.variants[0];
  const unitPrice = product.price + (activeVariant?.priceDelta ?? 0);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#111827]/55 backdrop-blur-[2px] p-4 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdp-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl bg-white rounded-2xl border border-[#E4E7EC] shadow-2xl overflow-hidden my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="absolute top-4 right-4 z-10 inline-flex items-center justify-center w-10 h-10 rounded-lg bg-white/90 text-[#111827] border border-[#E4E7EC] hover:bg-[#F2F4F7] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Contiguous 2-column Purchase Module */}
        <div className="grid grid-cols-1 lg:grid-cols-2 items-stretch">
          {/* Left Gallery */}
          <div className="bg-[#ECEFF3] flex items-center justify-center min-h-[280px] lg:min-h-[480px]">
            {product.isGiftBoxVisual ? (
              <GiftBoxArtwork className="min-h-[300px] lg:h-full" />
            ) : (
              <ResilientImage
                src={product.image}
                alt={product.name}
                fallbackLabel={product.name}
                loading="eager"
                className="w-full h-full object-cover"
              />
            )}
          </div>

          {/* Right Purchase Details */}
          <div className="p-6 sm:p-8 flex flex-col">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#4B5563] pr-10">
              <span>{product.category}</span>
              <span aria-hidden="true">·</span>
              <span>{product.ageLabel}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{product.sku}</span>
            </div>

            <h2
              id="pdp-title"
              className="mt-2 font-display text-2xl sm:text-[26px] font-bold text-[#111827] leading-tight text-balance"
            >
              {product.name}
            </h2>

            <div className="mt-3 flex items-baseline gap-3">
              <span className="text-2xl font-semibold text-[#111827] tabular-nums">
                {formatINR(unitPrice)}
              </span>
              <span className="text-xs text-[#4B5563]">
                Inclusive of all taxes · {product.availability}
              </span>
            </div>

            <p className="mt-4 text-sm text-[#4B5563] leading-relaxed">
              {product.fullDescription}
            </p>

            {/* Variant Selector */}
            {product.variants.length > 0 && (
              <div className="mt-6">
                <span className="block text-xs font-medium text-[#111827] mb-2">
                  Select Option
                </span>
                <div className="flex flex-wrap gap-2">
                  {product.variants.map((variant) => {
                    const isSelected = variant.id === activeVariant?.id;
                    return (
                      <button
                        key={variant.id}
                        type="button"
                        onClick={() => setSelectedVariantId(variant.id)}
                        className={`px-3.5 py-2 min-h-[40px] rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] ${
                          isSelected
                            ? 'border-[#1D4ED8] bg-[#1D4ED8]/8 text-[#1D4ED8]'
                            : 'border-[#E4E7EC] bg-white text-[#111827] hover:border-[#94A3B8]'
                        }`}
                      >
                        {variant.label}
                        {variant.priceDelta ? ` (+${formatINR(variant.priceDelta)})` : ''}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Key Highlights */}
            <ul className="mt-6 space-y-2 border-t border-[#E4E7EC] pt-5">
              {product.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-[#374151]">
                  <Check className="w-4 h-4 text-[#1D4ED8] mt-0.5 shrink-0" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {/* Quantity + Primary Buy CTA */}
            <div className="mt-auto pt-6 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <div className="inline-flex items-center justify-between border border-[#E4E7EC] rounded-lg bg-[#FAFAFB] h-11 px-1">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="w-9 h-9 flex items-center justify-center text-[#111827] hover:bg-[#E4E7EC]/60 rounded-md transition-colors"
                >
                  −
                </button>
                <span className="w-10 text-center text-sm font-medium tabular-nums">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                  aria-label="Increase quantity"
                  className="w-9 h-9 flex items-center justify-center text-[#111827] hover:bg-[#E4E7EC]/60 rounded-md transition-colors"
                >
                  +
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  if (activeVariant) {
                    onAddToBag(product, activeVariant, quantity);
                    onClose();
                  }
                }}
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[44px] rounded-lg bg-[#1D4ED8] text-white text-sm font-medium hover:bg-[#1E40AF] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2"
              >
                <ShoppingBag className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span className="tabular-nums">
                  Add to Bag · {formatINR(unitPrice * quantity)}
                </span>
              </button>
            </div>

            <div className="mt-4 flex items-center gap-2 text-xs text-[#4B5563]">
              <MapPin className="w-3.5 h-3.5 shrink-0 text-[#4B5563]" aria-hidden="true" />
              <span>Available for same-day pickup at Vastushree Complex, Market Yard, Pune</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
