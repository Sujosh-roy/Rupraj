import React from 'react';
import { useStore } from '../context/StoreContext';
import {
  Sparkles,
  Phone,
  Mail,
  MapPin,
  Heart,
  ShieldCheck,
  Lock,
  Truck,
  RotateCcw,
} from 'lucide-react';

export const Footer: React.FC = () => {
  const { setCurrentView, setIsAccountOpen, setIsAdminOpen, siteContent, language, t } = useStore();

  const handleNavClick = (view: 'home' | 'shop' | 'about' | 'contact') => {
    setCurrentView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="main-footer" className="bg-[#1E1E24]/90 backdrop-blur-2xl text-white pt-16 pb-8 border-t border-white/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top 4 Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          
          {/* Col 1: Brand & Bio (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#F25F5C] to-[#FF8583] flex items-center justify-center text-white shadow-lg shadow-[#F25F5C]/30">
                <Sparkles className="w-5 h-5" />
              </div>
              <div className="flex flex-col">
                <span className="font-bengali font-black text-2xl tracking-tight text-white">
                  {language === 'bn' ? 'রূপসাজ' : 'Rupshaj'}
                </span>
                <span className="text-[10px] uppercase font-bold tracking-[0.25em] text-[#FF8583]">
                  {language === 'bn' ? 'Rupshaj Fashion' : 'রূপসাজ ফ্যাশন'}
                </span>
              </div>
            </div>

            <p className="text-xs text-gray-300 leading-relaxed max-w-sm">
              {siteContent?.heroSubtitle ||
                (language === 'bn'
                  ? 'রূপসাজ – প্রিমিয়াম বাংলাদেশি ফ্যাশন ই-কমার্স প্ল্যাটফর্ম। ঐতিহ্যবাহী তাঁত ও আধুনিক সমকালীন ডিজাইনের নিখুঁত রূপ।'
                  : 'Rupshaj – Premium Bangladeshi Fashion E-commerce Platform. Celebrating traditional craftsmanship with contemporary elegance.')}
            </p>

            {/* Social Links */}
            <div className="flex items-center gap-2.5 pt-2">
              {['Facebook', 'Instagram', 'YouTube', 'TikTok'].map((platform) => (
                <a
                  key={platform}
                  href={`#${platform.toLowerCase()}`}
                  className="px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-md hover:bg-[#F25F5C] text-xs font-semibold border border-white/10 transition-colors"
                >
                  {platform}
                </a>
              ))}
            </div>
          </div>

          {/* Col 2: Quick Links (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-sm font-extrabold uppercase tracking-wider text-white">
              {t('quickLinks')}
            </h4>
            <ul className="space-y-2 text-xs text-gray-300">
              <li>
                <button
                  onClick={() => handleNavClick('home')}
                  className="hover:text-[#F25F5C] transition-colors"
                >
                  {t('home')}
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavClick('shop')}
                  className="hover:text-[#F25F5C] transition-colors"
                >
                  {t('allCollections')}
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavClick('about')}
                  className="hover:text-[#F25F5C] transition-colors"
                >
                  {t('aboutUs')}
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavClick('contact')}
                  className="hover:text-[#F25F5C] transition-colors"
                >
                  {t('contact')}
                </button>
              </li>
              <li>
                <button
                  onClick={() => setIsAccountOpen(true)}
                  className="hover:text-[#F25F5C] transition-colors text-[#FF8583] font-bold"
                >
                  {t('trackOrder')} 🚚
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Customer Policies (2 cols) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-sm font-extrabold uppercase tracking-wider text-white">
              {t('customerCare')}
            </h4>
            <ul className="space-y-2 text-xs text-gray-300">
              <li>
                <span className="hover:text-[#F25F5C] cursor-pointer">
                  {language === 'bn' ? '৭ দিনের রিটার্ন পলিসি' : '7-Day Return Policy'}
                </span>
              </li>
              <li>
                <span className="hover:text-[#F25F5C] cursor-pointer">
                  {language === 'bn' ? 'ডেলিভারি চার্জ গাইড' : 'Delivery Charges Guide'}
                </span>
              </li>
              <li>
                <span className="hover:text-[#F25F5C] cursor-pointer">
                  {language === 'bn' ? 'প্রাইভেসি ও শর্তাবলী' : 'Privacy & Terms'}
                </span>
              </li>
              <li>
                <span className="hover:text-[#F25F5C] cursor-pointer">
                  {language === 'bn' ? 'সাইজ গাইড চার্ট' : 'Size Guide Chart'}
                </span>
              </li>
              <li>
                <span className="hover:text-[#F25F5C] cursor-pointer">
                  {language === 'bn' ? 'হোলসেল ও ফ্র্যাঞ্চাইজ' : 'Wholesale & Franchise'}
                </span>
              </li>
            </ul>
          </div>

          {/* Col 4: Contact info (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-sm font-extrabold uppercase tracking-wider text-white">
              {t('contact')}
            </h4>
            <div className="space-y-2.5 text-xs text-gray-300">
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#F25F5C] flex-none" />
                <span>+880 1711 000000</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#F25F5C] flex-none" />
                <span>support@rupshaj.com</span>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#F25F5C] flex-none mt-0.5" />
                <span>{language === 'bn' ? 'হাউজ #২৮, রোড #১১, ধানমন্ডি, ঢাকা।' : 'House #28, Road #11, Dhanmondi, Dhaka.'}</span>
              </div>
            </div>

            {/* Newsletter form */}
            <div className="pt-2">
              <span className="text-[11px] font-bold text-gray-400 block mb-1">
                {t('newsletterTitle')}
              </span>
              <div className="flex gap-1.5">
                <input
                  type="email"
                  placeholder={language === 'bn' ? 'আপনার ইমেইল লিখুন' : 'Enter your email'}
                  className="px-3 py-1.5 bg-white/10 backdrop-blur-md rounded-xl text-xs text-white placeholder:text-gray-400 border border-white/20 focus:outline-none focus:border-[#F25F5C] flex-1"
                />
                <button className="px-3 py-1.5 rounded-xl bg-[#F25F5C] text-white text-xs font-bold hover:bg-[#E04E4B] transition-colors">
                  {t('subscribe')}
                </button>
              </div>
            </div>
          </div>

        </div>

        {/* Payment Methods Badges Row */}
        <div className="py-6 border-b border-white/10 flex flex-wrap items-center justify-between gap-4 text-xs text-gray-300">
          <div className="flex items-center gap-2">
            <span className="font-bold text-gray-400">
              {language === 'bn' ? 'অনুমোদিত পেমেন্ট পার্টনার:' : 'Accepted Payment Partners:'}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="px-3 py-1 bg-white/10 backdrop-blur-md border border-white/15 rounded-lg text-xs font-extrabold text-[#E2136E]">
              bKash
            </span>
            <span className="px-3 py-1 bg-white/10 backdrop-blur-md border border-white/15 rounded-lg text-xs font-extrabold text-[#F7921E]">
              Nagad
            </span>
            <span className="px-3 py-1 bg-white/10 backdrop-blur-md border border-white/15 rounded-lg text-xs font-extrabold text-[#8C3494]">
              Rocket
            </span>
            <span className="px-3 py-1 bg-white/10 backdrop-blur-md border border-white/15 rounded-lg text-xs font-extrabold text-blue-400">
              VISA
            </span>
            <span className="px-3 py-1 bg-white/10 backdrop-blur-md border border-white/15 rounded-lg text-xs font-extrabold text-amber-400">
              MasterCard
            </span>
            <span className="px-3 py-1 bg-[#F25F5C]/20 border border-[#F25F5C]/40 rounded-lg text-xs font-bold text-[#FF8583]">
              {t('cashOnDelivery')}
            </span>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Admin Portal Link */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-400">
          <p className="text-center sm:text-left">
            {t('copyright')}
          </p>

          <div className="flex items-center gap-4">
            {/* Admin Portal Route Link */}
            <button
              id="admin-portal-link"
              onClick={() => setCurrentView('admin')}
              className="inline-flex items-center gap-1.5 text-gray-400 hover:text-white transition-colors text-[11px] px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10"
              title="Merchant Admin Panel (/admin)"
            >
              <Lock className="w-3 h-3 text-[#F25F5C]" />
              <span>Merchant Admin (/admin)</span>
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
