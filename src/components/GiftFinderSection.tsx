import { useState } from 'react';
import { ArrowRight, Plus } from 'lucide-react';
import {
  formatINR,
  PRODUCTS,
  type GiftOccasion,
  type Product,
} from '../data/catalog';
import { GiftBoxArtwork, ResilientImage } from './ResilientImage';

interface GiftFinderSectionProps {
  onSelectProduct: (product: Product) => void;
  onQuickAdd: (product: Product) => void;
}

const OCCASIONS: GiftOccasion[] = [
  'Birthday',
  'Creative Play',
  'Smart Desk',
  'Family Game Night',
];

const RECIPIENTS: { id: 'Kids (4–12)' | 'Teens & Adults'; label: string }[] = [
  { id: 'Kids (4–12)', label: 'Kids (4–12)' },
  { id: 'Teens & Adults', label: 'Teens & Adults' },
];

export function GiftFinderSection({
  onSelectProduct,
  onQuickAdd,
}: GiftFinderSectionProps) {
  const [recipient, setRecipient] = useState<'Kids (4–12)' | 'Teens & Adults'>('Teens & Adults');
  const [occasion, setOccasion] = useState<GiftOccasion>('Smart Desk');

  const matches = PRODUCTS.filter(
    (p) => p.audience.includes(recipient) && p.occasions.includes(occasion)
  );
  const displayProducts =
    matches.length > 0
      ? matches.slice(0, 2)
      : PRODUCTS.filter((p) => p.audience.includes(recipient)).slice(0, 2);

  return (
    <section
      id="gift-finder"
      className="py-16 sm:py-20 border-t border-[#E4E7EC] bg-white"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: About & Gift Finder Controls */}
          <div id="about" className="lg:col-span-5">
            <p className="text-xs font-medium text-[#1D4ED8] tracking-wide">
              Curated for Every Age
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#111827] tracking-tight text-balance">
              Find the right gift in seconds.
            </h2>
            <p className="mt-4 text-[15px] text-[#4B5563] leading-relaxed">
              Kidults &amp; Co. brings together creative educational toys, collector figures,
              board games, tech accessories, and everyday lifestyle gadgets under one roof in
              Pune—whether you are treating yourself or picking out a standout gift.
            </p>

            {/* Step 1: Recipient */}
            <div className="mt-7">
              <span className="block text-xs font-medium text-[#111827] mb-2.5">
                1. Who are you shopping for?
              </span>
              <div className="inline-flex p-1 bg-[#F2F4F7] rounded-lg gap-1">
                {RECIPIENTS.map((item) => {
                  const active = recipient === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setRecipient(item.id)}
                      className={`px-3.5 py-2 min-h-[40px] rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] ${
                        active
                          ? 'bg-white text-[#111827] shadow-sm'
                          : 'text-[#4B5563] hover:text-[#111827]'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Occasion */}
            <div className="mt-5">
              <span className="block text-xs font-medium text-[#111827] mb-2.5">
                2. Pick the vibe or occasion
              </span>
              <div className="flex flex-wrap gap-2">
                {OCCASIONS.map((item) => {
                  const active = occasion === item;
                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setOccasion(item)}
                      className={`px-3.5 py-2 min-h-[40px] rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] ${
                        active
                          ? 'bg-[#1D4ED8] text-white border-[#1D4ED8]'
                          : 'bg-white text-[#374151] border-[#E4E7EC] hover:border-[#94A3B8]'
                      }`}
                    >
                      {item}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column: Instant Tailored Picks */}
          <div className="lg:col-span-7">
            <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#E4E7EC]">
              <div className="text-xs text-[#4B5563]">
                <span>Recommended picks</span>
                <span aria-hidden="true" className="mx-2">·</span>
                <span className="text-[#111827] font-medium">
                  {recipient} / {occasion}
                </span>
              </div>
              <a
                href="#catalog"
                className="inline-flex items-center gap-1 text-xs font-medium text-[#1D4ED8] hover:underline whitespace-nowrap shrink-0"
              >
                <span>Browse all</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {displayProducts.map((product) => (
                <div
                  key={product.id}
                  className="flex flex-col bg-[#FAFAFB] border border-[#E4E7EC] rounded-xl overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => onSelectProduct(product)}
                    className="aspect-[4/3] w-full bg-[#ECEFF3] overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#1D4ED8]"
                  >
                    {product.isGiftBoxVisual ? (
                      <GiftBoxArtwork />
                    ) : (
                      <ResilientImage
                        src={product.image}
                        alt={product.name}
                        fallbackLabel={product.name}
                        className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-300"
                      />
                    )}
                  </button>

                  <div className="p-4 flex flex-col flex-1">
                    <div className="text-xs text-[#4B5563]">
                      {product.category} · {product.ageLabel}
                    </div>
                    <button
                      type="button"
                      onClick={() => onSelectProduct(product)}
                      className="mt-1 text-left font-display text-base font-semibold text-[#111827] hover:text-[#1D4ED8] transition-colors"
                    >
                      {product.name}
                    </button>
                    <p className="mt-1.5 text-xs text-[#4B5563] leading-relaxed line-clamp-2">
                      {product.shortDescription}
                    </p>

                    <div className="mt-auto pt-4 flex items-center justify-between gap-3">
                      <span className="text-sm font-semibold text-[#111827] tabular-nums">
                        {formatINR(product.price)}
                      </span>
                      <button
                        type="button"
                        onClick={() => onQuickAdd(product)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 min-h-[36px] rounded-lg bg-white border border-[#E4E7EC] text-xs font-medium text-[#111827] hover:border-[#1D4ED8] hover:text-[#1D4ED8] transition-colors whitespace-nowrap shrink-0"
                      >
                        <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Add</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
