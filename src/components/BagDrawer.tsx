import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, MapPin, ShoppingBag, Trash2, Truck, X } from 'lucide-react';
import { formatINR, STORE_INFO, type Product, type ProductVariant } from '../data/catalog';
import { GiftBoxArtwork, ResilientImage } from './ResilientImage';

export interface BagItem {
  key: string;
  product: Product;
  variant: ProductVariant;
  unitPrice: number;
  quantity: number;
}

interface OrderConfirmation {
  orderNumber: string;
  customerName: string;
  phone: string;
  fulfillment: 'pickup' | 'delivery';
  address?: string;
  giftNote?: string;
  itemCount: number;
  total: number;
}

interface BagDrawerProps {
  isOpen: boolean;
  items: BagItem[];
  onClose: () => void;
  onUpdateQuantity: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onClearBag: () => void;
}

export function BagDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearBag,
}: BagDrawerProps) {
  const [step, setStep] = useState<'bag' | 'checkout' | 'confirmed'>('bag');
  const [fulfillment, setFulfillment] = useState<'pickup' | 'delivery'>('pickup');
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [pincode, setPincode] = useState('411037');
  const [giftWrap, setGiftWrap] = useState(false);
  const [giftNote, setGiftNote] = useState('');
  const [formError, setFormError] = useState('');
  const [confirmation, setConfirmation] = useState<OrderConfirmation | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen && items.length > 0 && step === 'confirmed') {
      setStep('bag');
    }
  }, [isOpen, items.length, step]);

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const qualifiesFreeDelivery = subtotal >= STORE_INFO.freeDeliveryThreshold;
  const deliveryFee = fulfillment === 'delivery' && !qualifiesFreeDelivery && items.length > 0 ? 99 : 0;
  const grandTotal = subtotal + deliveryFee;

  const handleCheckoutSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = customerName.trim();
    const cleanedPhone = phone.replace(/\D/g, '');

    if (trimmedName.length < 2) {
      setFormError('Please enter your full name.');
      return;
    }
    if (cleanedPhone.length < 10) {
      setFormError('Please enter a valid 10-digit phone number.');
      return;
    }
    if (fulfillment === 'delivery' && address.trim().length < 6) {
      setFormError('Please enter your Pune delivery address.');
      return;
    }

    setFormError('');
    const orderNum = `KC-${Math.floor(1000 + Math.random() * 9000)}`;
    setConfirmation({
      orderNumber: orderNum,
      customerName: trimmedName,
      phone: phone.trim(),
      fulfillment,
      address: fulfillment === 'delivery' ? `${address.trim()}, Pune ${pincode.trim()}` : undefined,
      giftNote: giftWrap ? giftNote.trim() || 'Complimentary gift wrap requested' : undefined,
      itemCount: totalCount,
      total: grandTotal,
    });
    onClearBag();
    setStep('confirmed');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#111827]/50 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-white h-full flex flex-col shadow-2xl border-l border-[#E4E7EC]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="px-6 py-4 border-b border-[#E4E7EC] flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-4 h-4 text-[#1D4ED8]" aria-hidden="true" />
            <h2 className="font-display text-lg font-bold text-[#111827]">
              {step === 'bag' && `Your Bag (${totalCount})`}
              {step === 'checkout' && 'Pickup & Delivery Details'}
              {step === 'confirmed' && 'Order Confirmed'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close shopping bag"
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg text-[#4B5563] hover:bg-[#F2F4F7] hover:text-[#111827] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Drawer Content */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {step === 'confirmed' && confirmation ? (
            <div className="py-6">
              <div className="w-12 h-12 rounded-xl bg-[#1D4ED8]/10 text-[#1D4ED8] flex items-center justify-center">
                <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
              </div>
              <h3 className="mt-4 font-display text-2xl font-bold text-[#111827]">
                Order #{confirmation.orderNumber} Confirmed
              </h3>
              <p className="mt-2 text-sm text-[#4B5563] leading-relaxed">
                Thank you, {confirmation.customerName}. Your request for {confirmation.itemCount}{' '}
                {confirmation.itemCount === 1 ? 'item' : 'items'} is queued with our Market Yard,
                Pune store team.
              </p>

              <dl className="mt-6 border-t border-b border-[#E4E7EC] py-4 space-y-3 text-sm">
                <div className="flex justify-between gap-4">
                  <dt className="text-[#4B5563]">Fulfillment</dt>
                  <dd className="font-medium text-[#111827] text-right">
                    {confirmation.fulfillment === 'pickup'
                      ? 'In-Store Pickup (Market Yard)'
                      : 'Pune Local Delivery (COD)'}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#4B5563]">Contact Phone</dt>
                  <dd className="font-medium text-[#111827] tabular-nums">{confirmation.phone}</dd>
                </div>
                {confirmation.address && (
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#4B5563]">Delivery Address</dt>
                    <dd className="font-medium text-[#111827] text-right max-w-[65%]">
                      {confirmation.address}
                    </dd>
                  </div>
                )}
                {confirmation.giftNote && (
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#4B5563]">Gift Wrapping</dt>
                    <dd className="font-medium text-[#111827] text-right max-w-[65%]">
                      {confirmation.giftNote}
                    </dd>
                  </div>
                )}
                <div className="flex justify-between gap-4 pt-2 border-t border-[#F2F4F7]">
                  <dt className="font-semibold text-[#111827]">Payable Total</dt>
                  <dd className="font-bold text-[#111827] tabular-nums">
                    {formatINR(confirmation.total)}
                  </dd>
                </div>
              </dl>

              {confirmation.fulfillment === 'pickup' && (
                <div className="mt-5 p-4 rounded-xl bg-[#FAFAFB] border border-[#E4E7EC] text-xs text-[#374151] leading-relaxed">
                  <span className="font-semibold text-[#111827] block mb-1">
                    Pickup Location
                  </span>
                  {STORE_INFO.fullAddress}
                </div>
              )}

              <button
                type="button"
                onClick={() => {
                  setStep('bag');
                  onClose();
                }}
                className="mt-6 w-full py-2.5 px-4 min-h-[44px] rounded-lg bg-[#1D4ED8] text-white text-sm font-medium hover:bg-[#1E40AF] transition-colors"
              >
                Continue Browsing
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="w-12 h-12 rounded-xl bg-[#F2F4F7] text-[#4B5563] flex items-center justify-center">
                <ShoppingBag className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="mt-4 font-display text-lg font-semibold text-[#111827]">
                Your bag is empty
              </h3>
              <p className="mt-1.5 text-sm text-[#4B5563] max-w-[28ch]">
                Add collectibles, STEM toys, games, or quirky desk gadgets to reserve for store
                pickup or local Pune delivery.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-6 px-5 py-2.5 min-h-[44px] rounded-lg bg-[#1D4ED8] text-white text-sm font-medium hover:bg-[#1E40AF] transition-colors"
              >
                Explore Catalog
              </button>
            </div>
          ) : step === 'bag' ? (
            <div className="space-y-4">
              {/* Free Pune Delivery Notice */}
              <div className="p-3.5 rounded-xl bg-[#FAFAFB] border border-[#E4E7EC] text-xs text-[#374151]">
                {qualifiesFreeDelivery ? (
                  <span>
                    <strong className="text-[#111827]">Unlocked:</strong> Free Pune local delivery
                    &amp; complimentary in-store gift wrapping.
                  </span>
                ) : (
                  <span>
                    Add{' '}
                    <strong className="text-[#111827] tabular-nums">
                      {formatINR(STORE_INFO.freeDeliveryThreshold - subtotal)}
                    </strong>{' '}
                    more for free Pune local delivery, or choose free pickup at Market Yard.
                  </span>
                )}
              </div>

              {/* Line Items */}
              <ul className="divide-y divide-[#E4E7EC]">
                {items.map((item) => (
                  <li key={item.key} className="py-4 flex gap-4">
                    <div className="w-20 h-16 rounded-lg bg-[#ECEFF3] overflow-hidden shrink-0 border border-[#E4E7EC]">
                      {item.product.isGiftBoxVisual ? (
                        <GiftBoxArtwork />
                      ) : (
                        <ResilientImage
                          src={item.product.image}
                          alt={item.product.name}
                          fallbackLabel={item.product.name}
                          className="w-full h-full object-cover"
                        />
                      )}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-display text-sm font-semibold text-[#111827] leading-snug">
                          {item.product.name}
                        </h3>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.key)}
                          aria-label={`Remove ${item.product.name}`}
                          className="text-[#6B7280] hover:text-[#DC2626] p-1 transition-colors shrink-0"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <p className="text-xs text-[#4B5563] mt-0.5">{item.variant.label}</p>

                      <div className="mt-2.5 flex items-center justify-between gap-3">
                        <div className="inline-flex items-center border border-[#E4E7EC] rounded-md bg-[#FAFAFB]">
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.key, -1)}
                            aria-label={`Decrease quantity for ${item.product.name}`}
                            className="w-8 h-8 flex items-center justify-center text-sm text-[#111827] hover:bg-[#E4E7EC]/60"
                          >
                            −
                          </button>
                          <span className="w-8 text-center text-xs font-medium tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.key, 1)}
                            aria-label={`Increase quantity for ${item.product.name}`}
                            className="w-8 h-8 flex items-center justify-center text-sm text-[#111827] hover:bg-[#E4E7EC]/60"
                          >
                            +
                          </button>
                        </div>

                        <span className="text-sm font-semibold text-[#111827] tabular-nums">
                          {formatINR(item.unitPrice * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            /* Checkout Form */
            <form id="bag-checkout-form" onSubmit={handleCheckoutSubmit} className="space-y-5">
              {/* Fulfillment Mode */}
              <div>
                <span className="block text-xs font-medium text-[#111827] mb-2">
                  How would you like to receive your order?
                </span>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setFulfillment('pickup')}
                    className={`p-3 rounded-xl border text-left transition-colors ${
                      fulfillment === 'pickup'
                        ? 'border-[#1D4ED8] bg-[#1D4ED8]/6 text-[#111827]'
                        : 'border-[#E4E7EC] bg-white text-[#4B5563] hover:border-[#94A3B8]'
                    }`}
                  >
                    <MapPin className="w-4 h-4 text-[#1D4ED8] mb-1.5" aria-hidden="true" />
                    <span className="block text-xs font-semibold text-[#111827]">
                      Store Pickup
                    </span>
                    <span className="block text-[11px] text-[#4B5563] mt-0.5">
                      Free · Market Yard
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setFulfillment('delivery')}
                    className={`p-3 rounded-xl border text-left transition-colors ${
                      fulfillment === 'delivery'
                        ? 'border-[#1D4ED8] bg-[#1D4ED8]/6 text-[#111827]'
                        : 'border-[#E4E7EC] bg-white text-[#4B5563] hover:border-[#94A3B8]'
                    }`}
                  >
                    <Truck className="w-4 h-4 text-[#1D4ED8] mb-1.5" aria-hidden="true" />
                    <span className="block text-xs font-semibold text-[#111827]">
                      Pune COD Delivery
                    </span>
                    <span className="block text-[11px] text-[#4B5563] mt-0.5 tabular-nums">
                      {qualifiesFreeDelivery ? 'Free' : formatINR(99)} · Pay on Delivery
                    </span>
                  </button>
                </div>
              </div>

              <div>
                <label
                  htmlFor="checkout-name"
                  className="block text-xs font-medium text-[#111827] mb-1.5"
                >
                  Full Name
                </label>
                <input
                  id="checkout-name"
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Aarav Deshmukh"
                  className="w-full h-11 px-3.5 rounded-lg border border-[#E4E7EC] bg-white text-sm text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8] focus:border-transparent"
                />
              </div>

              <div>
                <label
                  htmlFor="checkout-phone"
                  className="block text-xs font-medium text-[#111827] mb-1.5"
                >
                  Phone Number (WhatsApp / Call)
                </label>
                <input
                  id="checkout-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98220 00000"
                  className="w-full h-11 px-3.5 rounded-lg border border-[#E4E7EC] bg-white text-sm text-[#111827] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#1D4ED8] focus:border-transparent"
                />
              </div>

              {fulfillment === 'delivery' && (
                <div className="space-y-4">
                  <div>
                    <label
                      htmlFor="checkout-address"
                      className="block text-xs font-medium text-[#111827] mb-1.5"
                    >
                      Pune Delivery Address
                    </label>
                    <textarea
                      id="checkout-address"
                      rows={2}
                      required
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="Flat / Society, Street, Locality in Pune"
                      className="w-full p-3 rounded-lg border border-[#E4E7EC] bg-white text-sm text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8] focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="checkout-pin"
                      className="block text-xs font-medium text-[#111827] mb-1.5"
                    >
                      Postal Code
                    </label>
                    <input
                      id="checkout-pin"
                      type="text"
                      value={pincode}
                      onChange={(e) => setPincode(e.target.value)}
                      placeholder="411037"
                      className="w-full h-11 px-3.5 rounded-lg border border-[#E4E7EC] bg-white text-sm text-[#111827] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#1D4ED8] focus:border-transparent"
                    />
                  </div>
                </div>
              )}

              {/* Complimentary Gift Wrap Option */}
              <div className="pt-2 border-t border-[#E4E7EC]">
                <label className="flex items-center gap-2.5 text-sm text-[#111827] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={giftWrap}
                    onChange={(e) => setGiftWrap(e.target.checked)}
                    className="w-4 h-4 rounded border-[#CBD5E1] text-[#1D4ED8] focus:ring-[#1D4ED8]"
                  />
                  <span>Add complimentary gift wrapping &amp; note</span>
                </label>

                {giftWrap && (
                  <input
                    type="text"
                    value={giftNote}
                    onChange={(e) => setGiftNote(e.target.value)}
                    placeholder="Short message for the gift tag..."
                    className="mt-2.5 w-full h-10 px-3 rounded-lg border border-[#E4E7EC] bg-[#FAFAFB] text-sm text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]"
                  />
                )}
              </div>

              {formError && (
                <p role="alert" className="text-xs font-medium text-[#DC2626]">
                  {formError}
                </p>
              )}
            </form>
          )}
        </div>

        {/* Drawer Footer */}
        {items.length > 0 && step !== 'confirmed' && (
          <div className="px-6 py-5 border-t border-[#E4E7EC] bg-[#FAFAFB]">
            <dl className="space-y-1.5 text-sm">
              <div className="flex justify-between text-[#4B5563]">
                <dt>Subtotal</dt>
                <dd className="tabular-nums">{formatINR(subtotal)}</dd>
              </div>
              <div className="flex justify-between text-[#4B5563]">
                <dt>
                  {fulfillment === 'pickup' ? 'Market Yard Pickup' : 'Pune Local Delivery'}
                </dt>
                <dd className="tabular-nums">
                  {deliveryFee === 0 ? 'Free' : formatINR(deliveryFee)}
                </dd>
              </div>
              <div className="flex justify-between pt-2 border-t border-[#E4E7EC] font-semibold text-[#111827]">
                <dt>Total (Pay at Store / COD)</dt>
                <dd className="tabular-nums">{formatINR(grandTotal)}</dd>
              </div>
            </dl>

            <div className="mt-4 flex gap-2.5">
              {step === 'checkout' && (
                <button
                  type="button"
                  onClick={() => setStep('bag')}
                  className="px-4 py-2.5 min-h-[44px] rounded-lg border border-[#E4E7EC] bg-white text-sm font-medium text-[#111827] hover:bg-[#F2F4F7] transition-colors whitespace-nowrap"
                >
                  Back
                </button>
              )}

              {step === 'bag' ? (
                <button
                  type="button"
                  onClick={() => setStep('checkout')}
                  className="flex-1 py-2.5 px-4 min-h-[44px] rounded-lg bg-[#1D4ED8] text-white text-sm font-medium hover:bg-[#1E40AF] transition-colors whitespace-nowrap"
                >
                  Reserve for Pickup or COD
                </button>
              ) : (
                <button
                  type="submit"
                  form="bag-checkout-form"
                  className="flex-1 py-2.5 px-4 min-h-[44px] rounded-lg bg-[#1D4ED8] text-white text-sm font-medium hover:bg-[#1E40AF] transition-colors whitespace-nowrap"
                >
                  Confirm Reservation · {formatINR(grandTotal)}
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
