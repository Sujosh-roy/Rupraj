import React from 'react';
import { useStore } from '../context/StoreContext';
import { ProductCard } from './ProductCard';
import { Sparkles, SlidersHorizontal, ArrowUpDown, RefreshCcw } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const ProductGrid: React.FC = () => {
  const {
    products,
    isLoadingProducts,
    activeCategory,
    setActiveCategory,
    activeCollection,
    setActiveCollection,
    activeFilter,
    setActiveFilter,
    sortBy,
    setSortBy,
    language,
    t,
    formatNumber,
  } = useStore();

  // Filter products locally or based on current filter states
  let filtered = [...products];

  if (activeCategory !== 'all') {
    filtered = filtered.filter((p) => p.category === activeCategory);
  }

  if (activeCollection !== 'all') {
    filtered = filtered.filter((p) => p.collection === activeCollection);
  }

  if (activeFilter === 'new') {
    filtered = filtered.filter((p) => p.isNew || p.badge === 'নতুন');
  } else if (activeFilter === 'sale') {
    filtered = filtered.filter((p) => p.isSale || p.badge === 'সেল' || (p.discountPercent && p.discountPercent > 0));
  } else if (activeFilter === 'featured') {
    filtered = filtered.filter((p) => p.isFeatured || p.badge === 'হট');
  } else if (activeFilter === 'popular') {
    filtered = filtered.filter((p) => p.isPopular || p.badge === 'জনপ্রিয়');
  }

  // Sort
  if (sortBy === 'price_asc') {
    filtered.sort((a, b) => a.price - b.price);
  } else if (sortBy === 'price_desc') {
    filtered.sort((a, b) => b.price - a.price);
  } else if (sortBy === 'rating') {
    filtered.sort((a, b) => b.rating - a.rating);
  }

  const getActiveTitle = () => {
    if (activeFilter === 'new') return t('newArrivals');
    if (activeFilter === 'sale') return t('saleDiscount');
    if (activeCollection === 'women') return t('womenCollection');
    if (activeCollection === 'men') return t('menCollection');
    if (activeCollection === 'kids') return t('kidsCollection');
    if (activeCollection === 'accessories') return t('accessoriesCollection');
    if (activeCategory !== 'all') {
      const p = products.find((prod) => prod.category === activeCategory);
      if (p) {
        return language === 'bn' ? `${p.categoryName} কালেকশন` : `${p.category} Collection`;
      }
      return `${activeCategory} Collection`;
    }
    return t('allExclusiveProducts');
  };

  const handleResetFilters = () => {
    setActiveCategory('all');
    setActiveCollection('all');
    setActiveFilter('all');
  };

  return (
    <section id="products-grid-section" className="py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Controls Bar: Heading, Sub-filters, Sort selector */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#F25F5C] mb-1">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{t('signatureFashion')}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1E1E24] tracking-tight">
              {getActiveTitle()}
            </h2>
            <p className="text-xs sm:text-sm text-gray-500 mt-1">
              {t('showingCount', { count: formatNumber(filtered.length) })}
            </p>
          </div>

          {/* Filter Pills & Sorting Select */}
          <div className="flex flex-wrap items-center gap-2.5">
            {/* Quick Filter Badges */}
            <div className="flex items-center gap-1.5 p-1 bg-white/70 backdrop-blur-md rounded-2xl border border-white/80 shadow-2xs">
              <button
                onClick={() => setActiveFilter('all')}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                  activeFilter === 'all'
                    ? 'bg-[#F25F5C] text-white shadow-xs'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                {t('filterAll')}
              </button>
              <button
                onClick={() => setActiveFilter('new')}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                  activeFilter === 'new'
                    ? 'bg-[#F25F5C] text-white shadow-xs'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                {t('filterNew')}
              </button>
              <button
                onClick={() => setActiveFilter('sale')}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                  activeFilter === 'sale'
                    ? 'bg-[#F25F5C] text-white shadow-xs'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                {t('filterSale')}
              </button>
              <button
                onClick={() => setActiveFilter('popular')}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                  activeFilter === 'popular'
                    ? 'bg-[#F25F5C] text-white shadow-xs'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                {t('filterPopular')}
              </button>
            </div>

            {/* Sort Dropdown */}
            <div className="relative inline-block">
              <select
                id="product-sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="appearance-none bg-white/70 backdrop-blur-md border border-white/80 hover:border-[#F25F5C]/40 text-gray-700 text-xs font-semibold py-2.5 pl-3 pr-8 rounded-2xl shadow-2xs focus:outline-none focus:ring-2 focus:ring-[#F25F5C]/20 transition-all cursor-pointer"
              >
                <option value="featured">{t('sortFeatured')}</option>
                <option value="price_asc">{t('sortPriceLowHigh')}</option>
                <option value="price_desc">{t('sortPriceHighLow')}</option>
                <option value="rating">{t('sortRating')}</option>
              </select>
              <ArrowUpDown className="w-3.5 h-3.5 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>
        </div>

        {/* Loading Skeletons */}
        {isLoadingProducts ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
              <div key={n} className="bg-white/60 backdrop-blur-md rounded-[24px] p-4 animate-pulse space-y-4 border border-white/60">
                <div className="aspect-[3/4] bg-gray-200/60 rounded-2xl" />
                <div className="h-4 bg-gray-200/60 rounded-md w-3/4" />
                <div className="h-3 bg-gray-100/60 rounded-md w-1/2" />
                <div className="h-6 bg-gray-200/60 rounded-md w-1/3" />
              </div>
            ))}
          </div>
        ) : filtered.length === 0 ? (
          /* Empty State */
          <div className="text-center py-16 px-4 bg-white/70 backdrop-blur-xl rounded-3xl border border-white/80 shadow-sm max-w-md mx-auto">
            <div className="w-16 h-16 rounded-full bg-[#F25F5C]/10 text-[#F25F5C] flex items-center justify-center mx-auto mb-4">
              <Sparkles className="w-8 h-8" />
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-1">
              {t('noProductsFound')}
            </h3>
            <p className="text-xs text-gray-500 mb-5">
              {t('tryDifferentCategory')}
            </p>
            <button
              onClick={handleResetFilters}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#F25F5C] text-white text-xs font-bold shadow-md shadow-[#F25F5C]/30 hover:bg-[#E04E4B] transition-all"
            >
              <RefreshCcw className="w-3.5 h-3.5" />
              {t('resetAllFilters')}
            </button>
          </div>
        ) : (
          /* 4-column desktop, 3-column tablet, 2-column mobile Product Grid */
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-6">
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}

      </div>
    </section>
  );
};
