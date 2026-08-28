import React from 'react';
import { useStore } from '../context/StoreContext';
import { CategoryId } from '../types';
import {
  Sparkles,
  Shirt,
  Scissors,
  Layers,
  Footprints,
  ShoppingBag,
  Gem,
  Flame,
} from 'lucide-react';
import { motion } from 'motion/react';

interface CategoryItemConfig {
  id: CategoryId;
  name: string;
  bengaliName: string;
  iconName: string;
}

const categoriesList: CategoryItemConfig[] = [
  { id: 'all', name: 'All', bengaliName: 'সব', iconName: 'all' },
  { id: 'dresses', name: 'Dresses', bengaliName: 'ড্রেস ও শাড়ি', iconName: 'dress' },
  { id: 'tshirts', name: 'T-Shirts', bengaliName: 'টি-শার্ট', iconName: 'tshirt' },
  { id: 'shirts', name: 'Shirts', bengaliName: 'শার্ট ও পাঞ্জাবি', iconName: 'shirt' },
  { id: 'denim', name: 'Denim', bengaliName: 'জিন্স', iconName: 'denim' },
  { id: 'jackets', name: 'Jackets', bengaliName: 'জ্যাকেট', iconName: 'jacket' },
  { id: 'coats', name: 'Coats', bengaliName: 'কোট ও হুডি', iconName: 'coat' },
  { id: 'shoes', name: 'Shoes', bengaliName: 'শু ও হিলস', iconName: 'shoes' },
  { id: 'bags', name: 'Bags', bengaliName: 'ব্যাগ', iconName: 'bags' },
  { id: 'accessories', name: 'Accessories', bengaliName: 'জুয়েলারি', iconName: 'accessories' },
  { id: 'ai', name: 'AI Fashion', bengaliName: 'এআই ফ্যাশন', iconName: 'ai' },
];

export const CategoryNav: React.FC = () => {
  const { activeCategory, setActiveCategory, setActiveCollection, language, t } = useStore();

  const handleCategoryClick = (catId: CategoryId) => {
    setActiveCategory(catId);
    if (catId === 'all') {
      setActiveCollection('all');
    }
  };

  const renderIcon = (iconName: string, isActive: boolean) => {
    const iconClass = `w-5 h-5 transition-transform duration-200 ${
      isActive ? 'text-white scale-110' : 'text-gray-600 group-hover:text-[#F25F5C]'
    }`;

    switch (iconName) {
      case 'all':
        return <Sparkles className={iconClass} />;
      case 'ai':
        return <Sparkles className={`${iconClass} text-violet-400`} />;
      case 'dress':
        return <Layers className={iconClass} />;
      case 'tshirt':
      case 'shirt':
        return <Shirt className={iconClass} />;
      case 'denim':
        return <Scissors className={iconClass} />;
      case 'jacket':
      case 'coat':
        return <Flame className={iconClass} />;
      case 'shoes':
        return <Footprints className={iconClass} />;
      case 'bags':
        return <ShoppingBag className={iconClass} />;
      case 'accessories':
        return <Gem className={iconClass} />;
      default:
        return <Sparkles className={iconClass} />;
    }
  };

  return (
    <section id="category-nav-section" className="py-8 border-b border-white/60 bg-white/40 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Category Section Header */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#F25F5C] mb-1">
            <span>{t('browseByCategory')}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1E1E24]">
            {language === 'bn' ? 'ক্যাটাগরি পছন্দ করুন' : 'Explore Collections'}
          </h2>
          <div className="w-12 h-1 bg-[#F25F5C] rounded-full mx-auto mt-2 opacity-80" />
        </div>

        {/* Categories Icon Pills Bar */}
        <div className="flex items-center justify-start lg:justify-center gap-3 sm:gap-4 overflow-x-auto no-scrollbar py-2 -mx-4 px-4 sm:mx-0 sm:px-0">
          {categoriesList.map((cat) => {
            const isActive = activeCategory === cat.id;

            return (
              <motion.button
                key={cat.id}
                id={`cat-btn-${cat.id}`}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleCategoryClick(cat.id)}
                className="flex flex-col items-center gap-2 group flex-none focus:outline-none"
              >
                {/* Circular Icon Container */}
                <div
                  className={`w-14 h-14 sm:w-16 sm:h-16 rounded-full flex items-center justify-center transition-all duration-300 shadow-sm ${
                    isActive
                      ? 'bg-gradient-to-tr from-[#F25F5C] to-[#FF7573] text-white ring-4 ring-[#F25F5C]/20 shadow-md shadow-[#F25F5C]/30 scale-105'
                      : 'bg-white/70 backdrop-blur-md border border-white/80 hover:border-[#F25F5C]/50 hover:bg-white/95'
                  }`}
                >
                  {renderIcon(cat.iconName, isActive)}
                </div>

                {/* Category Labels */}
                <div className="flex flex-col items-center">
                  <span
                    className={`text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap ${
                      isActive ? 'text-[#F25F5C] font-bold' : 'text-gray-700 group-hover:text-[#F25F5C]'
                    }`}
                  >
                    {language === 'bn' ? cat.bengaliName : cat.name}
                  </span>
                  <span className="text-[10px] text-gray-400 font-medium">
                    {language === 'bn' ? cat.name : cat.bengaliName}
                  </span>
                </div>

                {/* Active Indicator Bar */}
                {isActive && (
                  <motion.div
                    layoutId="activeCategoryIndicator"
                    className="w-5 h-1 bg-[#F25F5C] rounded-full mt-0.5"
                  />
                )}
              </motion.button>
            );
          })}
        </div>

      </div>
    </section>
  );
};
