import { useState } from 'react';
import { Package } from 'lucide-react';

interface ResilientImageProps {
  src?: string;
  alt: string;
  fallbackLabel?: string;
  className?: string;
  loading?: 'eager' | 'lazy';
}

export function ResilientImage({
  src,
  alt,
  fallbackLabel,
  className = '',
  loading = 'lazy',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#ECEFF4] to-[#E2E7EF] text-[#4B5563] p-6 text-center ${className}`}
      >
        <Package className="w-8 h-8 text-[#1D4ED8]/70 mb-2" strokeWidth={1.5} />
        <span className="font-display text-sm font-medium text-[#111827] max-w-[18ch]">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}

export function GiftBoxArtwork({ className = '' }: { className?: string }) {
  return (
    <div
      role="img"
      aria-label="Kidults & Co. Curated Mystery Gift Box"
      className={`relative w-full h-full flex items-center justify-center bg-gradient-to-b from-[#ECEFF3] via-[#E8ECF2] to-[#DCE2EA] overflow-hidden select-none ${className}`}
    >
      {/* Soft architectural studio floor plane */}
      <div
        className="absolute inset-x-0 bottom-0 h-[32%] bg-gradient-to-t from-[#D5DCE5]/70 to-transparent"
        aria-hidden="true"
      />
      {/* Isometric matte gift box studio composition */}
      <svg
        viewBox="0 0 360 270"
        className="relative w-[82%] h-[82%] drop-shadow-[0_18px_22px_rgba(17,24,39,0.12)]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Ground contact shadow */}
        <ellipse cx="180" cy="222" rx="94" ry="18" fill="#111827" fillOpacity="0.11" />

        {/* Box Left Face */}
        <path d="M96 112L180 154V218L96 176V112Z" fill="#1E293B" />
        {/* Box Right Face */}
        <path d="M264 112L180 154V218L264 176V112Z" fill="#0F172A" />

        {/* Subtle Ribbon Strip Left */}
        <path d="M130 129L146 137V201L130 193V129Z" fill="#1D4ED8" />
        {/* Subtle Ribbon Strip Right */}
        <path d="M230 129L214 137V201L230 193V129Z" fill="#2563EB" />

        {/* Box Lid Left Rim */}
        <path d="M88 96L180 142V158L88 112V96Z" fill="#334155" />
        {/* Box Lid Right Rim */}
        <path d="M272 96L180 142V158L272 112V96Z" fill="#1E293B" />
        {/* Box Lid Top Face */}
        <path d="M180 50L272 96L180 142L88 96L180 50Z" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1" />

        {/* Crossed Cobalt Ribbon on Top Face */}
        <path d="M126 77L142 69L234 115L218 123L126 77Z" fill="#1D4ED8" />
        <path d="M234 77L218 69L126 115L142 123L234 77Z" fill="#2563EB" />

        {/* Minimalist Center Seal Card */}
        <path d="M180 78L212 94L180 110L148 94L180 78Z" fill="#FFFFFF" stroke="#1D4ED8" strokeWidth="1.5" />
        <text
          x="180"
          y="97"
          textAnchor="middle"
          fill="#111827"
          fontSize="9"
          fontWeight="700"
          fontFamily="Bricolage Grotesque, sans-serif"
          letterSpacing="0.06em"
        >
          K&amp;C
        </text>

        {/* Companion Mini Mystery Tag Card leaning beside box */}
        <g transform="translate(226, 166) rotate(-8)">
          <rect width="58" height="36" rx="4" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1" />
          <rect x="8" y="9" width="24" height="3.5" rx="1.75" fill="#1D4ED8" />
          <rect x="8" y="17" width="40" height="2.5" rx="1.25" fill="#94A3B8" />
          <rect x="8" y="23" width="32" height="2.5" rx="1.25" fill="#CBD5E1" />
        </g>
      </svg>
    </div>
  );
}
