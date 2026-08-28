import React from 'react';
import { useStore } from '../context/StoreContext';
import { ArrowRight, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

interface CollectionItem {
  id: string;
  title: string;
  bengaliTitle: string;
  subtitle: string;
  bengaliSubtitle: string;
  tag: 'women' | 'men' | 'kids' | 'accessories';
  bgGradient: string;
  textColor: string;
  buttonBg: string;
  buttonText: string;
  image: string;
}

const collections: CollectionItem[] = [
  {
    id: 'col-women',
    title: "Women's Gallery",
    bengaliTitle: 'উইমেন্স গ্যালারি',
    subtitle: 'Gowns, Jamdani Sarees & Casual Kurtis',
    bengaliSubtitle: 'গাউন, জামদানি শাড়ি ও ক্যাজুয়াল কুর্তি',
    tag: 'women',
    bgGradient: 'from-[#FFD8D7] to-[#FFAAA6]',
    textColor: 'text-[#8A1C14]',
    buttonBg: 'bg-[#F25F5C] hover:bg-[#E04E4B] text-white',
    buttonText: 'কালেকশন দেখুন',
    image:
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'col-kids',
    title: 'Kids & Children Fashion',
    bengaliTitle: 'কিডস ফ্যাশন',
    subtitle: 'Soft Cotton & Festive Outfits for Kids',
    bengaliSubtitle: 'বাচ্চাদের সফট কটন ফেস্টিভ পোশাক',
    tag: 'kids',
    bgGradient: 'from-[#FFE8D6] to-[#F7C59F]',
    textColor: 'text-[#7F4F24]',
    buttonBg: 'bg-[#E07A5F] hover:bg-[#C85A32] text-white',
    buttonText: 'কালেকশন দেখুন',
    image:
      'https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'col-men',
    title: "Men's Collection",
    bengaliTitle: 'মেনস ফ্যাশন',
    subtitle: 'Premium Panjabis, Shirts & Denims',
    bengaliSubtitle: 'প্রিমিয়াম পাঞ্জাবি, শার্ট ও জিন্স',
    tag: 'men',
    bgGradient: 'from-[#E2EAFC] to-[#C1D3FE]',
    textColor: 'text-[#1D3557]',
    buttonBg: 'bg-[#1D3557] hover:bg-[#0D1B2A] text-white',
    buttonText: 'কালেকশন দেখুন',
    image:
      'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'col-acc',
    title: 'Bags & Accessories',
    bengaliTitle: 'ব্যাগ ও জুয়েলারি',
    subtitle: 'Handcrafted Leather & Gold-Plated Jewelry',
    bengaliSubtitle: 'হ্যান্ডক্রাফটেড লেদার ও গোল্ড প্লেটেড সেট',
    tag: 'accessories',
    bgGradient: 'from-[#D8E2DC] to-[#B8C0BA]',
    textColor: 'text-[#2D3142]',
    buttonBg: 'bg-[#3D405B] hover:bg-[#2B2D42] text-white',
    buttonText: 'কালেকশন দেখুন',
    image:
      'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=600&q=80',
  },
];

export const FeaturedCollections: React.FC = () => {
  const { setActiveCollection, setCurrentView, setActiveCategory, language, t } = useStore();

  const handleCollectionSelect = (tag: 'women' | 'men' | 'kids' | 'accessories') => {
    setActiveCollection(tag);
    setActiveCategory('all');
    setCurrentView('shop');
    const el = document.getElementById('products-grid-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="featured-collections-section" className="py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading with subtle accent dot */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#F25F5C] mb-1">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{t('featuredCollections')}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1E1E24] tracking-tight">
            {language === 'bn'
              ? 'প্রিমিয়াম শেডস ও ফেস্টিভ কালেকশন'
              : 'Premium Shades & Collections'}
          </h2>
          <div className="w-16 h-1 bg-[#F25F5C] rounded-full mx-auto mt-2.5 opacity-80" />
        </div>

        {/* Horizontally Arranged Capsule Cards */}
        <div className="flex overflow-x-auto no-scrollbar pb-4 -mx-4 px-4 sm:mx-0 sm:px-0 gap-4 sm:gap-6 snap-x snap-mandatory">
          {collections.map((col, idx) => (
            <motion.div
              key={col.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              whileHover={{ y: -4, scale: 1.02 }}
              onClick={() => handleCollectionSelect(col.tag)}
              className={`flex-none w-[280px] sm:w-[300px] lg:w-[calc(25%-18px)] rounded-[32px] bg-gradient-to-br ${col.bgGradient} p-4 sm:p-5 border border-white/70 backdrop-blur-xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-2xl hover:border-white transition-all duration-300 cursor-pointer flex flex-col justify-between relative overflow-hidden group snap-start`}
            >
              {/* Background circular decoration */}
              <div className="absolute -right-6 -bottom-6 w-32 h-32 rounded-full bg-white/30 backdrop-blur-md pointer-events-none group-hover:scale-125 transition-transform duration-500" />

              {/* Top Text Info */}
              <div className="relative z-10">
                <span className="text-[11px] font-bold uppercase tracking-wider text-black/50">
                  {language === 'bn' ? col.bengaliTitle : col.title}
                </span>
                <h3 className={`text-lg sm:text-xl font-bold ${col.textColor} mt-0.5 leading-snug`}>
                  {language === 'bn' ? col.bengaliTitle : col.title}
                </h3>
                <p className="text-xs text-black/60 mt-1 line-clamp-1 font-medium">
                  {language === 'bn' ? col.bengaliSubtitle : col.subtitle}
                </p>
              </div>

              {/* Model Image inside capsule container */}
              <div className="relative z-10 my-4 h-40 sm:h-44 rounded-2xl overflow-hidden shadow-inner bg-white/50 backdrop-blur-md border border-white/40">
                <img
                  src={col.image}
                  alt={col.title}
                  className="w-full h-full object-cover object-center group-hover:scale-108 transition-transform duration-500 ease-out"
                />
              </div>

              {/* CTA Button */}
              <div className="relative z-10 flex items-center justify-between pt-1">
                <span className={`text-xs font-bold px-4 py-2 rounded-full shadow-xs flex items-center gap-1.5 transition-all ${col.buttonBg}`}>
                  <span>{t('viewCollections')}</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
