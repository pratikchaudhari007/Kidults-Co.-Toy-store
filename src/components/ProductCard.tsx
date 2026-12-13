import { Check, Plus } from 'lucide-react';
import { formatINR, type Product } from '../data/catalog';
import { GiftBoxArtwork, ResilientImage } from './ResilientImage';

interface ProductCardProps {
  product: Product;
  onSelect: (product: Product) => void;
  onQuickAdd: (product: Product) => void;
  justAdded: boolean;
}

export function ProductCard({
  product,
  onSelect,
  onQuickAdd,
  justAdded,
}: ProductCardProps) {
  return (
    <article className="group flex flex-col bg-white border border-[#E4E7EC] rounded-xl overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_28px_-12px_rgba(17,24,39,0.14)]">
      {/* Uniform 4:3 Media Frame */}
      <button
        type="button"
        onClick={() => onSelect(product)}
        aria-label={`View details for ${product.name}`}
        className="relative aspect-[4/3] w-full bg-[#ECEFF3] overflow-hidden text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#1D4ED8]"
      >
        {product.isGiftBoxVisual ? (
          <GiftBoxArtwork className="transition-transform duration-300 group-hover:scale-[1.03]" />
        ) : (
          <ResilientImage
            src={product.image}
            alt={product.name}
            fallbackLabel={product.name}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        )}
      </button>

      {/* Identical Card Field Order */}
      <div className="p-5 flex flex-col flex-1">
        {/* Clean Unboxed Metadata */}
        <div className="flex items-center gap-2 text-xs text-[#4B5563]">
          <span>{product.category}</span>
          <span aria-hidden="true">·</span>
          <span>{product.ageLabel}</span>
        </div>

        <button
          type="button"
          onClick={() => onSelect(product)}
          className="mt-2 text-left font-display text-base font-semibold text-[#111827] leading-snug hover:text-[#1D4ED8] transition-colors focus-visible:outline-none focus-visible:underline"
        >
          {product.name}
        </button>

        <p className="mt-1.5 text-sm text-[#4B5563] leading-relaxed line-clamp-2">
          {product.shortDescription}
        </p>

        {/* Aligned Baseline Footer */}
        <div className="mt-auto pt-4 flex items-center justify-between gap-4 border-t border-[#F2F4F7]">
          <div className="flex flex-col">
            <span className="text-[15px] font-semibold text-[#111827] tabular-nums">
              {formatINR(product.price)}
            </span>
            <span className="text-xs text-[#4B5563]">{product.availability}</span>
          </div>

          <button
            type="button"
            onClick={() => onQuickAdd(product)}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] rounded-lg text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-1 ${
              justAdded
                ? 'bg-[#111827] text-white'
                : 'bg-[#F2F4F7] text-[#111827] hover:bg-[#1D4ED8] hover:text-white'
            }`}
          >
            {justAdded ? (
              <>
                <Check className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Added</span>
              </>
            ) : (
              <>
                <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Add to Bag</span>
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}
