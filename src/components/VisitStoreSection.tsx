import { useState } from 'react';
import { Check, Clock, Copy, ExternalLink, MapPin, Navigation } from 'lucide-react';
import { STORE_INFO } from '../data/catalog';
import { ResilientImage } from './ResilientImage';

export function VisitStoreSection() {
  const [viewMode, setViewMode] = useState<'storefront' | 'map'>('storefront');
  const [copied, setCopied] = useState(false);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(STORE_INFO.fullAddress);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback for restricted clipboard contexts
      const textarea = document.createElement('textarea');
      textarea.value = STORE_INFO.fullAddress;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <section
      id="visit-store"
      className="py-16 sm:py-20 border-t border-[#E4E7EC] bg-[#FAFAFB]"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Column: Address, Hours & Directions */}
          <div className="lg:col-span-5 flex flex-col justify-between bg-white border border-[#E4E7EC] rounded-2xl p-6 sm:p-8">
            <div>
              <p className="text-xs font-medium text-[#1D4ED8] tracking-wide">
                Visit Our Storefront
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-[34px] font-bold text-[#111827] tracking-tight leading-tight text-balance">
                Explore everything in person in Market Yard, Pune.
              </h2>
              <p className="mt-3 text-sm text-[#4B5563] leading-relaxed">
                Drop by to test mechanical desk gadgets, browse collector shelves, and try out
                board games and educational kits before you buy.
              </p>

              {/* Address Block */}
              <div className="mt-7 pt-6 border-t border-[#E4E7EC] space-y-5">
                <div className="flex items-start gap-3">
                  <MapPin
                    className="w-4 h-4 text-[#1D4ED8] mt-1 shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="text-xs font-semibold text-[#111827]">Store Address</h3>
                    <address className="mt-1 not-italic text-sm text-[#374151] leading-relaxed">
                      {STORE_INFO.addressLines.map((line) => (
                        <span key={line} className="block">
                          {line}
                        </span>
                      ))}
                    </address>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock
                    className="w-4 h-4 text-[#1D4ED8] mt-1 shrink-0"
                    aria-hidden="true"
                  />
                  <div className="w-full">
                    <h3 className="text-xs font-semibold text-[#111827]">Store Hours</h3>
                    <dl className="mt-1 space-y-1 text-sm text-[#374151]">
                      {STORE_INFO.hours.map((row) => (
                        <div
                          key={row.days}
                          className="flex items-center justify-between gap-4"
                        >
                          <dt className="text-[#4B5563]">{row.days}</dt>
                          <dd className="font-medium text-[#111827] tabular-nums">
                            {row.time}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-8 pt-6 border-t border-[#E4E7EC] flex flex-wrap items-center gap-3">
              <a
                href={STORE_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] rounded-lg bg-[#1D4ED8] text-white text-sm font-medium hover:bg-[#1E40AF] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2"
              >
                <Navigation className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Directions &amp; Store Photos</span>
              </a>

              <button
                type="button"
                onClick={handleCopyAddress}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] rounded-lg bg-[#F2F4F7] text-[#111827] text-sm font-medium hover:bg-[#E4E7EC] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-[#1D4ED8] shrink-0" aria-hidden="true" />
                    <span>Address Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Copy Address</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right Column: Storefront Preview / Interactive Map Switcher */}
          <div className="lg:col-span-7 flex flex-col bg-white border border-[#E4E7EC] rounded-2xl overflow-hidden">
            {/* Switcher Header */}
            <div className="px-5 py-3.5 border-b border-[#E4E7EC] flex flex-wrap items-center justify-between gap-3">
              <div className="inline-flex p-1 bg-[#F2F4F7] rounded-lg gap-1">
                <button
                  type="button"
                  onClick={() => setViewMode('storefront')}
                  className={`px-3 py-1.5 min-h-[36px] rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    viewMode === 'storefront'
                      ? 'bg-white text-[#111827] shadow-sm'
                      : 'text-[#4B5563] hover:text-[#111827]'
                  }`}
                >
                  Storefront View
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('map')}
                  className={`px-3 py-1.5 min-h-[36px] rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    viewMode === 'map'
                      ? 'bg-white text-[#111827] shadow-sm'
                      : 'text-[#4B5563] hover:text-[#111827]'
                  }`}
                >
                  Interactive Map
                </button>
              </div>

              <a
                href={STORE_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1D4ED8] hover:underline whitespace-nowrap shrink-0"
              >
                <span>Open Google Maps Gallery</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>

            {/* Media Viewport */}
            <div className="relative flex-1 min-h-[340px] lg:min-h-[420px] bg-[#ECEFF3]">
              {viewMode === 'storefront' ? (
                <>
                  <ResilientImage
                    src={STORE_INFO.storefrontImage}
                    alt="Kidults & Co. toys, collectibles, tech gadgets, and board games storefront in Market Yard, Pune"
                    fallbackLabel="Kidults & Co. — Market Yard, Pune"
                    className="w-full h-full object-cover"
                  />
                  {/* Measured contrast scrim for overlaid store caption */}
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/45 to-transparent p-6 pt-16 text-white">
                    <p className="text-xs text-white/85">
                      Vastushree Complex · C&apos; Wing · 45/46
                    </p>
                    <p className="mt-1 font-display text-lg font-semibold leading-snug">
                      Pitale Nagar Colony, Burhani Colony, Market Yard, Pune 411037
                    </p>
                  </div>
                </>
              ) : (
                <iframe
                  title="Kidults & Co. Location Map — Market Yard, Pune"
                  src={STORE_INFO.googleMapsEmbedUrl}
                  className="w-full h-full min-h-[360px] lg:min-h-[420px] border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
