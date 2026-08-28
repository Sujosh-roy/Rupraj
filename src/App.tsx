import React from 'react';
import { StoreProvider, useStore } from './context/StoreContext';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { FeaturedCollections } from './components/FeaturedCollections';
import { CategoryNav } from './components/CategoryNav';
import { ProductGrid } from './components/ProductGrid';
import { PromoBanners } from './components/PromoBanners';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ProductModal } from './components/ProductModal';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { WishlistDrawer } from './components/WishlistDrawer';
import { SearchModal } from './components/SearchModal';
import { CustomerAccountModal } from './components/CustomerAccountModal';
import { AdminPanel } from './components/AdminPanel';
import { FloatingLanguageSwitcher } from './components/FloatingLanguageSwitcher';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// Toast Notification Container
const ToastNotification: React.FC = () => {
  const { toast } = useStore();

  if (!toast) return null;

  const getIcon = () => {
    switch (toast.type) {
      case 'success':
        return <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-none" />;
      case 'error':
        return <AlertCircle className="w-4 h-4 text-red-500 flex-none" />;
      default:
        return <Info className="w-4 h-4 text-[#F25F5C] flex-none" />;
    }
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: 50, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 20, scale: 0.9 }}
        className="fixed bottom-6 right-6 z-60 max-w-sm bg-white/80 backdrop-blur-xl px-4 py-3 rounded-2xl shadow-2xl border border-white/60 flex items-center gap-3 text-xs font-bold text-gray-800"
      >
        {getIcon()}
        <span>{toast.message}</span>
      </motion.div>
    </AnimatePresence>
  );
};

// Main Layout Content Controller
const MainContent: React.FC = () => {
  const { currentView } = useStore();

  if (currentView === 'admin') {
    return (
      <div className="min-h-screen bg-slate-900 text-slate-100">
        <AdminPanel />
        <ToastNotification />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#FCF9F7] text-[#1A1A1A] relative selection:bg-[#F25F5C]/20 selection:text-[#F25F5C]">
      {/* Ambient background light orbs for Frosted Glass refraction */}
      <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden">
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-[#F25F5C]/10 rounded-full blur-[100px]" />
        <div className="absolute top-1/3 -right-32 w-80 h-80 bg-[#FF8583]/10 rounded-full blur-[100px]" />
        <div className="absolute top-2/3 left-10 w-96 h-96 bg-[#FFE066]/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-10 right-1/4 w-80 h-80 bg-[#2EC4B6]/5 rounded-full blur-[100px]" />
      </div>

      {/* Navigation Bar */}
      <Navbar />

      {/* View Switcher */}
      <main className="flex-1">
        {currentView === 'home' && (
          <>
            <HeroSection />
            <FeaturedCollections />
            <CategoryNav />
            <ProductGrid />
            <PromoBanners />
            <AboutSection />
            <ContactSection />
          </>
        )}

        {currentView === 'shop' && (
          <div className="pt-2">
            <CategoryNav />
            <ProductGrid />
          </div>
        )}

        {currentView === 'about' && (
          <div className="pt-4">
            <AboutSection />
          </div>
        )}

        {currentView === 'contact' && (
          <div className="pt-4">
            <ContactSection />
          </div>
        )}
      </main>

      {/* Footer */}
      <Footer />

      {/* Global Modals & Drawers */}
      <ProductModal />
      <CartDrawer />
      <CheckoutModal />
      <WishlistDrawer />
      <SearchModal />
      <CustomerAccountModal />
      <FloatingLanguageSwitcher />
      <ToastNotification />
    </div>
  );
};

export default function App() {
  return (
    <StoreProvider>
      <MainContent />
    </StoreProvider>
  );
}
