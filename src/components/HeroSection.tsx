import React from 'react';
import { useStore } from '../context/StoreContext';
import { ArrowRight, Sparkles, Star, ShieldCheck, HeartHandshake, Zap } from 'lucide-react';
import { motion } from 'motion/react';

export const HeroSection: React.FC = () => {
  const { setCurrentView, setActiveFilter, siteContent, setActiveCollection, language, t, formatNumber } = useStore();

  const handleShopNow = () => {
    setCurrentView('shop');
    setActiveFilter('all');
    window.scrollTo({ top: 600, behavior: 'smooth' });
  };

  const handleViewCollections = () => {
    const el = document.getElementById('featured-collections-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else {
      setCurrentView('shop');
    }
  };

  return (
    <section id="hero-section" className="relative overflow-hidden pt-6 pb-12 lg:py-16">
      {/* Background Soft Glows */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#F25F5C]/10 rounded-full blur-3xl pointer-events-none -z-10 translate-x-1/3 -translate-y-1/4" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#FFB5A7]/15 rounded-full blur-3xl pointer-events-none -z-10 -translate-x-1/3 translate-y-1/4" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          
          {/* Left Column: Headline & Promotional Copy */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col items-start space-y-6 text-left"
          >
            {/* Small Promotional Pill */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/70 backdrop-blur-md border border-white/80 shadow-xs">
              <span className="w-2 h-2 rounded-full bg-[#F25F5C] animate-ping" />
              <span className="text-xs sm:text-sm font-semibold text-[#F25F5C] tracking-wide">
                {language === 'bn'
                  ? siteContent?.heroPromoText || t('heroPromo')
                  : 'Up to 20% Off This Week'}
              </span>
            </div>

            {/* Headline */}
            <div className="space-y-1">
              <h1 className="text-4xl sm:text-5xl xl:text-6xl font-extrabold text-[#1E1E24] tracking-tight leading-[1.15]">
                {language === 'bn'
                  ? siteContent?.heroHeadline || t('heroHeadline')
                  : 'Your Style,'}{' '}
                <br className="hidden sm:inline" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F25F5C] via-[#FF6B6B] to-[#E04E4B]">
                  {language === 'bn'
                    ? siteContent?.heroHeadlineHighlight || t('heroHeadlineHighlight')
                    : 'Your Expression'}
                </span>
              </h1>
            </div>

            {/* Supporting Text */}
            <p className="text-base sm:text-lg text-gray-600 max-w-xl leading-relaxed font-normal">
              {language === 'bn'
                ? siteContent?.heroDescription || t('heroDescription')
                : 'Trendy fashion, premium heritage crafts, and seamless online shopping tailored for Bangladesh. 100% authentic cotton, silk & designer Jamdani.'}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2 w-full sm:w-auto">
              <button
                id="hero-shop-now-btn"
                onClick={handleShopNow}
                className="flex-1 sm:flex-none flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-gradient-to-r from-[#F25F5C] to-[#E04E4B] text-white font-semibold text-base shadow-lg shadow-[#F25F5C]/35 hover:shadow-xl hover:shadow-[#F25F5C]/45 hover:-translate-y-0.5 active:translate-y-0 active:scale-98 transition-all duration-200"
              >
                <span>{t('shopNow')}</span>
                <ArrowRight className="w-5 h-5" />
              </button>

              <button
                id="hero-collections-btn"
                onClick={handleViewCollections}
                className="flex-1 sm:flex-none flex items-center justify-center px-7 py-4 rounded-full bg-white/75 backdrop-blur-md hover:bg-white/95 text-gray-800 font-semibold text-base border border-white/80 shadow-xs hover:border-[#F25F5C]/40 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200"
              >
                {t('viewCollections')}
              </button>
            </div>

            {/* Customer Happiness Proof / Social Proof Banner */}
            <div className="pt-4 border-t border-white/60 flex flex-wrap items-center gap-4">
              <div className="flex -space-x-2.5 overflow-hidden">
                <img
                  className="inline-block h-10 w-10 rounded-full ring-2 ring-white object-cover"
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80"
                  alt="Customer"
                />
                <img
                  className="inline-block h-10 w-10 rounded-full ring-2 ring-white object-cover"
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80"
                  alt="Customer"
                />
                <img
                  className="inline-block h-10 w-10 rounded-full ring-2 ring-white object-cover"
                  src="https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=150&q=80"
                  alt="Customer"
                />
              </div>

              <div className="flex flex-col">
                <div className="flex items-center gap-1 text-amber-500">
                  <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                  <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                  <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                  <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                  <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                  <span className="text-xs font-bold text-gray-800 ml-1">
                    {language === 'bn' ? '৪.৯ / ৫.০' : '4.9 / 5.0'}
                  </span>
                </div>
                <span className="text-xs text-gray-500 font-medium">
                  {language === 'bn'
                    ? '৮,৫০০+ সন্তুষ্ট গ্রাহকের ভালোবাসা ও রিভিউ'
                    : '8,500+ Happy Customers & Verified Reviews'}
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Hero Fashion Visual Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 relative flex justify-center items-center"
          >
            {/* Coral Background Pill Container */}
            <div className="relative w-full max-w-[460px] aspect-[4/5] rounded-[32px] sm:rounded-[40px] bg-gradient-to-b from-[#F25F5C] via-[#EB5757] to-[#D94542] p-4 sm:p-6 shadow-[0_25px_60px_-15px_rgba(242,95,92,0.4)] overflow-hidden flex flex-col justify-end">
              
              {/* Abstract Decorative Circles */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[340px] h-[340px] rounded-full border border-white/20 pointer-events-none" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[420px] h-[420px] rounded-full border border-white/10 pointer-events-none" />
              
              {/* Inner High-Fashion Model Image */}
              <div className="relative w-full h-full rounded-[24px] sm:rounded-[30px] overflow-hidden group">
                <img
                  id="hero-model-image"
                  src={
                    siteContent?.heroImageUrl ||
                    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1000&q=80'
                  }
                  alt="রূপসাজ ফ্যাশন মডেল"
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                
                {/* Subtle Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
              </div>

              {/* Floating Badge 1: Summer/Festive New Drop */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute top-8 left-6 sm:-left-3 bg-white/75 backdrop-blur-xl px-4 py-2.5 rounded-2xl shadow-xl border border-white/80 flex items-center gap-3 z-10"
              >
                <div className="w-8 h-8 rounded-xl bg-[#F25F5C]/15 flex items-center justify-center text-[#F25F5C]">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-wider text-gray-500 font-bold">
                    {t('newArrivals')}
                  </div>
                  <div className="text-xs font-bold text-gray-800">
                    {language === 'bn' ? 'সামার ড্রপ ২০২৬' : 'Summer Drop 2026'}
                  </div>
                </div>
              </motion.div>

              {/* Floating Badge 2: Cash on Delivery available */}
              <motion.div
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                className="absolute bottom-10 right-6 sm:-right-4 bg-white/75 backdrop-blur-xl px-4 py-2.5 rounded-2xl shadow-xl border border-white/80 flex items-center gap-3 z-10"
              >
                <div className="w-8 h-8 rounded-xl bg-emerald-100 flex items-center justify-center text-emerald-600">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-wider text-gray-500 font-bold">
                    {t('cashOnDelivery')}
                  </div>
                  <div className="text-xs font-bold text-gray-800">
                    {t('nationwideDelivery')}
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
