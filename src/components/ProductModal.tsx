import React, { useState, useEffect } from 'react';
import { useStore } from '../context/StoreContext';
import { Product, Review, ColorOption } from '../types';
import {
  X,
  Star,
  ShoppingBag,
  Zap,
  Truck,
  RotateCcw,
  ShieldCheck,
  Heart,
  Check,
  MessageSquare,
  Sparkles,
  Info,
  ChevronRight,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const ProductModal: React.FC = () => {
  const {
    selectedProduct,
    setSelectedProduct,
    addToCart,
    isInWishlist,
    toggleWishlist,
    setIsCheckoutOpen,
    products,
    showToast,
    language,
    t,
    formatPrice,
    formatNumber,
  } = useStore();

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState<ColorOption | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'desc' | 'specs' | 'delivery' | 'reviews'>('desc');
  const [reviewsList, setReviewsList] = useState<Review[]>([]);
  const [isSubmittingReview, setIsSubmittingReview] = useState(false);

  // New review form
  const [reviewerName, setReviewerName] = useState('');
  const [reviewerRating, setReviewerRating] = useState(5);
  const [reviewerComment, setReviewerComment] = useState('');
  const [reviewSuccess, setReviewSuccess] = useState(false);

  useEffect(() => {
    if (selectedProduct) {
      setActiveImageIndex(0);
      setSelectedSize(selectedProduct.sizes[0] || 'M');
      setSelectedColor(selectedProduct.colors[0] || { name: 'Standard', hex: '#F25F5C' });
      setQuantity(1);
      setActiveTab('desc');

      // Fetch reviews for this product
      fetch(`/api/reviews?productId=${selectedProduct.id}`)
        .then((res) => res.json())
        .then((data) => setReviewsList(data.reviews || []))
        .catch((err) => console.error(err));
    }
  }, [selectedProduct]);

  if (!selectedProduct) return null;

  const inWish = isInWishlist(selectedProduct.id);

  const handleAddToCart = () => {
    if (!selectedColor) return;
    addToCart(selectedProduct, selectedSize, selectedColor, quantity);
  };

  const handleBuyNow = () => {
    if (!selectedColor) return;
    addToCart(selectedProduct, selectedSize, selectedColor, quantity);
    setSelectedProduct(null);
    setIsCheckoutOpen(true);
  };

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewerName.trim() || !reviewerComment.trim()) {
      showToast(language === 'bn' ? 'দয়া করে আপনার নাম এবং রিভিউ লিখুন।' : 'Please enter your name and review.', 'error');
      return;
    }

    setIsSubmittingReview(true);
    try {
      const res = await fetch('/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          productId: selectedProduct.id,
          customerName: reviewerName,
          rating: reviewerRating,
          comment: reviewerComment,
        }),
      });

      if (res.ok) {
        const data = await res.json();
        setReviewsList((prev) => [data.review, ...prev]);
        setReviewSuccess(true);
        setReviewerComment('');
        showToast(language === 'bn' ? 'আপনার মূল্যবান রিভিউর জন্য ধন্যবাদ!' : 'Thank you for your valuable review!', 'success');
        setTimeout(() => setReviewSuccess(false), 3000);
      }
    } catch {
      showToast(language === 'bn' ? 'রিভিউ পোস্ট করা সম্ভব হয়নি। পুনরায় চেষ্টা করুন।' : 'Could not submit review. Please try again.', 'error');
    } finally {
      setIsSubmittingReview(false);
    }
  };

  // Related products
  const relatedProducts = products
    .filter(
      (p) =>
        p.id !== selectedProduct.id &&
        (p.category === selectedProduct.category || p.collection === selectedProduct.collection)
    )
    .slice(0, 3);

  const getBadgeText = (badge: string | null) => {
    if (!badge) return null;
    if (language === 'en') {
      switch (badge) {
        case 'হট': return 'HOT';
        case 'নতুন': return 'NEW';
        case 'সেল': return 'SALE';
        case 'জনপ্রিয়': return 'POPULAR';
        default: return badge;
      }
    }
    return badge;
  };

  return (
    <AnimatePresence>
      <div
        id="product-details-modal-overlay"
        className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-2 sm:p-4 lg:p-6"
        onClick={() => setSelectedProduct(null)}
      >
        <motion.div
          id="product-details-modal-content"
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-5xl bg-white/85 backdrop-blur-2xl border border-white/80 rounded-[28px] sm:rounded-[36px] shadow-[0_25px_60px_-15px_rgba(0,0,0,0.3)] overflow-hidden my-auto max-h-[92vh] flex flex-col"
        >
          {/* Header Close Button */}
          <button
            id="close-product-modal-btn"
            onClick={() => setSelectedProduct(null)}
            className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-white/80 backdrop-blur-md text-gray-700 hover:bg-[#F25F5C] hover:text-white border border-white/60 shadow-md flex items-center justify-center transition-all focus:outline-none"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Modal Scrollable Body */}
          <div className="overflow-y-auto p-4 sm:p-8 space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Product Gallery (Left) */}
              <div className="lg:col-span-6 space-y-4">
                {/* Main Large Display Image */}
                <div className="relative aspect-[3/4] w-full rounded-[24px] sm:rounded-[30px] overflow-hidden bg-[#FFF3F2] shadow-inner border border-white/60">
                  <img
                    src={selectedProduct.images[activeImageIndex] || selectedProduct.images[0]}
                    alt={language === 'bn' ? selectedProduct.bengaliName : selectedProduct.name}
                    className="w-full h-full object-cover object-top transition-transform duration-500"
                  />

                  {/* Badges on main image */}
                  <div className="absolute top-4 left-4 flex flex-col gap-2">
                    {selectedProduct.badge && (
                      <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#F25F5C] text-white shadow-md">
                        {getBadgeText(selectedProduct.badge)}
                      </span>
                    )}
                    {selectedProduct.discountPercent && (
                      <span className="px-3 py-0.5 rounded-full text-xs font-extrabold bg-black/70 text-white backdrop-blur-md border border-white/20 shadow-sm">
                        -{formatNumber(selectedProduct.discountPercent)}% OFF
                      </span>
                    )}
                  </div>
                </div>

                {/* Thumbnails row */}
                {selectedProduct.images.length > 1 && (
                  <div className="flex items-center gap-3 overflow-x-auto no-scrollbar py-1">
                    {selectedProduct.images.map((img, idx) => (
                      <button
                        key={idx}
                        onClick={() => setActiveImageIndex(idx)}
                        className={`relative w-20 h-24 rounded-2xl overflow-hidden flex-none border-2 transition-all ${
                          activeImageIndex === idx
                            ? 'border-[#F25F5C] scale-105 shadow-md'
                            : 'border-white/60 opacity-70 hover:opacity-100'
                        }`}
                      >
                        <img src={img} alt="thumbnail" className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Product Info & Purchase Controls (Right) */}
              <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
                <div>
                  {/* Category & Ratings */}
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-xs font-bold uppercase tracking-widest text-[#F25F5C] bg-[#F25F5C]/10 px-3 py-1 rounded-full border border-[#F25F5C]/20">
                      {selectedProduct.categoryName}
                    </span>

                    <div className="flex items-center gap-1.5 bg-amber-50/80 backdrop-blur-sm px-3 py-1 rounded-full border border-amber-200/60">
                      <div className="flex items-center text-amber-500">
                        <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                      </div>
                      <span className="text-xs font-bold text-gray-800">
                        {formatNumber(selectedProduct.rating)}
                      </span>
                      <span className="text-xs text-gray-500">
                        ({formatNumber(selectedProduct.reviewCount)} {language === 'bn' ? 'টি রিভিউ' : 'reviews'})
                      </span>
                    </div>
                  </div>

                  {/* Titles */}
                  <h1 className="text-2xl sm:text-3xl font-extrabold text-[#1E1E24] leading-tight">
                    {language === 'bn' ? selectedProduct.bengaliName : selectedProduct.name}
                  </h1>
                  <p className="text-sm text-gray-500 font-medium mt-1">
                    {language === 'bn' ? selectedProduct.name : selectedProduct.bengaliName}
                  </p>

                  {/* Price Section */}
                  <div className="mt-4 flex items-baseline gap-3">
                    <span className="text-3xl font-black text-[#1E1E24]">
                      {formatPrice(selectedProduct.price)}
                    </span>
                    {selectedProduct.originalPrice > selectedProduct.price && (
                      <span className="text-lg text-gray-400 line-through">
                        {formatPrice(selectedProduct.originalPrice)}
                      </span>
                    )}
                    {selectedProduct.originalPrice > selectedProduct.price && (
                      <span className="text-xs font-bold text-emerald-700 bg-emerald-100/80 px-2 py-0.5 rounded-full border border-emerald-200">
                        {language === 'bn'
                          ? `সাশ্রয় ${formatPrice(selectedProduct.originalPrice - selectedProduct.price)}`
                          : `Save ${formatPrice(selectedProduct.originalPrice - selectedProduct.price)}`}
                      </span>
                    )}
                  </div>

                  {/* Stock Status Indicator */}
                  <div className="mt-3 flex items-center gap-2">
                    <span className={`w-2.5 h-2.5 rounded-full ${selectedProduct.inStock ? 'bg-emerald-500 animate-pulse' : 'bg-red-500'}`} />
                    <span className="text-xs font-semibold text-gray-700">
                      {selectedProduct.inStock
                        ? `${t('inStockExpress')} (${formatNumber(selectedProduct.stockCount)} ${language === 'bn' ? 'টি বাকি' : 'left'})`
                        : t('outOfStock')}
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-gray-600 mt-4 leading-relaxed">
                    {selectedProduct.shortDescription}
                  </p>

                  {/* Color Selector */}
                  {selectedProduct.colors && selectedProduct.colors.length > 0 && (
                    <div className="mt-6 space-y-2">
                      <div className="flex items-center justify-between text-xs font-bold text-gray-700">
                        <span>{t('color')}:</span>
                        <span className="text-[#F25F5C] font-semibold">
                          {selectedColor?.name}
                        </span>
                      </div>
                      <div className="flex items-center gap-3">
                        {selectedProduct.colors.map((c) => {
                          const isSelected = selectedColor?.name === c.name;
                          return (
                            <button
                              key={c.name}
                              onClick={() => setSelectedColor(c)}
                              className={`group relative flex items-center gap-2 px-3 py-1.5 rounded-full border transition-all text-xs font-medium ${
                                isSelected
                                  ? 'border-[#F25F5C] bg-[#F25F5C]/10 text-[#F25F5C] font-bold shadow-xs'
                                  : 'border-white/80 bg-white/60 hover:bg-white/90 text-gray-700'
                              }`}
                            >
                              <span
                                className="w-4 h-4 rounded-full border border-black/10 shadow-xs"
                                style={{ backgroundColor: c.hex }}
                              />
                              <span>{c.name}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* Size Selector */}
                  {selectedProduct.sizes && selectedProduct.sizes.length > 0 && (
                    <div className="mt-6 space-y-2">
                      <div className="flex items-center justify-between text-xs font-bold text-gray-700">
                        <span>{t('selectSize')}:</span>
                        <span className="text-[#F25F5C] cursor-pointer hover:underline">{t('sizeChart')}</span>
                      </div>
                      <div className="flex flex-wrap gap-2.5">
                        {selectedProduct.sizes.map((sz) => {
                          const isSelected = selectedSize === sz;
                          return (
                            <button
                              key={sz}
                              onClick={() => setSelectedSize(sz)}
                              className={`min-w-[48px] px-3.5 py-2 rounded-2xl text-xs font-bold transition-all ${
                                isSelected
                                  ? 'bg-[#F25F5C] text-white shadow-md shadow-[#F25F5C]/30 scale-105'
                                  : 'bg-white/60 hover:bg-white/90 text-gray-700 border border-white/60'
                              }`}
                            >
                              {sz}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* Quantity Counter */}
                  <div className="mt-6 flex items-center gap-4">
                    <span className="text-xs font-bold text-gray-700">{t('quantity')}:</span>
                    <div className="flex items-center border border-white/80 rounded-full p-1 bg-white/60 backdrop-blur-md">
                      <button
                        onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                        className="w-8 h-8 rounded-full bg-white/90 text-gray-800 hover:bg-white flex items-center justify-center font-bold text-sm shadow-xs transition-colors"
                      >
                        -
                      </button>
                      <span className="w-10 text-center font-bold text-sm text-gray-900">
                        {formatNumber(quantity)}
                      </span>
                      <button
                        onClick={() => setQuantity((q) => Math.min(selectedProduct.stockCount || 10, q + 1))}
                        className="w-8 h-8 rounded-full bg-white/90 text-gray-800 hover:bg-white flex items-center justify-center font-bold text-sm shadow-xs transition-colors"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  {/* Purchase Action Buttons */}
                  <div className="mt-8 flex flex-col sm:flex-row gap-3">
                    <button
                      id="modal-add-to-cart-btn"
                      onClick={handleAddToCart}
                      className="flex-1 py-4 rounded-full bg-[#1E1E24] hover:bg-[#2B2D42] text-white font-bold text-sm shadow-lg flex items-center justify-center gap-2 transition-all active:scale-98"
                    >
                      <ShoppingBag className="w-4 h-4 text-[#F25F5C]" />
                      <span>{t('addToBag')}</span>
                    </button>

                    <button
                      id="modal-buy-now-btn"
                      onClick={handleBuyNow}
                      className="flex-1 py-4 rounded-full bg-gradient-to-r from-[#F25F5C] to-[#E04E4B] text-white font-bold text-sm shadow-lg shadow-[#F25F5C]/35 hover:shadow-xl hover:shadow-[#F25F5C]/45 flex items-center justify-center gap-2 transition-all active:scale-98"
                    >
                      <Zap className="w-4 h-4" />
                      <span>{t('buyNow')}</span>
                    </button>

                    <button
                      onClick={() => toggleWishlist(selectedProduct)}
                      className={`p-4 rounded-full border transition-all flex items-center justify-center ${
                        inWish
                          ? 'border-[#F25F5C] bg-[#F25F5C]/10 text-[#F25F5C]'
                          : 'border-white/80 bg-white/60 text-gray-600 hover:bg-white'
                      }`}
                      aria-label="Wishlist"
                    >
                      <Heart className={`w-5 h-5 ${inWish ? 'fill-[#F25F5C]' : ''}`} />
                    </button>
                  </div>

                  {/* Trust Highlights */}
                  <div className="mt-6 grid grid-cols-3 gap-2 pt-6 border-t border-white/60 text-center">
                    <div className="flex flex-col items-center">
                      <Truck className="w-5 h-5 text-[#F25F5C] mb-1" />
                      <span className="text-[11px] font-bold text-gray-800">{t('fastDelivery')}</span>
                      <span className="text-[10px] text-gray-400">24-48 hrs</span>
                    </div>
                    <div className="flex flex-col items-center">
                      <RotateCcw className="w-5 h-5 text-[#F25F5C] mb-1" />
                      <span className="text-[11px] font-bold text-gray-800">{t('easyReturns')}</span>
                      <span className="text-[10px] text-gray-400">{language === 'bn' ? '৭ দিনের মধ্যে' : 'Within 7 days'}</span>
                    </div>
                    <div className="flex flex-col items-center">
                      <ShieldCheck className="w-5 h-5 text-[#F25F5C] mb-1" />
                      <span className="text-[11px] font-bold text-gray-800">{t('authenticItems')}</span>
                      <span className="text-[10px] text-gray-400">{t('premiumQuality')}</span>
                    </div>
                  </div>

                </div>
              </div>

            </div>

            {/* Product Tabs: Description, Specs, Delivery, Customer Reviews */}
            <div className="pt-6 border-t border-white/60">
              <div className="flex items-center gap-3 border-b border-white/60 overflow-x-auto no-scrollbar pb-1">
                <button
                  onClick={() => setActiveTab('desc')}
                  className={`pb-3 px-2 text-sm font-bold transition-colors relative whitespace-nowrap ${
                    activeTab === 'desc' ? 'text-[#F25F5C]' : 'text-gray-500 hover:text-gray-800'
                  }`}
                >
                  {t('descriptionTab')}
                  {activeTab === 'desc' && (
                    <motion.div layoutId="productTabLine" className="absolute bottom-0 inset-x-0 h-0.5 bg-[#F25F5C]" />
                  )}
                </button>

                <button
                  onClick={() => setActiveTab('specs')}
                  className={`pb-3 px-2 text-sm font-bold transition-colors relative whitespace-nowrap ${
                    activeTab === 'specs' ? 'text-[#F25F5C]' : 'text-gray-500 hover:text-gray-800'
                  }`}
                >
                  {t('specsTab')}
                  {activeTab === 'specs' && (
                    <motion.div layoutId="productTabLine" className="absolute bottom-0 inset-x-0 h-0.5 bg-[#F25F5C]" />
                  )}
                </button>

                <button
                  onClick={() => setActiveTab('delivery')}
                  className={`pb-3 px-2 text-sm font-bold transition-colors relative whitespace-nowrap ${
                    activeTab === 'delivery' ? 'text-[#F25F5C]' : 'text-gray-500 hover:text-gray-800'
                  }`}
                >
                  {t('deliveryReturnTab')}
                  {activeTab === 'delivery' && (
                    <motion.div layoutId="productTabLine" className="absolute bottom-0 inset-x-0 h-0.5 bg-[#F25F5C]" />
                  )}
                </button>

                <button
                  onClick={() => setActiveTab('reviews')}
                  className={`pb-3 px-2 text-sm font-bold transition-colors relative whitespace-nowrap ${
                    activeTab === 'reviews' ? 'text-[#F25F5C]' : 'text-gray-500 hover:text-gray-800'
                  }`}
                >
                  {t('reviewsTab')} ({formatNumber(reviewsList.length)})
                  {activeTab === 'reviews' && (
                    <motion.div layoutId="productTabLine" className="absolute bottom-0 inset-x-0 h-0.5 bg-[#F25F5C]" />
                  )}
                </button>
              </div>

              {/* Tab Contents */}
              <div className="py-6">
                {activeTab === 'desc' && (
                  <div className="prose prose-sm max-w-none text-gray-700 leading-relaxed space-y-3">
                    <p>{selectedProduct.description}</p>
                    <div className="bg-[#FFF6F5]/80 backdrop-blur-md p-4 rounded-2xl border border-[#F25F5C]/15 text-xs space-y-1">
                      <p className="font-bold text-[#F25F5C]">
                        {language === 'bn' ? '🌸 রূপসাজ স্পেশাল নোট:' : '🌸 Rupshaj Special Note:'}
                      </p>
                      <p className="text-gray-600">
                        {language === 'bn'
                          ? 'আমাদের প্রতিটি পণ্য দক্ষ কারিগরদের তত্ত্বাবধানে নিখুঁতভাবে তৈরি। রঙের দীর্ঘস্থায়িত্ব ও কোমল অনুভূতির জন্য প্রিমিয়াম ডাই ব্যবহার করা হয়েছে।'
                          : 'Every piece is crafted under the supervision of skilled artisans using premium fabrics for supreme softness and lasting elegance.'}
                      </p>
                    </div>
                  </div>
                )}

                {activeTab === 'specs' && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                    <div className="p-3.5 bg-white/60 backdrop-blur-md rounded-2xl border border-white/80 flex flex-col shadow-2xs">
                      <span className="text-gray-400 font-medium">{t('fabricMaterial')}:</span>
                      <span className="font-bold text-gray-800 mt-1">{selectedProduct.specifications.fabric}</span>
                    </div>
                    <div className="p-3.5 bg-white/60 backdrop-blur-md rounded-2xl border border-white/80 flex flex-col shadow-2xs">
                      <span className="text-gray-400 font-medium">{t('fitPattern')}:</span>
                      <span className="font-bold text-gray-800 mt-1">{selectedProduct.specifications.fit}</span>
                    </div>
                    <div className="p-3.5 bg-white/60 backdrop-blur-md rounded-2xl border border-white/80 flex flex-col shadow-2xs">
                      <span className="text-gray-400 font-medium">{t('careGuide')}:</span>
                      <span className="font-bold text-gray-800 mt-1">{selectedProduct.specifications.care}</span>
                    </div>
                    <div className="p-3.5 bg-white/60 backdrop-blur-md rounded-2xl border border-white/80 flex flex-col shadow-2xs">
                      <span className="text-gray-400 font-medium">{t('originProduction')}:</span>
                      <span className="font-bold text-gray-800 mt-1">{selectedProduct.specifications.origin}</span>
                    </div>
                  </div>
                )}

                {activeTab === 'delivery' && (
                  <div className="space-y-4 text-xs text-gray-700">
                    <div className="p-4 bg-emerald-50/70 backdrop-blur-md rounded-2xl border border-emerald-200/70 space-y-2">
                      <h4 className="font-bold text-emerald-800 text-sm">
                        {language === 'bn' ? 'ডেলিভারি চার্জ ও সময়:' : 'Delivery Charges & Times:'}
                      </h4>
                      <ul className="space-y-1.5 text-gray-600">
                        <li>• <strong>{language === 'bn' ? 'ঢাকার ভেতরে:' : 'Inside Dhaka:'}</strong> {language === 'bn' ? 'ডেলিভারি চার্জ ৳৬০ (২৪ থেকে ৪৮ ঘণ্টার মধ্যে)' : 'Delivery ৳60 (24-48 Hours)'}</li>
                        <li>• <strong>{language === 'bn' ? 'ঢাকা উপশহর:' : 'Dhaka Suburbs:'}</strong> {language === 'bn' ? 'ডেলিভারি চার্জ ৳১০০' : 'Delivery ৳100'}</li>
                        <li>• <strong>{language === 'bn' ? 'ঢাকার বাইরে সারাদেশে:' : 'Outside Dhaka (Nationwide):'}</strong> {language === 'bn' ? 'ডেলিভারি চার্জ ৳১২০ (৩ থেকে ৫ কার্যদিবস)' : 'Delivery ৳120 (3-5 Days)'}</li>
                        <li>• <strong>{t('cashOnDelivery')}:</strong> {language === 'bn' ? 'পণ্য হাতে পেয়ে মূল্য পরিশোধের সুবিধা প্রযোজ্য।' : 'Available across all 64 districts.'}</li>
                      </ul>
                    </div>

                    <div className="p-4 bg-white/60 backdrop-blur-md rounded-2xl border border-white/80 space-y-2 shadow-2xs">
                      <h4 className="font-bold text-gray-800 text-sm">
                        {language === 'bn' ? '৭ দিনের সহজ এক্সচেঞ্জ ও রিটার্ন পলিসি:' : '7-Day Easy Exchange Policy:'}
                      </h4>
                      <p className="text-gray-600">
                        {language === 'bn'
                          ? 'পণ্য পাওয়ার ৭ দিনের মধ্যে সাইজ বা কালার সংক্রান্ত যেকোনো সমস্যায় বিনামূল্যে এক্সচেঞ্জ সুবিধা উপভোগ করুন। পণ্য অব্যবহৃত এবং মূল ট্যাগযুক্ত থাকতে হবে।'
                          : 'Enjoy hassle-free exchange within 7 days of receiving the item. Items must be unworn and in original tags.'}
                      </p>
                    </div>
                  </div>
                )}

                {activeTab === 'reviews' && (
                  <div className="space-y-6">
                    {/* Reviews List */}
                    <div className="space-y-3">
                      {reviewsList.length === 0 ? (
                        <p className="text-xs text-gray-500 italic">
                          {language === 'bn' ? 'এখনো কোনো রিভিউ দেওয়া হয়নি। প্রথম রিভিউটি আপনিই দিন!' : 'No reviews yet. Be the first to leave a review!'}
                        </p>
                      ) : (
                        reviewsList.map((rev) => (
                          <div key={rev.id} className="p-4 bg-white/60 backdrop-blur-md rounded-2xl border border-white/80 space-y-1 shadow-2xs">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-2">
                                <span className="font-bold text-xs text-gray-900">{rev.customerName}</span>
                                {rev.verifiedPurchase && (
                                  <span className="text-[10px] bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full font-bold flex items-center gap-1">
                                    <Check className="w-3 h-3" /> {language === 'bn' ? 'ভেরিফাইড ক্রেতা' : 'Verified Buyer'}
                                  </span>
                                )}
                              </div>
                              <span className="text-[10px] text-gray-400">{rev.date}</span>
                            </div>
                            <div className="flex items-center text-amber-400">
                              {[...Array(rev.rating)].map((_, i) => (
                                <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                              ))}
                            </div>
                            <p className="text-xs text-gray-700 mt-1">{rev.comment}</p>
                          </div>
                        ))
                      )}
                    </div>

                    {/* Submit Review Form */}
                    <form onSubmit={handleSubmitReview} className="p-4 bg-white/70 backdrop-blur-md rounded-2xl border border-white/80 space-y-3 shadow-sm">
                      <h4 className="text-xs font-bold text-[#1E1E24]">
                        {language === 'bn' ? 'আপনার মূল্যবান মতামত দিন:' : 'Leave your review:'}
                      </h4>
                      
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-gray-600 font-medium">
                          {language === 'bn' ? 'রেটিং নির্বাচন করুন:' : 'Rating:'}
                        </span>
                        <div className="flex items-center gap-1">
                          {[1, 2, 3, 4, 5].map((num) => (
                            <button
                              type="button"
                              key={num}
                              onClick={() => setReviewerRating(num)}
                              className="focus:outline-none"
                            >
                              <Star
                                className={`w-5 h-5 ${
                                  num <= reviewerRating
                                    ? 'fill-amber-400 text-amber-400'
                                    : 'text-gray-300'
                                }`}
                              />
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        <input
                          type="text"
                          required
                          placeholder={language === 'bn' ? 'আপনার নাম' : 'Your Name'}
                          value={reviewerName}
                          onChange={(e) => setReviewerName(e.target.value)}
                          className="px-3.5 py-2 bg-white/80 backdrop-blur-md rounded-xl border border-white/80 text-xs focus:ring-2 focus:ring-[#F25F5C] focus:outline-none"
                        />
                      </div>

                      <textarea
                        required
                        rows={2}
                        placeholder={language === 'bn' ? 'পণ্যটির কোয়ালিটি ও ফিটিং কেমন ছিল?' : 'How was the fabric quality and fitting?'}
                        value={reviewerComment}
                        onChange={(e) => setReviewerComment(e.target.value)}
                        className="w-full px-3.5 py-2 bg-white/80 backdrop-blur-md rounded-xl border border-white/80 text-xs focus:ring-2 focus:ring-[#F25F5C] focus:outline-none"
                      />

                      <button
                        type="submit"
                        disabled={isSubmittingReview}
                        className="px-5 py-2 rounded-full bg-[#F25F5C] text-white text-xs font-bold shadow-md hover:bg-[#E04E4B] transition-colors disabled:opacity-50"
                      >
                        {isSubmittingReview
                          ? (language === 'bn' ? 'জমা হচ্ছে...' : 'Submitting...')
                          : (language === 'bn' ? 'রিভিউ সাবমিট করুন' : 'Submit Review')}
                      </button>
                    </form>
                  </div>
                )}
              </div>
            </div>

            {/* Related Products row */}
            {relatedProducts.length > 0 && (
              <div className="pt-6 border-t border-white/60">
                <h3 className="text-base font-extrabold text-[#1E1E24] mb-4">
                  {t('relatedProducts')}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {relatedProducts.map((p) => (
                    <div
                      key={p.id}
                      onClick={() => setSelectedProduct(p)}
                      className="p-3 bg-white/60 hover:bg-white/90 backdrop-blur-md rounded-2xl border border-white/80 hover:border-[#F25F5C]/30 flex items-center gap-3 cursor-pointer transition-all group shadow-2xs"
                    >
                      <img src={p.images[0]} alt={language === 'bn' ? p.bengaliName : p.name} className="w-14 h-16 object-cover rounded-xl" />
                      <div className="flex-1 min-w-0">
                        <h4 className="text-xs font-bold text-gray-800 group-hover:text-[#F25F5C] truncate">
                          {language === 'bn' ? p.bengaliName : p.name}
                        </h4>
                        <span className="text-xs font-extrabold text-gray-900 block mt-0.5">
                          {formatPrice(p.price)}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
