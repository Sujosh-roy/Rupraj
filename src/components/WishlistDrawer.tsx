import React from 'react';
import { useStore } from '../context/StoreContext';
import {
  X,
  Heart,
  ShoppingBag,
  Trash2,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const WishlistDrawer: React.FC = () => {
  const {
    isWishlistOpen,
    setIsWishlistOpen,
    wishlist,
    wishlistCount,
    toggleWishlist,
    moveToCartFromWishlist,
    setSelectedProduct,
    language,
    t,
    formatPrice,
    formatNumber,
  } = useStore();

  if (!isWishlistOpen) return null;

  return (
    <AnimatePresence>
      <div
        id="wishlist-drawer-overlay"
        className="fixed inset-0 z-50 overflow-hidden bg-black/50 backdrop-blur-xs flex justify-end"
        onClick={() => setIsWishlistOpen(false)}
      >
        <motion.div
          id="wishlist-drawer-content"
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
                <Heart className="w-4 h-4 fill-[#F25F5C]" />
              </div>
              <div>
                <h2 className="text-base font-bold text-[#1E1E24]">
                  {t('wishlist')} ({formatNumber(wishlistCount)})
                </h2>
                <span className="text-[11px] text-gray-500">
                  {language === 'bn' ? 'আপনার পছন্দের সংরক্ষিত পোশাক' : 'Your saved favorite fashion items'}
                </span>
              </div>
            </div>

            <button
              onClick={() => setIsWishlistOpen(false)}
              className="p-2 rounded-full text-gray-500 hover:bg-white/80 transition-colors"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Wishlist Items List */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-3.5">
            {wishlist.length === 0 ? (
              <div className="text-center py-20 flex flex-col items-center">
                <div className="w-20 h-20 rounded-full bg-white/60 backdrop-blur-md border border-white/80 flex items-center justify-center text-gray-400 mb-4 shadow-sm">
                  <Heart className="w-8 h-8" />
                </div>
                <h3 className="text-base font-bold text-gray-800 mb-1">
                  {t('wishlistEmpty')}
                </h3>
                <p className="text-xs text-gray-500 max-w-xs mb-6">
                  {language === 'bn'
                    ? 'পছন্দের পোশাকে লাভ (❤️) আইকনে ট্যাপ করে এখানে সংরক্ষণ করে রাখুন।'
                    : 'Tap the heart (❤️) icon on any product to save it here for later.'}
                </p>
                <button
                  onClick={() => setIsWishlistOpen(false)}
                  className="px-6 py-2.5 rounded-full bg-[#F25F5C] text-white text-xs font-bold shadow-md hover:bg-[#E04E4B] transition-all"
                >
                  {t('viewCollection')}
                </button>
              </div>
            ) : (
              wishlist.map((item) => (
                <div
                  key={item.productId}
                  className="p-3 bg-white/60 backdrop-blur-md rounded-2xl border border-white/80 flex gap-3.5 items-center group relative shadow-2xs"
                >
                  <img
                    src={item.product.images[0]}
                    alt={language === 'bn' ? item.product.bengaliName : item.product.name}
                    onClick={() => {
                      setIsWishlistOpen(false);
                      setSelectedProduct(item.product);
                    }}
                    className="w-18 h-22 object-cover rounded-xl bg-white shadow-2xs cursor-pointer"
                  />

                  <div className="flex-1 min-w-0">
                    <h4
                      onClick={() => {
                        setIsWishlistOpen(false);
                        setSelectedProduct(item.product);
                      }}
                      className="text-xs font-bold text-[#1E1E24] line-clamp-1 cursor-pointer hover:text-[#F25F5C]"
                    >
                      {language === 'bn' ? item.product.bengaliName : item.product.name}
                    </h4>
                    <span className="text-[10px] text-gray-400 block mt-0.5">
                      {language === 'bn' ? item.product.categoryName : item.product.category}
                    </span>

                    <div className="flex items-baseline gap-1.5 mt-1">
                      <span className="text-xs font-black text-gray-900">
                        {formatPrice(item.product.price)}
                      </span>
                      {item.product.originalPrice > item.product.price && (
                        <span className="text-[10px] text-gray-400 line-through">
                          {formatPrice(item.product.originalPrice)}
                        </span>
                      )}
                    </div>

                    {/* Move to Cart Action Button */}
                    <div className="flex items-center gap-2 mt-2.5">
                      <button
                        onClick={() => moveToCartFromWishlist(item.product)}
                        className="flex-1 py-1.5 px-3 rounded-lg bg-[#F25F5C] hover:bg-[#E04E4B] text-white text-[11px] font-bold flex items-center justify-center gap-1.5 transition-colors shadow-2xs"
                      >
                        <ShoppingBag className="w-3 h-3" />
                        <span>{t('addToCart')}</span>
                      </button>

                      <button
                        onClick={() => toggleWishlist(item.product)}
                        className="p-1.5 rounded-lg text-gray-400 hover:text-red-500 hover:bg-white/80 transition-colors"
                        title={language === 'bn' ? 'মুছে ফেলুন' : 'Remove'}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer */}
          {wishlist.length > 0 && (
            <div className="p-4 border-t border-white/60 bg-white/75 backdrop-blur-xl">
              <button
                onClick={() => {
                  wishlist.forEach((w) => moveToCartFromWishlist(w.product));
                  setIsWishlistOpen(false);
                }}
                className="w-full py-3 rounded-full bg-[#1E1E24] hover:bg-gray-800 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-md transition-all"
              >
                <ShoppingBag className="w-4 h-4 text-[#F25F5C]" />
                <span>{language === 'bn' ? 'সব পণ্য একসাথে কার্টে যোগ করুন' : 'Add All Items to Cart'}</span>
              </button>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
