import React, { useState, useEffect, useRef } from 'react';
import { useStore } from '../context/StoreContext';
import { Product } from '../types';
import {
  Search,
  X,
  Clock,
  Trash2,
  TrendingUp,
  Sparkles,
  ArrowRight,
  Star,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const POPULAR_SEARCH_TAGS = [
  'সিল্ক গাউন',
  'জামদানি শাড়ি',
  'পাঞ্জাবি',
  'লিনেন শার্ট',
  'ক্যাজুয়াল টপ',
  'লেদার ব্যাগ',
  'সোয়েড হিলস',
  'ফেস্টিভ কুর্তি',
];

export const SearchModal: React.FC = () => {
  const {
    isSearchOpen,
    setIsSearchOpen,
    products,
    setSelectedProduct,
    recentSearches,
    addRecentSearch,
    clearRecentSearches,
    setActiveCategory,
    setCurrentView,
    language,
    t,
    formatPrice,
    formatNumber,
  } = useStore();

  const POPULAR_SEARCH_TAGS = language === 'bn' ? [
    'সিল্ক গাউন',
    'জামদানি শাড়ি',
    'পাঞ্জাবি',
    'লিনেন শার্ট',
    'ক্যাজুয়াল টপ',
    'লেদার ব্যাগ',
    'সোয়েড হিলস',
    'ফেস্টিভ কুর্তি',
  ] : [
    'Silk Gown',
    'Jamdani Sharee',
    'Panjabi',
    'Linen Shirt',
    'Casual Top',
    'Leather Bag',
    'Suede Heels',
    'Festive Kurti',
  ];

  const [searchTerm, setSearchTerm] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isSearchOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    } else {
      setSearchTerm('');
    }
  }, [isSearchOpen]);

  if (!isSearchOpen) return null;

  // Filter products live
  const matchingProducts: Product[] = searchTerm.trim()
    ? products.filter(
        (p) =>
          p.name.toLowerCase().includes(searchTerm.toLowerCase().trim()) ||
          p.bengaliName.toLowerCase().includes(searchTerm.toLowerCase().trim()) ||
          p.categoryName.toLowerCase().includes(searchTerm.toLowerCase().trim()) ||
          p.category.toLowerCase().includes(searchTerm.toLowerCase().trim()) ||
          p.shortDescription.toLowerCase().includes(searchTerm.toLowerCase().trim())
      )
    : [];

  const handleSelectProduct = (product: Product) => {
    addRecentSearch(searchTerm || (language === 'bn' ? product.bengaliName : product.name));
    setIsSearchOpen(false);
    setSelectedProduct(product);
  };

  const handleTagClick = (tag: string) => {
    setSearchTerm(tag);
    addRecentSearch(tag);
  };

  return (
    <AnimatePresence>
      <div
        id="search-modal-overlay"
        className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-start justify-center p-3 sm:p-6 pt-16 sm:pt-24"
        onClick={() => setIsSearchOpen(false)}
      >
        <motion.div
          id="search-modal-content"
          initial={{ opacity: 0, scale: 0.95, y: -20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: -20 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          onClick={(e) => e.stopPropagation()}
          className="w-full max-w-2xl bg-white/85 backdrop-blur-2xl border border-white/80 rounded-[28px] shadow-[0_25px_60px_-15px_rgba(0,0,0,0.3)] overflow-hidden flex flex-col max-h-[80vh]"
        >
          {/* Search Input Bar */}
          <div className="p-4 sm:p-5 border-b border-white/60 flex items-center gap-3 bg-white/60 backdrop-blur-md">
            <Search className="w-5 h-5 text-[#F25F5C] flex-none" />
            <input
              ref={inputRef}
              type="text"
              placeholder={t('searchPlaceholder')}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="flex-1 bg-transparent text-sm sm:text-base font-semibold text-gray-900 placeholder:text-gray-400 focus:outline-none"
            />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm('')}
                className="p-1 rounded-full text-gray-400 hover:text-gray-600"
              >
                <X className="w-4 h-4" />
              </button>
            )}
            <button
              onClick={() => setIsSearchOpen(false)}
              className="px-3 py-1.5 rounded-full text-xs font-bold text-gray-500 hover:bg-white/80 transition-colors"
            >
              {language === 'bn' ? 'বন্ধ করুন' : 'Close'}
            </button>
          </div>

          {/* Search Body: Results or Suggestions */}
          <div className="overflow-y-auto p-4 sm:p-6 space-y-6 flex-1">
            {searchTerm.trim() ? (
              /* Live Results */
              <div>
                <div className="flex items-center justify-between text-xs font-bold text-gray-500 mb-3">
                  <span>
                    {language === 'bn'
                      ? `অনুসন্ধানের ফলাফল (${formatNumber(matchingProducts.length)})`
                      : `Search Results (${formatNumber(matchingProducts.length)})`}
                  </span>
                </div>

                {matchingProducts.length === 0 ? (
                  <div className="text-center py-10">
                    <p className="text-sm font-bold text-gray-700">
                      {language === 'bn'
                        ? `"${searchTerm}" এর জন্য কোনো পণ্য পাওয়া যায়নি`
                        : `No products found for "${searchTerm}"`}
                    </p>
                    <p className="text-xs text-gray-400 mt-1">
                      {language === 'bn'
                        ? 'অন্য কোনো কি-ওয়ার্ড দিয়ে আবার চেষ্টা করুন।'
                        : 'Please try searching with another keyword.'}
                    </p>
                  </div>
                ) : (
                  <div className="space-y-2.5">
                    {matchingProducts.map((p) => (
                      <div
                        key={p.id}
                        onClick={() => handleSelectProduct(p)}
                        className="p-3 rounded-2xl bg-white/60 backdrop-blur-md hover:bg-[#FFF6F5]/80 border border-white/80 hover:border-[#F25F5C]/40 flex items-center gap-3.5 cursor-pointer transition-all group shadow-2xs"
                      >
                        <img
                          src={p.images[0]}
                          alt={language === 'bn' ? p.bengaliName : p.name}
                          className="w-14 h-16 object-cover rounded-xl bg-white shadow-2xs"
                        />
                        <div className="flex-1 min-w-0">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-[#F25F5C]">
                            {language === 'bn' ? p.categoryName : p.category}
                          </span>
                          <h4 className="text-xs sm:text-sm font-bold text-gray-900 group-hover:text-[#F25F5C] truncate">
                            {language === 'bn' ? p.bengaliName : p.name}
                          </h4>
                          <div className="flex items-center gap-2 mt-0.5">
                            <span className="text-xs font-black text-gray-900">
                              {formatPrice(p.price)}
                            </span>
                            {p.originalPrice > p.price && (
                              <span className="text-[10px] text-gray-400 line-through">
                                {formatPrice(p.originalPrice)}
                              </span>
                            )}
                          </div>
                        </div>
                        <ArrowRight className="w-4 h-4 text-gray-300 group-hover:text-[#F25F5C] group-hover:translate-x-1 transition-all" />
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              /* Suggestions and Search History */
              <div className="space-y-6">
                {/* Popular Searches */}
                <div>
                  <div className="flex items-center gap-1.5 text-xs font-bold text-gray-700 mb-2.5">
                    <TrendingUp className="w-3.5 h-3.5 text-[#F25F5C]" />
                    <span>{language === 'bn' ? 'জনপ্রিয় অনুসন্ধান (Trending)' : 'Popular Searches (Trending)'}</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {POPULAR_SEARCH_TAGS.map((tag) => (
                      <button
                        key={tag}
                        onClick={() => handleTagClick(tag)}
                        className="px-3 py-1.5 rounded-full bg-white/70 backdrop-blur-md border border-white/80 hover:bg-[#F25F5C]/10 hover:border-[#F25F5C]/30 hover:text-[#F25F5C] text-xs font-medium text-gray-700 transition-all shadow-2xs"
                      >
                        {tag}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Recent Searches */}
                {recentSearches.length > 0 && (
                  <div>
                    <div className="flex items-center justify-between text-xs font-bold text-gray-700 mb-2.5">
                      <span className="flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-gray-400" />
                        <span>{language === 'bn' ? 'সাম্প্রতিক অনুসন্ধান' : 'Recent Searches'}</span>
                      </span>
                      <button
                        onClick={clearRecentSearches}
                        className="text-[10px] text-gray-400 hover:text-red-500 font-semibold"
                      >
                        {language === 'bn' ? 'ক্লিয়ার করুন' : 'Clear'}
                      </button>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {recentSearches.map((term) => (
                        <button
                          key={term}
                          onClick={() => handleTagClick(term)}
                          className="px-3 py-1.5 rounded-full bg-white/60 backdrop-blur-md border border-white/80 hover:border-[#F25F5C]/40 text-xs font-medium text-gray-700 transition-colors flex items-center gap-1.5 shadow-2xs"
                        >
                          <Clock className="w-3 h-3 text-gray-400" />
                          <span>{term}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
