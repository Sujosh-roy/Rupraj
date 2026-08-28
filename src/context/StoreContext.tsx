import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  Product,
  CartItem,
  WishlistItem,
  CategoryId,
  SiteContent,
  DeliveryZone,
  Coupon,
  Order,
  Review,
  ColorOption,
} from '../types';
import {
  Language,
  getTranslation,
  formatCurrency,
  formatBanglaDigits,
} from '../utils/translations';

interface ToastInfo {
  id: string;
  message: string;
  type: 'success' | 'info' | 'error';
}

interface StoreContextType {
  // Language & i18n
  language: Language;
  setLanguage: (lang: Language) => void;
  isLanguagePanelOpen: boolean;
  setIsLanguagePanelOpen: (open: boolean) => void;
  t: (key: string, params?: Record<string, string | number>) => string;
  formatPrice: (amount: number) => string;
  formatNumber: (num: number | string) => string;

  products: Product[];
  isLoadingProducts: boolean;
  activeCategory: CategoryId;
  setActiveCategory: (cat: CategoryId) => void;
  activeCollection: 'all' | 'women' | 'men' | 'kids' | 'accessories';
  setActiveCollection: (col: 'all' | 'women' | 'men' | 'kids' | 'accessories') => void;
  activeFilter: 'all' | 'new' | 'sale' | 'featured' | 'popular';
  setActiveFilter: (f: 'all' | 'new' | 'sale' | 'featured' | 'popular') => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  sortBy: 'featured' | 'price_asc' | 'price_desc' | 'rating';
  setSortBy: (s: 'featured' | 'price_asc' | 'price_desc' | 'rating') => void;

  cart: CartItem[];
  cartCount: number;
  cartSubtotal: number;
  addToCart: (product: Product, size: string, color: ColorOption, quantity?: number) => void;
  removeFromCart: (cartItemId: string) => void;
  updateQuantity: (cartItemId: string, qty: number) => void;
  clearCart: () => void;

  wishlist: WishlistItem[];
  wishlistCount: number;
  isInWishlist: (productId: string) => boolean;
  toggleWishlist: (product: Product) => void;
  moveToCartFromWishlist: (product: Product) => void;

  siteContent: SiteContent | null;
  deliveryZones: DeliveryZone[];
  coupons: Coupon[];

  // Modals & Drawers
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  isWishlistOpen: boolean;
  setIsWishlistOpen: (open: boolean) => void;
  isSearchOpen: boolean;
  setIsSearchOpen: (open: boolean) => void;
  isAccountOpen: boolean;
  setIsAccountOpen: (open: boolean) => void;
  isCheckoutOpen: boolean;
  setIsCheckoutOpen: (open: boolean) => void;
  selectedProduct: Product | null;
  setSelectedProduct: (product: Product | null) => void;

  // Active Main View (Storefront vs Policy vs Contact vs Admin)
  currentView: 'home' | 'shop' | 'about' | 'contact' | 'policy' | 'admin';
  setCurrentView: (view: 'home' | 'shop' | 'about' | 'contact' | 'policy' | 'admin') => void;
  policyTab: 'privacy' | 'terms' | 'return' | 'shipping';
  setPolicyTab: (tab: 'privacy' | 'terms' | 'return' | 'shipping') => void;

  // Admin Auth
  adminToken: string | null;
  setAdminToken: (token: string | null) => void;
  adminUser: { username: string; name: string } | null;
  setAdminUser: (u: { username: string; name: string } | null) => void;
  isAdminLoggedIn: boolean;
  loginAdmin: (password: string) => Promise<boolean>;
  adminLogout: () => void;

  // Toast
  toast: ToastInfo | null;
  toasts: ToastInfo[];
  showToast: (message: string, type?: 'success' | 'info' | 'error') => void;

  // Recent searches
  recentSearches: string[];
  addRecentSearch: (query: string) => void;
  clearRecentSearches: () => void;

  // Refresh
  refreshProducts: () => Promise<void>;
  refreshSiteContent: () => Promise<void>;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Language State - Default to 'en' (English)
  const [language, setLanguageState] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem('rupshaj_language');
      if (saved === 'bn' || saved === 'en') return saved;
      return 'en'; // Default language: English
    } catch {
      return 'en';
    }
  });

  const [isLanguagePanelOpen, setIsLanguagePanelOpen] = useState(false);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    try {
      localStorage.setItem('rupshaj_language', lang);
    } catch (err) {
      console.error('Failed to save language preference:', err);
    }
  };

  const t = (key: string, params?: Record<string, string | number>) => {
    return getTranslation(key, language, params);
  };

  const formatPrice = (amount: number) => {
    return formatCurrency(amount, language);
  };

  const formatNumber = (num: number | string) => {
    return formatBanglaDigits(num, language);
  };

  const [products, setProducts] = useState<Product[]>([]);
  const [isLoadingProducts, setIsLoadingProducts] = useState(true);
  const [activeCategory, setActiveCategory] = useState<CategoryId>('all');
  const [activeCollection, setActiveCollection] = useState<'all' | 'women' | 'men' | 'kids' | 'accessories'>('all');
  const [activeFilter, setActiveFilter] = useState<'all' | 'new' | 'sale' | 'featured' | 'popular'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'featured' | 'price_asc' | 'price_desc' | 'rating'>('featured');

  // Persistence for Cart & Wishlist
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('rupshaj_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [wishlist, setWishlist] = useState<WishlistItem[]>(() => {
    try {
      const saved = localStorage.getItem('rupshaj_wishlist');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [siteContent, setSiteContent] = useState<SiteContent | null>(null);
  const [deliveryZones, setDeliveryZones] = useState<DeliveryZone[]>([]);
  const [coupons, setCoupons] = useState<Coupon[]>([]);

  // Drawers & Modals
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isAccountOpen, setIsAccountOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const [currentView, setCurrentViewState] = useState<'home' | 'shop' | 'about' | 'contact' | 'policy' | 'admin'>(() => {
    if (typeof window !== 'undefined' && (window.location.pathname === '/admin' || window.location.hash === '#/admin')) {
      return 'admin';
    }
    return 'home';
  });
  const [policyTab, setPolicyTab] = useState<'privacy' | 'terms' | 'return' | 'shipping'>('return');

  // Custom view switcher that keeps URL in sync with /admin
  const setCurrentView = (view: 'home' | 'shop' | 'about' | 'contact' | 'policy' | 'admin') => {
    setCurrentViewState(view);
    if (typeof window !== 'undefined') {
      if (view === 'admin') {
        window.history.pushState({ view: 'admin' }, '', '/admin');
      } else {
        if (window.location.pathname === '/admin') {
          window.history.pushState({ view }, '', '/');
        }
      }
    }
  };

  // Sync browser back/forward and URL navigation
  useEffect(() => {
    const handlePopState = () => {
      if (window.location.pathname === '/admin' || window.location.hash === '#/admin') {
        setCurrentViewState('admin');
      } else {
        setCurrentViewState('home');
      }
    };

    window.addEventListener('popstate', handlePopState);
    // Initial check in case pathname was /admin on load
    if (window.location.pathname === '/admin' || window.location.hash === '#/admin') {
      setCurrentViewState('admin');
    }

    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Admin Auth
  const [adminToken, setAdminToken] = useState<string | null>(() => {
    return sessionStorage.getItem('rupshaj_admin_token');
  });
  const [adminUser, setAdminUser] = useState<{ username: string; name: string } | null>(() => {
    try {
      const u = sessionStorage.getItem('rupshaj_admin_user');
      return u ? JSON.parse(u) : null;
    } catch {
      return null;
    }
  });

  const isAdminLoggedIn = Boolean(adminToken);

  const loginAdmin = async (password: string): Promise<boolean> => {
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });
      if (res.ok) {
        const data = await res.json();
        setAdminToken(data.token);
        setAdminUser(data.user || { username: 'admin', name: 'Rupshaj Admin' });
        sessionStorage.setItem('rupshaj_admin_token', data.token);
        sessionStorage.setItem('rupshaj_admin_user', JSON.stringify(data.user || { username: 'admin', name: 'Rupshaj Admin' }));
        return true;
      }
      return false;
    } catch (e) {
      console.error('Admin login error:', e);
      return false;
    }
  };

  // Toasts
  const [toasts, setToasts] = useState<ToastInfo[]>([]);

  // Search History
  const [recentSearches, setRecentSearches] = useState<string[]>(() => {
    try {
      const s = localStorage.getItem('rupshaj_recent_searches');
      return s ? JSON.parse(s) : ['সিল্ক গাউন', 'জামদানি শাড়ি', 'পাঞ্জাবি', 'লিনেন শার্ট'];
    } catch {
      return ['সিল্ক গাউন', 'জামদানি শাড়ি', 'পাঞ্জাবি', 'লিনেন শার্ট'];
    }
  });

  // Save Cart to LocalStorage
  useEffect(() => {
    localStorage.setItem('rupshaj_cart', JSON.stringify(cart));
  }, [cart]);

  // Save Wishlist to LocalStorage
  useEffect(() => {
    localStorage.setItem('rupshaj_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  // Fetch initial data
  const fetchProducts = async () => {
    try {
      setIsLoadingProducts(true);
      const res = await fetch('/api/products');
      if (res.ok) {
        const data = await res.json();
        setProducts(data.products || []);
      }
    } catch (err) {
      console.error('Failed to load products:', err);
    } finally {
      setIsLoadingProducts(false);
    }
  };

  const fetchContent = async () => {
    try {
      const [cRes, dRes, cpRes] = await Promise.all([
        fetch('/api/content'),
        fetch('/api/delivery'),
        fetch('/api/coupons'),
      ]);
      if (cRes.ok) {
        const data = await cRes.json();
        setSiteContent(data.content);
      }
      if (dRes.ok) {
        const data = await dRes.json();
        setDeliveryZones(data.zones);
      }
      if (cpRes.ok) {
        const data = await cpRes.json();
        setCoupons(data.coupons);
      }
    } catch (err) {
      console.error('Failed to load store content:', err);
    }
  };

  useEffect(() => {
    fetchProducts();
    fetchContent();
  }, []);

  const showToast = (message: string, type: 'success' | 'info' | 'error' = 'success') => {
    const id = `toast-${Date.now()}-${Math.random()}`;
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3500);
  };

  // Cart operations
  const addToCart = (product: Product, size: string, color: ColorOption, quantity = 1) => {
    const instanceId = `${product.id}-${size}-${color.name}`;
    setCart((prev) => {
      const existing = prev.find((item) => item.id === instanceId);
      if (existing) {
        return prev.map((item) =>
          item.id === instanceId ? { ...item, quantity: item.quantity + quantity } : item
        );
      } else {
        return [...prev, { id: instanceId, product, selectedSize: size, selectedColor: color, quantity }];
      }
    });

    showToast(`🛍️ "${product.bengaliName}" কার্টে যোগ করা হয়েছে!`, 'success');
  };

  const removeFromCart = (cartItemId: string) => {
    setCart((prev) => prev.filter((item) => item.id !== cartItemId));
    showToast('পণ্যটি কার্ট থেকে সরানো হয়েছে।', 'info');
  };

  const updateQuantity = (cartItemId: string, qty: number) => {
    if (qty <= 0) {
      removeFromCart(cartItemId);
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.id === cartItemId ? { ...item, quantity: qty } : item))
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
  const cartSubtotal = cart.reduce((total, item) => total + item.product.price * item.quantity, 0);

  // Wishlist operations
  const isInWishlist = (productId: string) => {
    return wishlist.some((item) => item.productId === productId);
  };

  const toggleWishlist = (product: Product) => {
    setWishlist((prev) => {
      const exists = prev.some((item) => item.productId === product.id);
      if (exists) {
        showToast(`উইশলিস্ট থেকে "${product.bengaliName}" সরানো হয়েছে।`, 'info');
        return prev.filter((item) => item.productId !== product.id);
      } else {
        showToast(`❤️ "${product.bengaliName}" উইশলিস্টে সেভ করা হয়েছে!`, 'success');
        return [...prev, { productId: product.id, product, addedAt: new Date().toISOString() }];
      }
    });
  };

  const moveToCartFromWishlist = (product: Product) => {
    const defaultSize = product.sizes[0] || 'M';
    const defaultColor = product.colors[0] || { name: 'Standard', hex: '#F25F5C' };
    addToCart(product, defaultSize, defaultColor, 1);
    setWishlist((prev) => prev.filter((item) => item.productId !== product.id));
  };

  const wishlistCount = wishlist.length;

  const addRecentSearch = (query: string) => {
    if (!query.trim()) return;
    setRecentSearches((prev) => {
      const filtered = prev.filter((q) => q.toLowerCase() !== query.toLowerCase());
      const updated = [query, ...filtered].slice(0, 8);
      localStorage.setItem('rupshaj_recent_searches', JSON.stringify(updated));
      return updated;
    });
  };

  const clearRecentSearches = () => {
    setRecentSearches([]);
    localStorage.removeItem('rupshaj_recent_searches');
  };

  const adminLogout = () => {
    setAdminToken(null);
    setAdminUser(null);
    sessionStorage.removeItem('rupshaj_admin_token');
    sessionStorage.removeItem('rupshaj_admin_user');
    setCurrentView('home');
    showToast('এডমিন প্যানেল থেকে লগআউট সম্পন্ন হয়েছে।', 'info');
  };

  return (
    <StoreContext.Provider
      value={{
        language,
        setLanguage,
        isLanguagePanelOpen,
        setIsLanguagePanelOpen,
        t,
        formatPrice,
        formatNumber,
        products,
        isLoadingProducts,
        activeCategory,
        setActiveCategory,
        activeCollection,
        setActiveCollection,
        activeFilter,
        setActiveFilter,
        searchQuery,
        setSearchQuery,
        sortBy,
        setSortBy,
        cart,
        cartCount,
        cartSubtotal,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        wishlist,
        wishlistCount,
        isInWishlist,
        toggleWishlist,
        moveToCartFromWishlist,
        siteContent,
        deliveryZones,
        coupons,
        isCartOpen,
        setIsCartOpen,
        isWishlistOpen,
        setIsWishlistOpen,
        isSearchOpen,
        setIsSearchOpen,
        isAccountOpen,
        setIsAccountOpen,
        isCheckoutOpen,
        setIsCheckoutOpen,
        selectedProduct,
        setSelectedProduct,
        currentView,
        setCurrentView,
        policyTab,
        setPolicyTab,
        adminToken,
        setAdminToken,
        adminUser,
        setAdminUser,
        isAdminLoggedIn,
        loginAdmin,
        adminLogout,
        logoutAdmin: adminLogout,
        toast: toasts[toasts.length - 1] || null,
        toasts,
        showToast,
        recentSearches,
        addRecentSearch,
        clearRecentSearches,
        refreshProducts: fetchProducts,
        refreshSiteContent: fetchContent,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return context;
};
