import React, { useState, useEffect } from 'react';
import { useStore } from '../context/StoreContext';
import { Sparkles, ArrowRight, Clock, Flame, Tag } from 'lucide-react';
import { motion } from 'motion/react';

export const PromoBanners: React.FC = () => {
  const { setActiveFilter, setCurrentView, setActiveCategory, language, formatNumber } = useStore();

  // Countdown timer state for Flash Sale
  const [timeLeft, setTimeLeft] = useState({
    hours: 14,
    minutes: 42,
    seconds: 19,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: 59, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        }
        return { hours: 24, minutes: 0, seconds: 0 };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleSaleClick = () => {
    setActiveFilter('sale');
    setActiveCategory('all');
    setCurrentView('shop');
    const el = document.getElementById('products-grid-section');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleNewClick = () => {
    setActiveFilter('new');
    setActiveCategory('all');
    setCurrentView('shop');
    const el = document.getElementById('products-grid-section');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="promo-banners-section" className="py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        
        {/* Large Flash Sale Banner with Countdown */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative rounded-[32px] sm:rounded-[40px] overflow-hidden bg-gradient-to-r from-[#1E1E24]/90 via-[#2B2D42]/90 to-[#1E1E24]/90 backdrop-blur-xl border border-white/10 text-white p-6 sm:p-10 shadow-xl flex flex-col lg:flex-row items-center justify-between gap-8"
        >
          {/* Subtle Background Glow */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#F25F5C]/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-72 h-72 bg-[#FF7573]/15 rounded-full blur-2xl pointer-events-none" />

          {/* Left Text & Countdown */}
          <div className="relative z-10 space-y-4 max-w-xl text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-[#FF8583] text-xs font-bold uppercase tracking-wider">
              <Flame className="w-4 h-4 text-[#F25F5C] animate-bounce" />
              <span>
                {language === 'bn' ? 'ফেস্টিভ ফ্ল্যাশ সেল • লিমিটেড টাইম অফার' : 'Festive Flash Sale • Limited Time Offer'}
              </span>
            </div>

            <h2 className="text-2xl sm:text-4xl font-black tracking-tight leading-tight">
              {language === 'bn'
                ? 'ঈদ ও ফেস্টিভ কালেকশন – ফ্ল্যাট ২০% পর্যন্ত বিশেষ ছাড়!'
                : 'Eid & Festive Collections – Up to 20% Special Discount!'}
            </h2>

            <p className="text-xs sm:text-sm text-gray-300 font-medium">
              {language === 'bn'
                ? 'প্রিমিয়াম জামদানি, সিল্ক শাড়ি, ডিজাইনার কুর্তি ও এক্সক্লুসিভ পাঞ্জাবিতে চলছে আকর্ষণীয় মূল্যছাড়। অফারটি দ্রুত শেষ হওয়ার আগেই লুফে নিন।'
                : 'Enjoy irresistible promotional discounts on premium Jamdani, silk sarees, designer kurtis, and exclusive menswear panjabis. Grab before stocks run out!'}
            </p>

            {/* Countdown Box */}
            <div className="flex items-center justify-center lg:justify-start gap-3 pt-2">
              <div className="flex flex-col items-center justify-center bg-white/15 backdrop-blur-md rounded-2xl w-16 h-16 border border-white/20 shadow-inner">
                <span className="text-xl sm:text-2xl font-black text-white">
                  {formatNumber(String(timeLeft.hours).padStart(2, '0'))}
                </span>
                <span className="text-[10px] text-gray-300 font-bold uppercase">
                  {language === 'bn' ? 'ঘণ্টা' : 'Hours'}
                </span>
              </div>
              <span className="text-2xl font-bold text-[#F25F5C]">:</span>
              <div className="flex flex-col items-center justify-center bg-white/15 backdrop-blur-md rounded-2xl w-16 h-16 border border-white/20 shadow-inner">
                <span className="text-xl sm:text-2xl font-black text-white">
                  {formatNumber(String(timeLeft.minutes).padStart(2, '0'))}
                </span>
                <span className="text-[10px] text-gray-300 font-bold uppercase">
                  {language === 'bn' ? 'মিনিট' : 'Mins'}
                </span>
              </div>
              <span className="text-2xl font-bold text-[#F25F5C]">:</span>
              <div className="flex flex-col items-center justify-center bg-white/15 backdrop-blur-md rounded-2xl w-16 h-16 border border-white/20 shadow-inner">
                <span className="text-xl sm:text-2xl font-black text-[#FF8583]">
                  {formatNumber(String(timeLeft.seconds).padStart(2, '0'))}
                </span>
                <span className="text-[10px] text-gray-300 font-bold uppercase">
                  {language === 'bn' ? 'সেকেন্ড' : 'Secs'}
                </span>
              </div>
            </div>
          </div>

          {/* Right Action & Visual Badge */}
          <div className="relative z-10 flex flex-col sm:flex-row items-center gap-4">
            <button
              onClick={handleSaleClick}
              className="px-8 py-4 rounded-full bg-gradient-to-r from-[#F25F5C] to-[#E04E4B] text-white font-extrabold text-sm shadow-xl shadow-[#F25F5C]/40 hover:shadow-2xl hover:shadow-[#F25F5C]/60 hover:scale-105 transition-all flex items-center gap-2 active:scale-95"
            >
              <Tag className="w-4 h-4" />
              <span>{language === 'bn' ? 'অফার প্রডাক্ট দেখুন' : 'View Sale Items'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </motion.div>

        {/* 2 Split Grid Banners */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Banner 1: New Trendy Summer */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="rounded-[32px] p-6 sm:p-8 bg-gradient-to-br from-rose-50/70 to-orange-50/70 backdrop-blur-xl border border-white/80 shadow-[0_8px_30px_rgb(0,0,0,0.03)] hover:shadow-xl flex flex-col sm:flex-row items-center justify-between gap-6 relative overflow-hidden group cursor-pointer"
            onClick={handleNewClick}
          >
            <div className="space-y-2 z-10">
              <span className="text-[11px] font-bold text-[#F25F5C] uppercase tracking-wider">
                {language === 'bn' ? 'নতুন ট্রেন্ড ২০২৬' : 'Trending 2026'}
              </span>
              <h3 className="text-xl sm:text-2xl font-extrabold text-[#1E1E24]">
                {language === 'bn' ? 'সামার ফ্যাশন ক্যাজুয়াল ওয়্যার' : 'Summer Casual & Everyday Fashion'}
              </h3>
              <p className="text-xs text-gray-600 max-w-xs">
                {language === 'bn'
                  ? 'হালকা, আরামদায়ক ও ট্রেন্ডি কটনের চমৎকার নতুন সমাহার।'
                  : 'Breezy, comfortable, and trendy cotton wear designed for everyday flair.'}
              </p>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#F25F5C] pt-2 group-hover:translate-x-1 transition-transform">
                <span>{language === 'bn' ? 'কালেকশন এক্সপ্লোর করুন' : 'Explore Collection'}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>

            <img
              src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=400&q=80"
              alt="Summer fashion"
              className="w-36 h-44 sm:w-40 sm:h-48 object-cover rounded-2xl shadow-md border border-white/60 group-hover:scale-105 transition-transform duration-500 flex-none"
            />
          </motion.div>

          {/* Banner 2: Premium Silk & Handloom */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="rounded-[32px] p-6 sm:p-8 bg-gradient-to-br from-blue-50/70 to-indigo-50/70 backdrop-blur-xl border border-white/80 shadow-[0_8px_30px_rgb(0,0,0,0.03)] hover:shadow-xl flex flex-col sm:flex-row items-center justify-between gap-6 relative overflow-hidden group cursor-pointer"
            onClick={handleSaleClick}
          >
            <div className="space-y-2 z-10">
              <span className="text-[11px] font-bold text-blue-700 uppercase tracking-wider">
                {language === 'bn' ? 'ঐতিহ্যবাহী নকশা' : 'Heritage Craftsmanship'}
              </span>
              <h3 className="text-xl sm:text-2xl font-extrabold text-[#1E1E24]">
                {language === 'bn' ? 'খাঁটি জামদানি ও সিল্ক কালেকশন' : 'Pure Jamdani & Silk Heritage'}
              </h3>
              <p className="text-xs text-gray-600 max-w-xs">
                {language === 'bn'
                  ? 'বাংলার ঐতিহ্য ও আধুনিক রুচির মেলবন্ধনে তৈরি হস্তশিল্প।'
                  : 'Handwoven by master artisans connecting heritage threads with contemporary grace.'}
              </p>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-700 pt-2 group-hover:translate-x-1 transition-transform">
                <span>{language === 'bn' ? 'এক্সক্লুসিভ শাড়ি দেখুন' : 'View Exclusive Sarees'}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>

            <img
              src="https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=400&q=80"
              alt="Silk sarees"
              className="w-36 h-44 sm:w-40 sm:h-48 object-cover rounded-2xl shadow-md border border-white/60 group-hover:scale-105 transition-transform duration-500 flex-none"
            />
          </motion.div>

        </div>

      </div>
    </section>
  );
};
