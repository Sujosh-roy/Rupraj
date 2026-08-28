import React, { useState, useEffect } from 'react';
import { useStore } from '../context/StoreContext';
import {
  Search,
  Heart,
  ShoppingBag,
  User,
  Menu,
  X,
  Sparkles,
  Phone,
  ShieldCheck,
  Truck,
  RotateCcw,
  SlidersHorizontal,
  Globe,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const Navbar: React.FC = () => {
  const {
    cartCount,
    wishlistCount,
    setIsCartOpen,
    setIsWishlistOpen,
    setIsSearchOpen,
    setIsAccountOpen,
    setIsLanguagePanelOpen,
    language,
    setLanguage,
    t,
    currentView,
    setCurrentView,
    setActiveCategory,
    setActiveFilter,
    setActiveCollection,
    siteContent,
  } = useStore();

  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [cartBouncing, setCartBouncing] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Bounce cart icon whenever cartCount increments
  useEffect(() => {
    if (cartCount > 0) {
      setCartBouncing(true);
      const timer = setTimeout(() => setCartBouncing(false), 500);
      return () => clearTimeout(timer);
    }
  }, [cartCount]);

  const handleNavClick = (view: 'home' | 'shop' | 'about' | 'contact', filter?: 'all' | 'new' | 'sale') => {
    setCurrentView(view);
    if (filter) {
      setActiveFilter(filter);
    } else {
      setActiveFilter('all');
    }
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Top Announcement Bar */}
      <div id="announcement-bar" className="bg-[#1E1E24] text-white text-xs py-2 px-4 transition-all">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left">
          <div className="flex items-center justify-center gap-2 font-medium">
            <span className="inline-flex items-center justify-center px-2 py-0.5 rounded-full bg-[#F25F5C] text-white text-[10px] font-bold uppercase tracking-wider">
              {t('announcementOffer')}
            </span>
            <span className="text-gray-200">
              {language === 'bn'
                ? siteContent?.announcementText || t('announcementText')
                : '✨ Free Nationwide Delivery on orders above ৳2,500! Coupon: RUPSHAJFREE'}
            </span>
          </div>

          <div className="hidden md:flex items-center gap-5 text-gray-300 text-xs">
            <span
              className="flex items-center gap-1.5 hover:text-[#F25F5C] transition-colors cursor-pointer"
              onClick={() => handleNavClick('contact')}
            >
              <Phone className="w-3.5 h-3.5 text-[#F25F5C]" />
              {siteContent?.phone || '+880 1711 000000'}
            </span>
            <span className="flex items-center gap-1 text-gray-400">
              <Truck className="w-3.5 h-3.5 text-[#F25F5C]" />
              {t('nationwideDelivery')}
            </span>
            <span className="flex items-center gap-1 text-gray-400">
              <RotateCcw className="w-3.5 h-3.5 text-[#F25F5C]" />
              {t('easyReturn7Days')}
            </span>

            {/* Language Switcher Button in Top Bar */}
            <button
              onClick={() => setIsLanguagePanelOpen(true)}
              className="flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white/10 hover:bg-[#F25F5C] text-white text-[11px] font-bold transition-all border border-white/20"
              title={t('switchLanguage')}
            >
              <Globe className="w-3 h-3 text-coral-300" />
              <span>{language === 'en' ? 'English (EN)' : 'বাংলা (BN)'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Sticky Navbar with Apple-like frosted glass */}
      <header
        id="main-navbar"
        className={`sticky top-0 z-40 w-full transition-all duration-300 ${
          isScrolled
            ? 'bg-white/70 backdrop-blur-xl shadow-[0_8px_30px_rgb(0,0,0,0.06)] py-3 border-b border-white/60'
            : 'bg-white/60 backdrop-blur-xl py-4 border-b border-white/40 shadow-xs'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4">
            
            {/* Mobile Menu Button & Search Trigger */}
            <div className="flex items-center gap-2 lg:hidden">
              <button
                id="mobile-menu-toggle"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2.5 rounded-2xl bg-white/70 backdrop-blur-md border border-white/60 text-gray-700 hover:bg-[#F25F5C]/10 hover:text-[#F25F5C] transition-all focus:outline-none shadow-xs"
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>

              <button
                id="mobile-search-btn"
                onClick={() => setIsSearchOpen(true)}
                className="p-2.5 rounded-2xl bg-white/70 backdrop-blur-md border border-white/60 text-gray-700 hover:bg-[#F25F5C]/10 hover:text-[#F25F5C] transition-all shadow-xs"
                aria-label="Search"
              >
                <Search className="w-5 h-5" />
              </button>
            </div>

            {/* Brand Logo - রূপসাজ / Rupshaj */}
            <div className="flex items-center">
              <button
                id="brand-logo-btn"
                onClick={() => handleNavClick('home')}
                className="flex items-center gap-2.5 group text-left focus:outline-none"
              >
                {/* Custom coral stylized emblem */}
                <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#F25F5C] to-[#FF8583] flex items-center justify-center text-white shadow-md shadow-[#F25F5C]/25 group-hover:scale-105 transition-transform duration-300">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div className="flex flex-col">
                  <span className="text-2xl font-bold tracking-tight text-[#1E1E24] group-hover:text-[#F25F5C] transition-colors leading-none">
                    {language === 'bn' ? 'রূপসাজ' : 'Rupshaj'}
                  </span>
                  <span className="text-[10px] font-semibold tracking-widest text-[#F25F5C] uppercase mt-0.5">
                    {language === 'bn' ? 'RUPSHAJ • ঢাকা' : 'RUPSHAJ • DHAKA'}
                  </span>
                </div>
              </button>
            </div>

            {/* Desktop Navigation Links */}
            <nav id="desktop-nav" className="hidden lg:flex items-center space-x-1 xl:space-x-2">
              <button
                id="nav-home"
                onClick={() => handleNavClick('home')}
                className={`px-3.5 py-2 rounded-full text-sm font-medium transition-all ${
                  currentView === 'home'
                    ? 'text-[#F25F5C] bg-[#F25F5C]/10 font-semibold border border-[#F25F5C]/20 shadow-xs'
                    : 'text-gray-700 hover:text-[#F25F5C] hover:bg-white/80'
                }`}
              >
                {t('home')}
              </button>

              <button
                id="nav-shop"
                onClick={() => handleNavClick('shop')}
                className={`px-3.5 py-2 rounded-full text-sm font-medium transition-all ${
                  currentView === 'shop'
                    ? 'text-[#F25F5C] bg-[#F25F5C]/10 font-semibold border border-[#F25F5C]/20 shadow-xs'
                    : 'text-gray-700 hover:text-[#F25F5C] hover:bg-white/80'
                }`}
              >
                {t('shop')}
              </button>

              <div className="relative group">
                <button
                  id="nav-categories"
                  onClick={() => {
                    setCurrentView('shop');
                    setActiveCategory('all');
                  }}
                  className="px-3.5 py-2 rounded-full text-sm font-medium text-gray-700 hover:text-[#F25F5C] hover:bg-white/80 transition-all flex items-center gap-1"
                >
                  {t('categoriesTitle')}
                </button>
              </div>

              <button
                id="nav-new-arrivals"
                onClick={() => handleNavClick('shop', 'new')}
                className="px-3.5 py-2 rounded-full text-sm font-medium text-gray-700 hover:text-[#F25F5C] hover:bg-white/80 transition-all flex items-center gap-1.5"
              >
                <span className="w-2 h-2 rounded-full bg-[#F25F5C] animate-pulse"></span>
                {t('newArrivals')}
              </button>

              <button
                id="nav-offers"
                onClick={() => handleNavClick('shop', 'sale')}
                className="px-3.5 py-2 rounded-full text-sm font-medium text-[#F25F5C] bg-[#FFD6D6]/40 hover:bg-[#FFD6D6]/70 border border-[#F25F5C]/20 transition-all font-semibold shadow-xs"
              >
                {t('hotSale')}
              </button>

              <button
                id="nav-about"
                onClick={() => handleNavClick('about')}
                className={`px-3.5 py-2 rounded-full text-sm font-medium transition-all ${
                  currentView === 'about'
                    ? 'text-[#F25F5C] bg-[#F25F5C]/10 font-semibold border border-[#F25F5C]/20 shadow-xs'
                    : 'text-gray-700 hover:text-[#F25F5C] hover:bg-white/80'
                }`}
              >
                {t('aboutUs')}
              </button>

              <button
                id="nav-contact"
                onClick={() => handleNavClick('contact')}
                className={`px-3.5 py-2 rounded-full text-sm font-medium transition-all ${
                  currentView === 'contact'
                    ? 'text-[#F25F5C] bg-[#F25F5C]/10 font-semibold border border-[#F25F5C]/20 shadow-xs'
                    : 'text-gray-700 hover:text-[#F25F5C] hover:bg-white/80'
                }`}
              >
                {t('contactUs')}
              </button>
            </nav>

            {/* Desktop Quick Search Bar & Right Action Icons */}
            <div className="flex items-center gap-2 sm:gap-3">
              {/* Quick Search Button (Desktop) */}
              <button
                id="desktop-search-trigger"
                onClick={() => setIsSearchOpen(true)}
                className="hidden xl:flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/60 backdrop-blur-md border border-white/60 text-gray-400 hover:border-[#F25F5C]/50 hover:bg-white/90 text-xs transition-all w-52 text-left shadow-xs"
              >
                <Search className="w-4 h-4 text-gray-400" />
                <span className="text-gray-500 truncate">{t('searchPlaceholder')}</span>
                <kbd className="ml-auto text-[10px] bg-gray-200/50 text-gray-600 px-1.5 py-0.5 rounded font-mono">
                  ⌘K
                </kbd>
              </button>

              <button
                id="desktop-search-icon-only"
                onClick={() => setIsSearchOpen(true)}
                className="xl:hidden hidden sm:flex p-2.5 rounded-full bg-white/70 backdrop-blur-md border border-white/60 text-gray-700 hover:bg-[#F25F5C]/10 hover:text-[#F25F5C] transition-all shadow-xs"
                aria-label="Search"
              >
                <Search className="w-5 h-5" />
              </button>

              {/* Wishlist Button */}
              <button
                id="nav-wishlist-btn"
                onClick={() => setIsWishlistOpen(true)}
                className="relative p-2.5 rounded-full bg-white/70 backdrop-blur-md border border-white/60 text-gray-700 hover:bg-[#F25F5C]/10 hover:text-[#F25F5C] transition-all group shadow-xs"
                aria-label="Wishlist"
                title={t('wishlist')}
              >
                <Heart className="w-5 h-5 group-hover:scale-110 transition-transform" />
                {wishlistCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-[#F25F5C] text-white text-[11px] font-bold rounded-full flex items-center justify-center shadow-sm animate-in zoom-in-50">
                    {wishlistCount}
                  </span>
                )}
              </button>

              {/* Cart Button */}
              <motion.button
                id="nav-cart-btn"
                animate={cartBouncing ? { scale: [1, 1.25, 0.95, 1.1, 1] } : { scale: 1 }}
                transition={{ duration: 0.4 }}
                onClick={() => setIsCartOpen(true)}
                className="relative flex items-center gap-2 px-3.5 py-2 rounded-full bg-gradient-to-r from-[#F25F5C] to-[#E04E4B] text-white font-medium text-sm shadow-md shadow-[#F25F5C]/30 hover:shadow-lg hover:shadow-[#F25F5C]/40 hover:brightness-105 transition-all active:scale-95"
                aria-label="Shopping Cart"
              >
                <ShoppingBag className="w-4 h-4" />
                <span className="hidden sm:inline text-xs font-semibold">{t('cart')}</span>
                <span className="bg-white text-[#F25F5C] text-xs font-bold px-2 py-0.5 rounded-full shadow-xs">
                  {cartCount}
                </span>
              </motion.button>

              {/* Customer Account Button */}
              <button
                id="nav-account-btn"
                onClick={() => setIsAccountOpen(true)}
                className="p-2.5 rounded-full bg-white/70 backdrop-blur-md border border-white/60 text-gray-700 hover:bg-[#F25F5C]/10 hover:text-[#F25F5C] transition-all shadow-xs"
                aria-label="User Account"
                title={t('myAccount')}
              >
                <User className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Slide-down Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              id="mobile-nav-drawer"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25, ease: 'easeInOut' }}
              className="lg:hidden bg-white/90 backdrop-blur-xl border-b border-white/60 overflow-hidden px-4 pt-3 pb-6 shadow-xl"
            >
              <div className="flex flex-col space-y-1">
                <button
                  onClick={() => handleNavClick('home')}
                  className={`w-full text-left px-4 py-3 rounded-2xl text-base font-medium transition-colors ${
                    currentView === 'home' ? 'bg-[#F25F5C]/10 text-[#F25F5C] font-semibold border border-[#F25F5C]/20' : 'text-gray-800 hover:bg-white/60'
                  }`}
                >
                  {t('home')}
                </button>
                <button
                  onClick={() => handleNavClick('shop')}
                  className={`w-full text-left px-4 py-3 rounded-2xl text-base font-medium transition-colors ${
                    currentView === 'shop' ? 'bg-[#F25F5C]/10 text-[#F25F5C] font-semibold border border-[#F25F5C]/20' : 'text-gray-800 hover:bg-white/60'
                  }`}
                >
                  {t('shop')}
                </button>
                <button
                  onClick={() => handleNavClick('shop', 'new')}
                  className="w-full text-left px-4 py-3 rounded-2xl text-base font-medium text-gray-800 flex items-center justify-between hover:bg-white/60"
                >
                  <span>{t('newArrivals')}</span>
                  <span className="text-[11px] bg-[#F25F5C] text-white px-2 py-0.5 rounded-full font-bold shadow-xs">
                    NEW
                  </span>
                </button>
                <button
                  onClick={() => handleNavClick('shop', 'sale')}
                  className="w-full text-left px-4 py-3 rounded-2xl text-base font-semibold text-[#F25F5C] bg-[#FFD6D6]/40 border border-[#F25F5C]/20"
                >
                  {t('hotSale')}
                </button>
                <button
                  onClick={() => handleNavClick('about')}
                  className="w-full text-left px-4 py-3 rounded-2xl text-base font-medium text-gray-800 hover:bg-white/60"
                >
                  {t('aboutUs')}
                </button>
                <button
                  onClick={() => handleNavClick('contact')}
                  className="w-full text-left px-4 py-3 rounded-2xl text-base font-medium text-gray-800 hover:bg-white/60"
                >
                  {t('contactUs')}
                </button>

                {/* Mobile Language Switcher Button */}
                <div className="pt-3 pb-1">
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      setIsLanguagePanelOpen(true);
                    }}
                    className="w-full flex items-center justify-between px-4 py-3 rounded-2xl bg-gray-50 border border-gray-200 text-gray-800 font-semibold text-sm"
                  >
                    <div className="flex items-center gap-2">
                      <Globe className="w-4 h-4 text-[#F25F5C]" />
                      <span>{t('language')}:</span>
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-[#F25F5C] text-white text-xs font-bold">
                      {language === 'en' ? 'English (EN)' : 'বাংলা (BN)'}
                    </span>
                  </button>
                </div>

                <div className="pt-2 border-t border-gray-100 flex flex-col gap-2">
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      setIsAccountOpen(true);
                    }}
                    className="w-full flex items-center justify-center gap-2 py-3 rounded-2xl bg-white/80 backdrop-blur-md border border-white/60 text-gray-800 font-semibold text-sm shadow-xs"
                  >
                    <User className="w-4 h-4 text-[#F25F5C]" />
                    {t('trackOrder')} / {t('myAccount')}
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
};

