import React, { useState } from 'react';
import { Product } from '../types';
import { useStore } from '../context/StoreContext';
import { Heart, ShoppingBag, Star, Eye, Check } from 'lucide-react';
import { motion } from 'motion/react';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const {
    isInWishlist,
    toggleWishlist,
    addToCart,
    setSelectedProduct,
    language,
    t,
    formatPrice,
    formatNumber,
  } = useStore();

  const [isHovered, setIsHovered] = useState(false);
  const [justAdded, setJustAdded] = useState(false);
  const [selectedSizeQuick, setSelectedSizeQuick] = useState(product.sizes[0] || 'M');

  const inWish = isInWishlist(product.id);

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    const defaultColor = product.colors[0] || { name: 'Standard', hex: '#F25F5C' };
    addToCart(product, selectedSizeQuick, defaultColor, 1);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1200);
  };

  const getBadgeText = (badge: string | null) => {
    if (!badge) return null;
    if (language === 'en') {
      switch (badge) {
        case 'হট':
          return 'HOT';
        case 'নতুন':
          return 'NEW';
        case 'সেল':
          return 'SALE';
        case 'জনপ্রিয়':
          return 'POPULAR';
        default:
          return badge;
      }
    }
    return badge;
  };

  const getBadgeStyle = (badge: string | null) => {
    switch (badge) {
      case 'হট':
        return 'bg-gradient-to-r from-red-600 to-rose-500 text-white';
      case 'নতুন':
        return 'bg-gradient-to-r from-emerald-600 to-teal-500 text-white';
      case 'সেল':
        return 'bg-gradient-to-r from-[#F25F5C] to-[#E04E4B] text-white';
      case 'জনপ্রিয়':
        return 'bg-gradient-to-r from-amber-500 to-orange-500 text-white';
      default:
        return 'bg-[#F25F5C] text-white';
    }
  };

  return (
    <motion.div
      id={`product-card-${product.id}`}
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => setSelectedProduct(product)}
      className="group relative bg-white/70 backdrop-blur-xl rounded-[24px] sm:rounded-[28px] overflow-hidden border border-white/60 shadow-[0_4px_20px_rgb(0,0,0,0.03)] hover:shadow-[0_20px_40px_rgba(242,95,92,0.12)] hover:bg-white/90 hover:border-white transition-all duration-300 flex flex-col cursor-pointer"
    >
      {/* Product Image Area with Warm Coral Accent Backdrop */}
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#FFF3F2]">
        
        {/* Main Image with Zoom on Hover */}
        <img
          src={isHovered && product.images[1] ? product.images[1] : product.images[0]}
          alt={language === 'bn' ? product.bengaliName : product.name}
          loading="lazy"
          className="w-full h-full object-cover object-top transition-all duration-700 ease-out group-hover:scale-108"
        />

        {/* Top Badges: Sale % & Status */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
          {product.badge && (
            <span
              className={`px-2.5 py-1 rounded-full text-[11px] font-bold tracking-wide shadow-md ${getBadgeStyle(
                product.badge
              )}`}
            >
              {getBadgeText(product.badge)}
            </span>
          )}

          {product.discountPercent && product.discountPercent > 0 && (
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-black/70 text-white backdrop-blur-md border border-white/20 shadow-sm">
              -{formatNumber(product.discountPercent)}% OFF
            </span>
          )}
        </div>

        {/* Wishlist Heart Button */}
        <button
          id={`wishlist-btn-${product.id}`}
          onClick={(e) => {
            e.stopPropagation();
            toggleWishlist(product);
          }}
          className={`absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center backdrop-blur-md transition-all duration-200 z-10 border border-white/60 ${
            inWish
              ? 'bg-[#F25F5C] text-white shadow-md shadow-[#F25F5C]/40'
              : 'bg-white/80 text-gray-700 hover:bg-white hover:text-[#F25F5C] shadow-sm'
          }`}
          aria-label="Wishlist"
        >
          <Heart className={`w-4 h-4 ${inWish ? 'fill-white' : ''}`} />
        </button>

        {/* Hover Action Overlay with Quick Size Selector on Desktop */}
        <div className="absolute inset-x-3 bottom-3 hidden sm:flex flex-col gap-2 z-10 transition-all duration-300 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100">
          {/* Quick Size Selector Pills */}
          {product.sizes.length > 1 && (
            <div className="flex items-center justify-center gap-1 bg-white/85 backdrop-blur-md py-1 px-2 rounded-xl shadow-md border border-white/60">
              <span className="text-[10px] font-bold text-gray-500 mr-1">{t('size')}:</span>
              {product.sizes.slice(0, 4).map((s) => (
                <button
                  key={s}
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedSizeQuick(s);
                  }}
                  className={`text-[10px] font-bold px-1.5 py-0.5 rounded-md transition-colors ${
                    selectedSizeQuick === s
                      ? 'bg-[#F25F5C] text-white'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          )}

          {/* Quick Add Button */}
          <button
            id={`quick-add-${product.id}`}
            onClick={handleQuickAdd}
            className={`w-full py-2.5 rounded-xl font-bold text-xs flex items-center justify-center gap-2 shadow-lg transition-all ${
              justAdded
                ? 'bg-emerald-600 text-white'
                : 'bg-[#1E1E24] hover:bg-[#F25F5C] text-white active:scale-95'
            }`}
          >
            {justAdded ? (
              <>
                <Check className="w-4 h-4" />
                <span>{t('addedToCart')}</span>
              </>
            ) : (
              <>
                <ShoppingBag className="w-4 h-4" />
                <span>{t('addToBag')}</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Product Content Details */}
      <div className="p-3.5 sm:p-5 flex-1 flex flex-col justify-between bg-white/40">
        <div>
          {/* Category & Star Rating */}
          <div className="flex items-center justify-between gap-1 mb-1.5">
            <span className="text-[11px] font-semibold text-[#F25F5C] uppercase tracking-wider">
              {product.categoryName}
            </span>
            <div className="flex items-center gap-1">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              <span className="text-xs font-bold text-gray-700">
                {formatNumber(product.rating)}
              </span>
              <span className="text-[10px] text-gray-400 hidden sm:inline">
                ({formatNumber(product.reviewCount)})
              </span>
            </div>
          </div>

          {/* Titles */}
          <h3 className="text-sm sm:text-base font-bold text-[#1E1E24] group-hover:text-[#F25F5C] transition-colors line-clamp-1">
            {language === 'bn' ? product.bengaliName : product.name}
          </h3>
          <p className="text-xs text-gray-500 line-clamp-1 mt-0.5 font-medium">
            {language === 'bn' ? product.name : product.bengaliName}
          </p>
        </div>

        {/* Price & Mobile Add Button */}
        <div className="mt-3 pt-2.5 border-t border-white/60 flex items-center justify-between gap-2">
          <div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-base sm:text-lg font-extrabold text-[#1E1E24]">
                {formatPrice(product.price)}
              </span>
              {product.originalPrice > product.price && (
                <span className="text-xs text-gray-400 line-through">
                  {formatPrice(product.originalPrice)}
                </span>
              )}
            </div>
            <span className="text-[10px] text-emerald-600 font-semibold block">
              {product.inStock ? t('inStockExpress') : t('outOfStock')}
            </span>
          </div>

          {/* Mobile Instant Add Icon Button */}
          <button
            onClick={handleQuickAdd}
            className={`sm:hidden p-2 rounded-xl flex items-center justify-center transition-all ${
              justAdded
                ? 'bg-emerald-600 text-white'
                : 'bg-[#F25F5C]/10 text-[#F25F5C] hover:bg-[#F25F5C] hover:text-white'
            }`}
            aria-label="Add to Cart"
          >
            {justAdded ? <Check className="w-4 h-4" /> : <ShoppingBag className="w-4 h-4" />}
          </button>
        </div>
      </div>
    </motion.div>
  );
};
