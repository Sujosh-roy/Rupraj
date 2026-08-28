import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import {
  X,
  Trash2,
  Plus,
  Minus,
  ShoppingBag,
  ArrowRight,
  Truck,
  Sparkles,
  ShieldCheck,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const CartDrawer: React.FC = () => {
  const {
    isCartOpen,
    setIsCartOpen,
    cart,
    cartCount,
    cartSubtotal,
    updateQuantity,
    removeFromCart,
    setIsCheckoutOpen,
    deliveryZones,
    language,
    t,
    formatPrice,
    formatNumber,
  } = useStore();

  const [selectedZoneId, setSelectedZoneId] = useState(deliveryZones[0]?.id || 'dhaka_inside');

  if (!isCartOpen) return null;

  const currentZone = deliveryZones.find((z) => z.id === selectedZoneId) || deliveryZones[0] || {
    id: 'dhaka_inside',
    name: 'Inside Dhaka',
    nameBn: 'ঢাকা সদর (ভিতরে)',
    charge: 60,
  };

  const deliveryCharge = cartCount > 0 ? currentZone.charge : 0;
  const grandTotal = cartSubtotal + deliveryCharge;

  // Free shipping threshold ৳2500
  const freeShippingThreshold = 2500;
  const progressPercent = Math.min(100, Math.round((cartSubtotal / freeShippingThreshold) * 100));
  const remainingForFree = Math.max(0, freeShippingThreshold - cartSubtotal);

  const handleProceedToCheckout = () => {
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  return (
    <AnimatePresence>
      <div
        id="cart-drawer-overlay"
        className="fixed inset-0 z-50 overflow-hidden bg-black/50 backdrop-blur-xs flex justify-end"
        onClick={() => setIsCartOpen(false)}
      >
        <motion.div
          id="cart-drawer-content"
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          onClick={(e) => e.stopPropagation()}
          className="w-full max-w-md bg-white/85 backdrop-blur-2xl border-l border-white/80 h-full shadow-2xl flex flex-col justify-between"
        >
          {/* Header */}
          <div className="p-4 sm:p-5 border-b border-white/60 flex items-center justify-between bg-white/60 backdrop-blur-md">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-[#F25F5C]/15 flex items-center justify-center text-[#F25F5C]">
                <ShoppingBag className="w-4 h-4" />
              </div>
              <div>
                <h2 className="text-base font-bold text-[#1E1E24]">
                  {t('shoppingBag')} ({formatNumber(cartCount)})
                </h2>
                <span className="text-[11px] text-gray-500">
                  {language === 'bn' ? 'নির্বাচিত প্রিমিয়াম ফ্যাশন পণ্য' : 'Selected premium fashion pieces'}
                </span>
              </div>
            </div>

            <button
              id="close-cart-btn"
              onClick={() => setIsCartOpen(false)}
              className="p-2 rounded-full text-gray-500 hover:bg-white/80 transition-colors"
              aria-label="Close cart"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Free Shipping Progress Indicator */}
          {cartCount > 0 && (
            <div className="px-5 py-3 bg-[#FFF6F5]/80 backdrop-blur-md border-b border-[#F25F5C]/10 text-xs">
              <div className="flex items-center justify-between font-bold text-[#1E1E24] mb-1.5">
                <span className="flex items-center gap-1.5 text-[#F25F5C]">
                  <Truck className="w-4 h-4" />
                  {remainingForFree > 0
                    ? (language === 'bn'
                        ? `ফ্রি ডেলিভারির জন্য আরও ${formatPrice(remainingForFree)} টাকার শপ করুন!`
                        : `Add ${formatPrice(remainingForFree)} more for Free Shipping!`)
                    : (language === 'bn' ? '🎉 অভিনন্দন! আপনি ফ্রি ডেলিভারি পাচ্ছেন!' : '🎉 Congratulations! You get Free Delivery!')}
                </span>
                <span className="text-[10px] text-gray-500 font-semibold">{formatNumber(progressPercent)}%</span>
              </div>
              <div className="w-full h-1.5 bg-gray-200/80 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-[#F25F5C] to-[#E04E4B] rounded-full transition-all duration-500"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>
          )}

          {/* Cart Item List */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
            {cart.length === 0 ? (
              <div className="text-center py-20 flex flex-col items-center">
                <div className="w-20 h-20 rounded-full bg-white/60 backdrop-blur-md border border-white/80 flex items-center justify-center text-gray-400 mb-4 shadow-sm">
                  <ShoppingBag className="w-8 h-8" />
                </div>
                <h3 className="text-base font-bold text-gray-800 mb-1">
                  {t('emptyCartTitle')}
                </h3>
                <p className="text-xs text-gray-500 max-w-xs mb-6">
                  {t('emptyCartDesc')}
                </p>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="px-6 py-2.5 rounded-full bg-[#F25F5C] text-white text-xs font-bold shadow-md hover:bg-[#E04E4B] transition-all"
                >
                  {t('startShopping')}
                </button>
              </div>
            ) : (
              cart.map((item) => (
                <div
                  key={item.id}
                  className="p-3 bg-white/60 backdrop-blur-md rounded-2xl border border-white/80 flex gap-3 items-center group relative shadow-2xs"
                >
                  {/* Thumbnail */}
                  <img
                    src={item.product.images[0]}
                    alt={language === 'bn' ? item.product.bengaliName : item.product.name}
                    className="w-18 h-22 object-cover rounded-xl bg-white shadow-2xs flex-none"
                  />

                  {/* Details */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-1">
                      <h4 className="text-xs font-bold text-[#1E1E24] line-clamp-1">
                        {language === 'bn' ? item.product.bengaliName : item.product.name}
                      </h4>
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="text-gray-400 hover:text-red-500 p-1 transition-colors"
                        aria-label="Remove item"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    {/* Size & Color Badges */}
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-[10px] bg-white/80 px-2 py-0.5 rounded-md border border-white/80 font-semibold text-gray-600">
                        {t('size')}: {item.selectedSize}
                      </span>
                      <span className="text-[10px] bg-white/80 px-2 py-0.5 rounded-md border border-white/80 font-semibold text-gray-600 flex items-center gap-1">
                        <span
                          className="w-2 h-2 rounded-full"
                          style={{ backgroundColor: item.selectedColor.hex }}
                        />
                        {item.selectedColor.name.split(' ')[0]}
                      </span>
                    </div>

                    {/* Price & Quantity Controls */}
                    <div className="flex items-center justify-between mt-2.5 pt-1">
                      <span className="text-xs font-black text-[#1E1E24]">
                        {formatPrice(item.product.price * item.quantity)}
                      </span>

                      {/* Stepper */}
                      <div className="flex items-center border border-white/80 rounded-full bg-white/80 backdrop-blur-sm px-1 py-0.5 shadow-2xs">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="w-6 h-6 rounded-full text-gray-600 hover:bg-white flex items-center justify-center font-bold text-xs"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-7 text-center text-xs font-bold text-gray-800">
                          {formatNumber(item.quantity)}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="w-6 h-6 rounded-full text-gray-600 hover:bg-white flex items-center justify-center font-bold text-xs"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer Order Summary & Checkout CTA */}
          {cart.length > 0 && (
            <div className="p-4 sm:p-5 border-t border-white/60 bg-white/75 backdrop-blur-xl space-y-3 shadow-lg">
              
              {/* Delivery Zone Selector preview */}
              <div className="p-2.5 bg-white/60 backdrop-blur-md rounded-xl border border-white/80 text-xs shadow-2xs">
                <div className="flex items-center justify-between text-gray-600 mb-1.5 font-medium">
                  <span>{t('deliveryArea')}:</span>
                  <span className="font-bold text-[#F25F5C]">{formatPrice(deliveryCharge)}</span>
                </div>
                <div className="grid grid-cols-2 gap-1.5">
                  {deliveryZones.map((zone) => (
                    <button
                      key={zone.id}
                      onClick={() => setSelectedZoneId(zone.id)}
                      className={`px-2 py-1.5 rounded-lg text-[10px] font-bold transition-all text-center ${
                        selectedZoneId === zone.id
                          ? 'bg-[#F25F5C] text-white shadow-2xs'
                          : 'bg-white/80 text-gray-700 border border-white/80 hover:bg-white'
                      }`}
                    >
                      {language === 'bn' ? zone.nameBn : zone.name} ({formatPrice(zone.charge)})
                    </button>
                  ))}
                </div>
              </div>

              {/* Subtotals */}
              <div className="space-y-1.5 text-xs text-gray-600">
                <div className="flex justify-between">
                  <span>{t('subtotal')}:</span>
                  <span className="font-bold text-gray-800">
                    {formatPrice(cartSubtotal)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>{t('shippingFee')}:</span>
                  <span className="font-bold text-gray-800">
                    {formatPrice(deliveryCharge)}
                  </span>
                </div>
                <div className="flex justify-between text-sm font-black text-[#1E1E24] pt-2 border-t border-white/60">
                  <span>{t('total')}:</span>
                  <span className="text-base text-[#F25F5C]">
                    {formatPrice(grandTotal)}
                  </span>
                </div>
              </div>

              {/* Checkout CTA */}
              <button
                id="cart-checkout-btn"
                onClick={handleProceedToCheckout}
                className="w-full py-3.5 rounded-full bg-gradient-to-r from-[#F25F5C] to-[#E04E4B] text-white font-bold text-sm shadow-lg shadow-[#F25F5C]/35 hover:shadow-xl hover:shadow-[#F25F5C]/45 flex items-center justify-center gap-2 transition-all active:scale-98"
              >
                <span>{t('checkoutBtn')}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="flex items-center justify-center gap-1.5 text-[10px] text-gray-400 text-center font-medium">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                <span>{language === 'bn' ? 'নিরাপদ চেকআউট • ক্যাশ অন ডেলিভারি প্রযোজ্য' : 'Secure Checkout • Cash on Delivery Available'}</span>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
