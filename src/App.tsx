import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, ExternalLink, MapPin, Search, X } from 'lucide-react';
import {
  AUDIENCES,
  CATEGORIES,
  PRODUCTS,
  STORE_INFO,
  type AudienceGroup,
  type Product,
  type ProductCategory,
  type ProductVariant,
} from './data/catalog';
import { BagDrawer, type BagItem } from './components/BagDrawer';
import { GiftFinderSection } from './components/GiftFinderSection';
import { Navbar } from './components/Navbar';
import { ProductCard } from './components/ProductCard';
import { ProductDetailModal } from './components/ProductDetailModal';
import { ResilientImage } from './components/ResilientImage';
import { VisitStoreSection } from './components/VisitStoreSection';

const BAG_STORAGE_KEY = 'kidults_co_bag_v1';

const STORE_HIGHLIGHTS = [
  {
    title: '6 Curated Worlds',
    detail: 'Collectibles, STEM toys, games, tech accessories, quirky gadgets & lifestyle',
  },
  {
    title: 'Kids & Grown-Ups',
    detail: 'Thoughtfully picked for ages 4 to adult collectors and desk-setup fans',
  },
  {
    title: 'Market Yard, Pune',
    detail: 'Walk in to test gadgets and browse shelves at Vastushree Complex',
  },
  {
    title: 'Gift-Ready Service',
    detail: 'Complimentary in-store gift wrapping and same-day curated hampers',
  },
];

function loadInitialBag(): BagItem[] {
  try {
    const raw = window.localStorage.getItem(BAG_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as BagItem[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory>('All');
  const [selectedAudience, setSelectedAudience] = useState<AudienceGroup>('Everyone');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [bagOpen, setBagOpen] = useState(false);
  const [bagItems, setBagItems] = useState<BagItem[]>(loadInitialBag);
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(BAG_STORAGE_KEY, JSON.stringify(bagItems));
    } catch {
      // Ignore storage quota errors
    }
  }, [bagItems]);

  const bagCount = useMemo(
    () => bagItems.reduce((sum, item) => sum + item.quantity, 0),
    [bagItems]
  );

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return PRODUCTS.filter((product) => {
      const matchesCategory =
        selectedCategory === 'All' || product.category === selectedCategory;
      const matchesAudience =
        selectedAudience === 'Everyone' || product.audience.includes(selectedAudience);
      const matchesQuery =
        query === '' ||
        product.name.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query) ||
        product.shortDescription.toLowerCase().includes(query);
      return matchesCategory && matchesAudience && matchesQuery;
    });
  }, [selectedCategory, selectedAudience, searchQuery]);

  const handleAddToBag = (
    product: Product,
    variant: ProductVariant,
    quantity = 1
  ) => {
    const key = `${product.id}::${variant.id}`;
    const unitPrice = product.price + (variant.priceDelta ?? 0);

    setBagItems((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [...prev, { key, product, variant, unitPrice, quantity }];
    });

    setRecentlyAddedId(product.id);
    window.setTimeout(() => {
      setRecentlyAddedId((curr) => (curr === product.id ? null : curr));
    }, 1200);
  };

  const handleQuickAdd = (product: Product) => {
    const defaultVariant = product.variants[0];
    if (!defaultVariant) return;
    handleAddToBag(product, defaultVariant, 1);
  };

  const handleUpdateQuantity = (key: string, delta: number) => {
    setBagItems((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (key: string) => {
    setBagItems((prev) => prev.filter((item) => item.key !== key));
  };

  const handleClearBag = () => {
    setBagItems([]);
  };

  return (
    <div id="top" className="min-h-screen flex flex-col bg-[#FAFAFB] text-[#111827]">
      {/* Top Bar Contract Header */}
      <Navbar bagCount={bagCount} onOpenBag={() => setBagOpen(true)} />

      <main className="flex-1">
        {/* Section 1: Storefront Split Hero */}
        <section className="bg-white border-b border-[#E4E7EC]">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 lg:pt-14 lg:pb-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
              {/* Left Editorial Pitch */}
              <div className="lg:col-span-5 flex flex-col justify-center">
                <p className="text-xs font-medium text-[#4B5563]">
                  Market Yard, Pune · Vastushree Complex
                </p>
                <h1 className="mt-3 font-display text-[clamp(2.35rem,4vw,3.6rem)] font-bold text-[#111827] leading-[1.06] tracking-tight text-balance">
                  Toys, tech &amp; playful design for kids and adults.
                </h1>
                <p className="mt-5 text-[15px] sm:text-base text-[#4B5563] leading-relaxed max-w-[48ch]">
                  Kidults &amp; Co. is your Pune destination for unique collectibles, board
                  games, educational toys, tech accessories, quirky gadgets, and lifestyle
                  essentials designed to bring more fun to everyday life.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <a
                    href="#catalog"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] rounded-lg bg-[#1D4ED8] text-white text-sm font-medium hover:bg-[#1E40AF] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2"
                  >
                    <span>Explore Catalog</span>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </a>

                  <a
                    href="#visit-store"
                    className="inline-flex items-center gap-1.5 px-3 py-2.5 min-h-[44px] text-sm font-medium text-[#111827] hover:text-[#1D4ED8] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] rounded-lg"
                  >
                    <MapPin className="w-4 h-4 text-[#1D4ED8] shrink-0" aria-hidden="true" />
                    <span>Visit Pune Store</span>
                  </a>
                </div>
              </div>

              {/* Right Storefront Hero Media */}
              <div className="lg:col-span-7">
                <div className="relative h-full min-h-[280px] sm:min-h-[380px] lg:min-h-[440px] rounded-2xl overflow-hidden bg-[#ECEFF3] border border-[#E4E7EC]">
                  <ResilientImage
                    src={STORE_INFO.storefrontImage}
                    alt="Inside Kidults & Co. toy, tech, collectible, and lifestyle store"
                    fallbackLabel="Kidults & Co. — Market Yard, Pune"
                    loading="eager"
                    className="w-full h-full lg:h-full object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Full-Width 4-Column Store Highlights Strip */}
            <div className="mt-12 pt-8 border-t border-[#E4E7EC] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
              {STORE_HIGHLIGHTS.map((item) => (
                <div key={item.title}>
                  <h2 className="font-display text-sm font-semibold text-[#111827]">
                    {item.title}
                  </h2>
                  <p className="mt-1 text-xs sm:text-[13px] text-[#4B5563] leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section 2: Featured Collection & Interactive Catalog */}
        <section id="catalog" className="py-16 sm:py-20">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div>
                <p className="text-xs font-medium text-[#1D4ED8] tracking-wide">
                  In-Store &amp; Ready to Reserve
                </p>
                <h2 className="mt-1.5 font-display text-3xl sm:text-4xl font-bold text-[#111827] tracking-tight text-balance">
                  Featured Collection
                </h2>
              </div>

              {/* Search Input + Audience Filter */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <div className="relative flex-1 sm:w-64">
                  <Search
                    className="w-4 h-4 text-[#6B7280] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search toys, tech, games..."
                    aria-label="Search catalog"
                    className="w-full h-11 pl-10 pr-9 rounded-lg border border-[#E4E7EC] bg-white text-sm text-[#111827] placeholder:text-[#6B7280] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8] focus:border-transparent"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      aria-label="Clear search"
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#6B7280] hover:text-[#111827]"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                <div
                  role="group"
                  aria-label="Filter by age group"
                  className="inline-flex p-1 bg-[#F2F4F7] rounded-lg gap-1 self-start sm:self-auto"
                >
                  {AUDIENCES.map((audience) => {
                    const active = selectedAudience === audience;
                    return (
                      <button
                        key={audience}
                        type="button"
                        onClick={() => setSelectedAudience(audience)}
                        className={`px-3 py-1.5 min-h-[36px] rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] ${
                          active
                            ? 'bg-white text-[#111827] shadow-sm'
                            : 'text-[#4B5563] hover:text-[#111827]'
                        }`}
                      >
                        {audience}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Category Filter Controls */}
            <div className="mt-6 flex items-center justify-between gap-4 border-b border-[#E4E7EC] pb-4 overflow-x-auto">
              <div className="flex items-center gap-2" role="tablist" aria-label="Product categories">
                {CATEGORIES.map((category) => {
                  const active = selectedCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setSelectedCategory(category)}
                      className={`px-3.5 py-2 min-h-[40px] rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] ${
                        active
                          ? 'bg-[#111827] text-white'
                          : 'bg-white text-[#4B5563] border border-[#E4E7EC] hover:text-[#111827] hover:border-[#94A3B8]'
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>

              <span className="hidden sm:inline text-xs text-[#4B5563] tabular-nums whitespace-nowrap shrink-0">
                {filteredProducts.length} {filteredProducts.length === 1 ? 'item' : 'items'}
              </span>
            </div>

            {/* Uniform 3-Column Product Grid */}
            {filteredProducts.length > 0 ? (
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onSelect={setActiveProduct}
                    onQuickAdd={handleQuickAdd}
                    justAdded={recentlyAddedId === product.id}
                  />
                ))}
              </div>
            ) : (
              <div className="mt-10 py-14 px-6 text-center bg-white border border-[#E4E7EC] rounded-2xl">
                <h3 className="font-display text-lg font-semibold text-[#111827]">
                  No matching items found
                </h3>
                <p className="mt-1.5 text-sm text-[#4B5563]">
                  Try clearing your search or switching back to all categories.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory('All');
                    setSelectedAudience('Everyone');
                    setSearchQuery('');
                  }}
                  className="mt-5 px-4 py-2 min-h-[40px] rounded-lg bg-[#1D4ED8] text-white text-xs font-medium hover:bg-[#1E40AF] transition-colors"
                >
                  Reset Filters
                </button>
              </div>
            )}
          </div>
        </section>

        {/* Section 3: Interactive Gift Finder & Story */}
        <GiftFinderSection
          onSelectProduct={setActiveProduct}
          onQuickAdd={handleQuickAdd}
        />

        {/* Section 4: Visit Our Pune Storefront */}
        <VisitStoreSection />
      </main>

      {/* Architectural Footer */}
      <footer className="bg-white border-t border-[#E4E7EC]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-[#E4E7EC]">
            <div className="md:col-span-5">
              <a
                href="#top"
                className="font-display text-xl font-bold tracking-tight text-[#111827]"
              >
                {STORE_INFO.name}
              </a>
              <p className="mt-2.5 text-sm text-[#4B5563] leading-relaxed max-w-[40ch]">
                Fun, creative, and innovative toys, collectibles, board games, tech accessories,
                quirky gadgets, and lifestyle essentials for kids and adults.
              </p>
            </div>

            <div className="md:col-span-3">
              <h3 className="text-xs font-semibold text-[#111827]">Explore</h3>
              <ul className="mt-3 space-y-2 text-sm text-[#4B5563]">
                <li>
                  <a href="#catalog" className="hover:text-[#111827] transition-colors">
                    Featured Catalog
                  </a>
                </li>
                <li>
                  <a href="#gift-finder" className="hover:text-[#111827] transition-colors">
                    Gift Finder
                  </a>
                </li>
                <li>
                  <a href="#visit-store" className="hover:text-[#111827] transition-colors">
                    Store Hours &amp; Directions
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setBagOpen(true)}
                    className="hover:text-[#111827] transition-colors"
                  >
                    Shopping Bag ({bagCount})
                  </button>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4">
              <h3 className="text-xs font-semibold text-[#111827]">Pune Storefront</h3>
              <address className="mt-3 not-italic text-sm text-[#4B5563] leading-relaxed">
                {STORE_INFO.addressLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </address>
              <a
                href={STORE_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-[#1D4ED8] hover:underline"
              >
                <span>View on Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#4B5563]">
            <p>© {new Date().getFullYear()} {STORE_INFO.name} · Market Yard, Pune 411037</p>
            <p>Toys · Collectibles · Games · Tech Accessories · Lifestyle</p>
          </div>
        </div>
      </footer>

      {/* Product Detail Modal */}
      <ProductDetailModal
        product={activeProduct}
        onClose={() => setActiveProduct(null)}
        onAddToBag={handleAddToBag}
      />

      {/* Slide-Over Shopping Bag & Reservation Drawer */}
      <BagDrawer
        isOpen={bagOpen}
        items={bagItems}
        onClose={() => setBagOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearBag={handleClearBag}
      />
    </div>
  );
}
