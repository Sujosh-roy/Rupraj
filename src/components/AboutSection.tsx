import React from 'react';
import { Sparkles, ShieldCheck, HeartHandshake, Award, Truck } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const AboutSection: React.FC = () => {
  const { language } = useStore();

  return (
    <section id="about-section" className="py-16 bg-white/40 backdrop-blur-xl border-t border-white/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#F25F5C] mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{language === 'bn' ? 'আমাদের গল্প ও পরিচিতি' : 'Our Story & Brand Identity'}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-[#1E1E24] tracking-tight">
            {language === 'bn' ? 'রূপসাজ – ঐতিহ্য ও আধুনিকতার মেলবন্ধন' : 'Rupshaj – Merging Heritage with Modern Elegance'}
          </h2>
          <div className="w-16 h-1 bg-[#F25F5C] rounded-full mx-auto mt-3" />
        </div>

        {/* 2 Column Story & Visual */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Text */}
          <div className="lg:col-span-7 space-y-5 text-gray-700 text-sm sm:text-base leading-relaxed">
            <p className="font-medium">
              <strong className="text-[#F25F5C] font-bold">রূপসাজ (Rupshaj)</strong>{' '}
              {language === 'bn'
                ? 'বাংলাদেশের একটি সমকালীন ও প্রিমিয়াম ফ্যাশন ব্র্যান্ড। আমাদের লক্ষ্য বাংলাদেশের সমৃদ্ধ ঐতিহ্যবাহী বয়নশিল্প, জামদানি, খাদি ও সিল্কের শৈল্পিক কারুকাজকে আধুনিক ট্রেন্ড ও রুচিশীল কাট-প্যাটার্নে উপস্থাপন করা।'
                : 'is a contemporary premium Bangladeshi fashion brand. Our mission is to blend Bengal’s rich heritage of handloom weaving, Jamdani, Khadi, and Silk artistry with modern cuts, comfortable silhouettes, and elegant color palettes.'}
            </p>
            <p>
              {language === 'bn'
                ? 'আমরা প্রতিটি পোশাকে ফ্যাব্রিকের শতভাগ বিশুদ্ধতা, কালার ফাস্টনেস এবং আরাম নিশ্চিত করি। যেকোনো উৎসব, ঈদ, পূজা, বিয়ে কিংবা দৈনন্দিন অফিস বা ক্যাজুয়াল আউটফিট—রূপসাজ আপনার ব্যক্তিত্বে এনে দেয় অনন্য আভিজাত্য।'
                : 'Every piece is tailored with pure organic fabrics, color fastness, and breathable comfort. Be it Eid festivals, weddings, formal workplace wear, or weekend outings—Rupshaj brings poise and timeless elegance to your wardrobe.'}
            </p>

            {/* Core Values Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              <div className="p-4 bg-white/70 backdrop-blur-md rounded-2xl border border-white/80 shadow-2xs space-y-1.5">
                <Award className="w-6 h-6 text-[#F25F5C]" />
                <h4 className="font-bold text-gray-900 text-sm">
                  {language === 'bn' ? '১০০% অথেনটিক কোয়ালিটি' : '100% Authentic Quality'}
                </h4>
                <p className="text-xs text-gray-500">
                  {language === 'bn' ? 'প্রিমিয়াম গ্রেড কাপড় ও নিখুঁত ফিনিশিং গ্যারান্টি।' : 'Premium-grade textiles with meticulous tailoring precision.'}
                </p>
              </div>

              <div className="p-4 bg-white/70 backdrop-blur-md rounded-2xl border border-white/80 shadow-2xs space-y-1.5">
                <HeartHandshake className="w-6 h-6 text-[#F25F5C]" />
                <h4 className="font-bold text-gray-900 text-sm">
                  {language === 'bn' ? 'দেশীয় কারিগরদের ক্ষমতায়ন' : 'Empowering Local Artisans'}
                </h4>
                <p className="text-xs text-gray-500">
                  {language === 'bn' ? 'বাংলার প্রান্তিক তাঁতি ও দক্ষ ট্রেইলরদের সরাসরি সহযোগিতা।' : 'Direct partnerships supporting Bangladeshi handloom weavers and artisans.'}
                </p>
              </div>

              <div className="p-4 bg-white/70 backdrop-blur-md rounded-2xl border border-white/80 shadow-2xs space-y-1.5">
                <Truck className="w-6 h-6 text-[#F25F5C]" />
                <h4 className="font-bold text-gray-900 text-sm">
                  {language === 'bn' ? 'দ্রুত ও নির্ভরযোগ্য ডেলিভারি' : 'Fast & Reliable Delivery'}
                </h4>
                <p className="text-xs text-gray-500">
                  {language === 'bn' ? 'ঢাকা ও সারাদেশে দ্রুততম ক্যাশ অন ডেলিভারি সুবিধা।' : 'Speedy Cash on Delivery across Dhaka and nationwide.'}
                </p>
              </div>

              <div className="p-4 bg-white/70 backdrop-blur-md rounded-2xl border border-white/80 shadow-2xs space-y-1.5">
                <ShieldCheck className="w-6 h-6 text-[#F25F5C]" />
                <h4 className="font-bold text-gray-900 text-sm">
                  {language === 'bn' ? '৭ দিনের সহজ রিটার্ন' : '7-Day Easy Exchange'}
                </h4>
                <p className="text-xs text-gray-500">
                  {language === 'bn' ? 'নিশ্চিন্ত কেনাকাটা ও ঝামেলাহীন এক্সচেঞ্জ পলিসি।' : 'Hassle-free sizing exchanges and worry-free shopping.'}
                </p>
              </div>
            </div>
          </div>

          {/* Right Imagery Collage */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-[32px] overflow-hidden shadow-2xl bg-[#FFF3F2] border border-white/60">
              <img
                src="https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=700&q=80"
                alt="Rupshaj craftsmanship"
                className="w-full h-96 sm:h-[450px] object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex flex-col justify-end p-6 text-white">
                <span className="text-xs font-bold text-[#FF8583] uppercase tracking-wider">
                  {language === 'bn' ? 'ক্রাফটেড ইন বাংলাদেশ' : 'Crafted in Bangladesh'}
                </span>
                <h3 className="text-xl font-extrabold mt-1">
                  {language === 'bn' ? 'পোশাকে ফুটিয়ে তুলুন আপনার রূপ ও সাজ' : 'Embrace Your True Grace & Style'}
                </h3>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
