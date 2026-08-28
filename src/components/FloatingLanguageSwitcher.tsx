import React, { useEffect, useRef } from 'react';
import { useStore } from '../context/StoreContext';
import { Language } from '../utils/translations';
import {
  Globe,
  Check,
  X,
  Languages,
  Sparkles,
  ArrowRight,
  ChevronLeft,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const FloatingLanguageSwitcher: React.FC = () => {
  const {
    language,
    setLanguage,
    isLanguagePanelOpen,
    setIsLanguagePanelOpen,
    t,
    showToast,
  } = useStore();

  const panelRef = useRef<HTMLDivElement>(null);

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isLanguagePanelOpen) {
        setIsLanguagePanelOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isLanguagePanelOpen, setIsLanguagePanelOpen]);

  const handleSelectLanguage = (lang: Language) => {
    if (lang === language) {
      setIsLanguagePanelOpen(false);
      return;
    }
    setLanguage(lang);
    showToast(
      lang === 'bn'
        ? 'ভাষা বাংলায় পরিবর্তন করা হয়েছে।'
        : 'Language switched to English.',
      'success'
    );
    setIsLanguagePanelOpen(false);
  };

  const handleQuickToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    const nextLang: Language = language === 'en' ? 'bn' : 'en';
    setLanguage(nextLang);
    showToast(
      nextLang === 'bn'
        ? 'ভাষা বাংলায় পরিবর্তন করা হয়েছে।'
        : 'Language switched to English.',
      'success'
    );
  };

  return (
    <>
      {/* Visible Minimal Floating Side Trigger */}
      <div
        id="floating-language-trigger"
        className="fixed right-0 top-1/2 -translate-y-1/2 z-40 flex items-center select-none"
      >
        <motion.div
          initial={{ x: 60, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="group relative"
        >
          {/* Main Floating Trigger Button */}
          <button
            onClick={() => setIsLanguagePanelOpen(true)}
            aria-label="Open Language Switcher"
            className="flex items-center gap-2 pl-3 pr-2.5 py-2.5 bg-white/85 hover:bg-white/95 backdrop-blur-2xl border-y border-l border-white/80 shadow-[0_10px_35px_rgba(0,0,0,0.12)] rounded-l-2xl text-gray-800 transition-all duration-300 hover:shadow-[0_15px_40px_rgba(242,95,92,0.25)] hover:border-[#F25F5C]/40 group-hover:translate-x-[-4px]"
          >
            {/* Pulsing subtle globe badge */}
            <div className="relative flex items-center justify-center w-7 h-7 rounded-xl bg-gradient-to-tr from-[#F25F5C] to-[#FF8583] text-white shadow-xs shadow-[#F25F5C]/30">
              <Globe className="w-4 h-4 animate-spin-slow" />
              <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-emerald-400 border border-white" />
            </div>

            {/* Language Text Indicator */}
            <div className="flex flex-col items-start text-left">
              <span className="text-[9px] font-bold uppercase tracking-wider text-gray-400 leading-tight">
                {language === 'en' ? 'Lang' : 'ভাষা'}
              </span>
              <span className="text-xs font-black text-gray-900 flex items-center gap-1">
                {language === 'en' ? 'EN' : 'বাংলা'}
              </span>
            </div>

            {/* Quick 1-Click Flip Button inside trigger */}
            <div
              onClick={handleQuickToggle}
              title={language === 'en' ? 'Switch to বাংলা' : 'Switch to English'}
              className="ml-1 p-1.5 rounded-lg bg-gray-100/80 hover:bg-[#F25F5C] hover:text-white text-gray-600 transition-colors text-[10px] font-extrabold flex items-center justify-center cursor-pointer shadow-2xs"
            >
              {language === 'en' ? 'বাংলা' : 'EN'}
            </div>
          </button>
        </motion.div>
      </div>

      {/* Slide-out & Fade Frosted Glass Language Panel Drawer */}
      <AnimatePresence>
        {isLanguagePanelOpen && (
          <div className="fixed inset-0 z-50 overflow-hidden flex justify-end">
            {/* Backdrop Blur Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={() => setIsLanguagePanelOpen(false)}
              className="fixed inset-0 bg-black/35 backdrop-blur-xs"
              aria-hidden="true"
            />

            {/* Drawer Side Panel */}
            <motion.div
              ref={panelRef}
              initial={{ x: '100%', opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: '100%', opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-sm sm:max-w-md bg-white/85 backdrop-blur-2xl border-l border-white/80 shadow-[0_25px_70px_rgba(0,0,0,0.3)] h-full flex flex-col justify-between overflow-y-auto z-55"
            >
              {/* Header */}
              <div>
                <div className="p-5 border-b border-white/60 bg-white/60 backdrop-blur-md flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#F25F5C] to-[#FF8583] text-white flex items-center justify-center shadow-md shadow-[#F25F5C]/25">
                      <Languages className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-base font-extrabold text-gray-900">
                        {t('languageSettings')}
                      </h3>
                      <p className="text-xs text-gray-500 font-medium">
                        {t('selectLanguage')}
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() => setIsLanguagePanelOpen(false)}
                    className="p-2 rounded-full text-gray-400 hover:text-gray-700 hover:bg-white/80 transition-all shadow-2xs"
                    aria-label="Close panel"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Instant Update Status Banner */}
                <div className="px-5 pt-4 pb-2">
                  <div className="p-3 rounded-2xl bg-[#FFF5F4]/80 backdrop-blur-md border border-[#F25F5C]/20 flex items-center gap-2.5 text-xs text-[#F25F5C] font-semibold shadow-2xs">
                    <Sparkles className="w-4 h-4 flex-none" />
                    <span>{t('instantUpdateNotice')}</span>
                  </div>
                </div>

                {/* Language Choices List */}
                <div className="p-5 space-y-3.5">
                  {/* English Option */}
                  <div
                    onClick={() => handleSelectLanguage('en')}
                    role="button"
                    tabIndex={0}
                    className={`group relative p-4 rounded-2xl border transition-all duration-200 cursor-pointer flex items-center justify-between ${
                      language === 'en'
                        ? 'bg-gradient-to-r from-white to-[#FFF5F4] border-[#F25F5C] shadow-md shadow-[#F25F5C]/10 ring-2 ring-[#F25F5C]/20'
                        : 'bg-white/60 backdrop-blur-md border-white/80 hover:bg-white/90 hover:border-gray-300 shadow-2xs'
                    }`}
                  >
                    <div className="flex items-center gap-3.5">
                      {/* Language Flag/Badge */}
                      <div
                        className={`w-11 h-11 rounded-2xl flex items-center justify-center font-black text-sm transition-all ${
                          language === 'en'
                            ? 'bg-[#F25F5C] text-white shadow-xs'
                            : 'bg-gray-100 text-gray-700 group-hover:bg-gray-200'
                        }`}
                      >
                        EN
                      </div>

                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="text-sm font-bold text-gray-900">
                            {t('english')}
                          </h4>
                          {language === 'en' && (
                            <span className="px-2 py-0.5 rounded-full bg-[#F25F5C]/10 text-[#F25F5C] text-[10px] font-black uppercase">
                              {t('currentLang')}
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-gray-500 mt-0.5">
                          {t('englishDesc')}
                        </p>
                      </div>
                    </div>

                    {/* Radio Checkmark */}
                    <div
                      className={`w-6 h-6 rounded-full flex items-center justify-center transition-all ${
                        language === 'en'
                          ? 'bg-[#F25F5C] text-white scale-105'
                          : 'border-2 border-gray-300 group-hover:border-gray-400'
                      }`}
                    >
                      {language === 'en' && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                    </div>
                  </div>

                  {/* Bengali Option */}
                  <div
                    onClick={() => handleSelectLanguage('bn')}
                    role="button"
                    tabIndex={0}
                    className={`group relative p-4 rounded-2xl border transition-all duration-200 cursor-pointer flex items-center justify-between ${
                      language === 'bn'
                        ? 'bg-gradient-to-r from-white to-[#FFF5F4] border-[#F25F5C] shadow-md shadow-[#F25F5C]/10 ring-2 ring-[#F25F5C]/20'
                        : 'bg-white/60 backdrop-blur-md border-white/80 hover:bg-white/90 hover:border-gray-300 shadow-2xs'
                    }`}
                  >
                    <div className="flex items-center gap-3.5">
                      {/* Language Flag/Badge */}
                      <div
                        className={`w-11 h-11 rounded-2xl flex items-center justify-center font-black text-sm transition-all ${
                          language === 'bn'
                            ? 'bg-[#F25F5C] text-white shadow-xs'
                            : 'bg-gray-100 text-gray-700 group-hover:bg-gray-200'
                        }`}
                      >
                        বাং
                      </div>

                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="text-sm font-bold text-gray-900">
                            {t('bengali')}
                          </h4>
                          {language === 'bn' && (
                            <span className="px-2 py-0.5 rounded-full bg-[#F25F5C]/10 text-[#F25F5C] text-[10px] font-black uppercase">
                              {t('currentLang')}
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-gray-500 mt-0.5">
                          {t('bengaliDesc')}
                        </p>
                      </div>
                    </div>

                    {/* Radio Checkmark */}
                    <div
                      className={`w-6 h-6 rounded-full flex items-center justify-center transition-all ${
                        language === 'bn'
                          ? 'bg-[#F25F5C] text-white scale-105'
                          : 'border-2 border-gray-300 group-hover:border-gray-400'
                      }`}
                    >
                      {language === 'bn' && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                    </div>
                  </div>
                </div>

                {/* Quick Toggle Switch Card */}
                <div className="px-5">
                  <div className="p-4 rounded-2xl bg-white/60 backdrop-blur-md border border-white/80 space-y-3 shadow-2xs">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-gray-600">
                        {t('switchLanguage')}
                      </span>
                      <span className="text-[11px] font-extrabold text-[#F25F5C]">
                        {language === 'en' ? 'EN ➔ বাংলা' : 'বাংলা ➔ EN'}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-2 p-1 bg-gray-100/80 rounded-xl">
                      <button
                        onClick={() => handleSelectLanguage('en')}
                        className={`py-2 px-3 rounded-lg text-xs font-bold transition-all ${
                          language === 'en'
                            ? 'bg-white text-gray-900 shadow-xs'
                            : 'text-gray-500 hover:text-gray-900'
                        }`}
                      >
                        English
                      </button>
                      <button
                        onClick={() => handleSelectLanguage('bn')}
                        className={`py-2 px-3 rounded-lg text-xs font-bold transition-all ${
                          language === 'bn'
                            ? 'bg-white text-[#F25F5C] shadow-xs'
                            : 'text-gray-500 hover:text-gray-900'
                        }`}
                      >
                        বাংলা
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Footer Guidance */}
              <div className="p-5 border-t border-white/60 bg-white/60 backdrop-blur-md">
                <button
                  onClick={() => setIsLanguagePanelOpen(false)}
                  className="w-full py-3.5 px-4 rounded-2xl bg-gradient-to-r from-[#F25F5C] to-[#E04E4B] text-white text-xs font-bold shadow-lg shadow-[#F25F5C]/25 hover:shadow-xl hover:shadow-[#F25F5C]/35 active:scale-98 transition-all flex items-center justify-center gap-2"
                >
                  <span>{t('close')}</span>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
