import React, { useState, useEffect } from 'react';
import { useStore } from '../context/StoreContext';
import { Product, Order, OrderStatus, Coupon, DeliveryZone, CategoryId } from '../types';
import {
  X,
  Lock,
  LayoutDashboard,
  Package,
  ShoppingBag,
  Tag,
  Truck,
  Settings,
  Plus,
  Trash2,
  Edit,
  CheckCircle2,
  TrendingUp,
  DollarSign,
  Clock,
  AlertCircle,
  Save,
  LogOut,
  Sparkles,
  ArrowLeft,
  Store,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const AdminPanel: React.FC<{ isModal?: boolean }> = ({ isModal = false }) => {
  const {
    currentView,
    setCurrentView,
    isAdminLoggedIn,
    adminToken,
    loginAdmin,
    logoutAdmin,
    products,
    refreshProducts,
    deliveryZones,
    siteContent,
    showToast,
  } = useStore();

  // Login form state
  const [adminPassword, setAdminPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  // Admin tabs: 'dashboard' | 'products' | 'orders' | 'coupons' | 'settings'
  const [activeTab, setActiveTab] = useState<'dashboard' | 'products' | 'orders' | 'coupons' | 'settings'>('dashboard');

  // Orders state
  const [ordersList, setOrdersList] = useState<Order[]>([]);
  const [isLoadingOrders, setIsLoadingOrders] = useState(false);

  // Coupons state
  const [couponsList, setCouponsList] = useState<Coupon[]>([]);

  // Product Add / Edit Modal State
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Partial<Product> | null>(null);

  // New Coupon Form State
  const [newCouponCode, setNewCouponCode] = useState('');
  const [newCouponType, setNewCouponType] = useState<'percentage' | 'fixed'>('percentage');
  const [newCouponValue, setNewCouponValue] = useState(10);
  const [newCouponMinOrder, setNewCouponMinOrder] = useState(1000);

  // Delivery Charges Edit
  const [zonesEdit, setZonesEdit] = useState<DeliveryZone[]>(deliveryZones);

  // Site Content Edit
  const [announcementEdit, setAnnouncementEdit] = useState(siteContent?.announcement || '');
  const [heroTitleEdit, setHeroTitleEdit] = useState(siteContent?.heroTitle || '');
  const [heroSubtitleEdit, setHeroSubtitleEdit] = useState(siteContent?.heroSubtitle || '');

  // Load orders and coupons when logged in
  useEffect(() => {
    if (isAdminLoggedIn && adminToken) {
      fetchAdminData();
    }
  }, [isAdminLoggedIn, adminToken]);

  const fetchAdminData = async () => {
    setIsLoadingOrders(true);
    try {
      // Fetch Orders
      const orderRes = await fetch('/api/admin/orders', {
        headers: { Authorization: `Bearer ${adminToken}` },
      });
      if (orderRes.ok) {
        const data = await orderRes.json();
        setOrdersList(data.orders || []);
      }

      // Fetch Coupons
      const couponRes = await fetch('/api/admin/coupons', {
        headers: { Authorization: `Bearer ${adminToken}` },
      });
      if (couponRes.ok) {
        const data = await couponRes.json();
        setCouponsList(data.coupons || []);
      }
    } catch (err) {
      console.error('Error fetching admin data:', err);
    } finally {
      setIsLoadingOrders(false);
    }
  };

  // If used as a standalone route (/admin) or embedded view
  if (!isModal && currentView !== 'admin') return null;

  // Handle Admin Login
  const handleAdminLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoggingIn(true);
    setLoginError('');

    const success = await loginAdmin(adminPassword);
    setIsLoggingIn(false);

    if (success) {
      setAdminPassword('');
      showToast('অ্যাডমিন ড্যাশবোর্ডে স্বাগতম!', 'success');
    } else {
      setLoginError('ভুল অ্যাডমিন পাসওয়ার্ড। অনুগ্রহ করে আবার চেষ্টা করুন।');
    }
  };

  // Handle Order Status Update
  const handleUpdateOrderStatus = async (orderId: string, newStatus: OrderStatus) => {
    try {
      const res = await fetch(`/api/admin/orders/${orderId}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${adminToken}`,
        },
        body: JSON.stringify({ status: newStatus }),
      });

      if (res.ok) {
        setOrdersList((prev) =>
          prev.map((o) => (o.id === orderId ? { ...o, orderStatus: newStatus } : o))
        );
        showToast(`অর্ডার স্ট্যাটাস '${newStatus}' এ পরিবর্তন করা হয়েছে।`, 'success');
      } else {
        showToast('স্ট্যাটাস আপডেট ব্যর্থ হয়েছে।', 'error');
      }
    } catch {
      showToast('সার্ভার এরর।', 'error');
    }
  };

  // Handle Save / Edit Product
  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProduct?.name || !editingProduct?.bengaliName || !editingProduct?.price) {
      showToast('প্রয়োজনীয় ফিল্ডগুলো পূরণ করুন।', 'error');
      return;
    }

    try {
      if (editingProduct.id) {
        // Edit
        const res = await fetch(`/api/admin/products/${editingProduct.id}`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${adminToken}`,
          },
          body: JSON.stringify(editingProduct),
        });

        if (res.ok) {
          showToast('পণ্য সফলভাবে আপডেট করা হয়েছে।', 'success');
          setIsProductModalOpen(false);
          setEditingProduct(null);
          refreshProducts();
        }
      } else {
        // Create
        const res = await fetch('/api/admin/products', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${adminToken}`,
          },
          body: JSON.stringify(editingProduct),
        });

        if (res.ok) {
          showToast('নতুন পণ্য যুক্ত করা হয়েছে।', 'success');
          setIsProductModalOpen(false);
          setEditingProduct(null);
          refreshProducts();
        }
      }
    } catch {
      showToast('পণ্য সেভ করা যায়নি।', 'error');
    }
  };

  // Handle Delete Product
  const handleDeleteProduct = async (id: string) => {
    if (!window.confirm('আপনি কি নিশ্চিত এই পণ্যটি ডিলিট করতে চান?')) return;

    try {
      const res = await fetch(`/api/admin/products/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${adminToken}` },
      });

      if (res.ok) {
        showToast('পণ্যটি সফলভাবে মুছে ফেলা হয়েছে।', 'success');
        refreshProducts();
      }
    } catch {
      showToast('ডিলিট ব্যর্থ হয়েছে।', 'error');
    }
  };

  // Handle Create Coupon
  const handleCreateCoupon = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCouponCode.trim()) return;

    try {
      const res = await fetch('/api/admin/coupons', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${adminToken}`,
        },
        body: JSON.stringify({
          code: newCouponCode.trim().toUpperCase(),
          discountType: newCouponType,
          discountValue: Number(newCouponValue),
          minOrderAmount: Number(newCouponMinOrder),
          isActive: true,
          expiresAt: '2026-12-31',
        }),
      });

      if (res.ok) {
        const data = await res.json();
        setCouponsList((prev) => [data.coupon, ...prev]);
        setNewCouponCode('');
        showToast('নতুন কুপন সফলভাবে তৈরি হয়েছে।', 'success');
      }
    } catch {
      showToast('কুপন তৈরি করা যায়নি।', 'error');
    }
  };

  // Handle Delete Coupon
  const handleDeleteCoupon = async (id: string) => {
    try {
      const res = await fetch(`/api/admin/coupons/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${adminToken}` },
      });

      if (res.ok) {
        setCouponsList((prev) => prev.filter((c) => c.id !== id));
        showToast('কুপন মুছে ফেলা হয়েছে।', 'success');
      }
    } catch {
      showToast('কুপন ডিলিট ব্যর্থ হয়েছে।', 'error');
    }
  };

  // Handle Save Settings
  const handleSaveSettings = async () => {
    try {
      const res = await fetch('/api/admin/content', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${adminToken}`,
        },
        body: JSON.stringify({
          announcement: announcementEdit,
          heroTitle: heroTitleEdit,
          heroSubtitle: heroSubtitleEdit,
          deliveryZones: zonesEdit,
        }),
      });

      if (res.ok) {
        showToast('সাইট সেটিংস সফলভাবে সংরক্ষিত হয়েছে।', 'success');
      }
    } catch {
      showToast('সেটিংস সংরক্ষণ ব্যর্থ হয়েছে।', 'error');
    }
  };

  // Calculate Metrics
  const totalRevenue = ordersList.reduce((sum, o) => sum + o.total, 0);
  const pendingOrdersCount = ordersList.filter((o) => o.orderStatus === 'pending').length;
  const processingOrdersCount = ordersList.filter((o) => o.orderStatus === 'processing' || o.orderStatus === 'confirmed').length;

  return (
    <div id="admin-panel-page" className="min-h-screen bg-slate-900 text-slate-100 flex flex-col">
      {/* Admin Top Navigation Bar */}
      <div className="bg-[#18181B] border-b border-slate-800 px-4 sm:px-8 py-3.5 flex items-center justify-between sticky top-0 z-30 shadow-md">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#F25F5C] to-[#FF7573] flex items-center justify-center text-white shadow-md">
            <Lock className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-base sm:text-lg font-black tracking-wide text-white">
                রূপসাজ অ্যাডমিন কন্ট্রোল প্যানেল
              </h1>
              <span className="text-[10px] bg-red-500/20 text-[#FF8583] border border-red-500/30 px-2 py-0.5 rounded-full font-mono font-bold">
                /admin
              </span>
            </div>
            <p className="text-[11px] text-slate-400 font-medium">
              {isAdminLoggedIn ? 'লগইন স্ট্যাটাস: অথেনটিকেটেড (Admin Active)' : 'সুরক্ষিত অ্যাডমিন পোর্টাল'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {/* Back to storefront button */}
          <button
            onClick={() => setCurrentView('home')}
            className="px-3.5 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-slate-200 text-xs font-bold transition-all flex items-center gap-2 border border-white/10"
            title="মূল ওয়েবসাইটে ফিরে যান"
          >
            <Store className="w-4 h-4 text-[#F25F5C]" />
            <span className="hidden sm:inline">মূল ওয়েবসাইটে যান</span>
          </button>

          {isAdminLoggedIn && (
            <button
              onClick={logoutAdmin}
              className="px-3.5 py-1.5 rounded-xl bg-red-600/20 hover:bg-red-600 text-red-300 hover:text-white text-xs font-bold transition-colors flex items-center gap-1.5 border border-red-500/30"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>লগআউট</span>
            </button>
          )}
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col">
        {/* If Not Logged In -> Show Login Screen */}
        {!isAdminLoggedIn ? (
          <div className="flex-1 flex items-center justify-center p-4 sm:p-8 min-h-[70vh]">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              className="w-full max-w-md bg-[#1F2430] p-6 sm:p-10 rounded-[32px] border border-slate-800 shadow-2xl space-y-6 text-center"
            >
              <div className="w-16 h-16 rounded-3xl bg-[#F25F5C]/15 text-[#F25F5C] flex items-center justify-center mx-auto shadow-inner border border-[#F25F5C]/25">
                <Lock className="w-8 h-8" />
              </div>

              <div>
                <h2 className="text-2xl font-black text-white">
                  অ্যাডমিন সিকিউরিটি ভেরিফিকেশন
                </h2>
                <p className="text-xs text-slate-400 mt-2">
                  দয়া করে অ্যাডমিন পাসওয়ার্ড প্রদান করে <span className="text-[#FF8583] font-mono font-bold">/admin</span> ড্যাশবোর্ডে প্রবেশ করুন।
                </p>
              </div>

              <form onSubmit={handleAdminLoginSubmit} className="space-y-4 text-left">
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1.5">
                    অ্যাডমিন পাসওয়ার্ড
                  </label>
                  <input
                    type="password"
                    required
                    placeholder="পাসওয়ার্ড লিখুন (Default: rupshaj_admin_2026)"
                    value={adminPassword}
                    onChange={(e) => setAdminPassword(e.target.value)}
                    className="w-full px-4 py-3 bg-[#151922] border border-slate-700 text-white rounded-2xl text-xs focus:ring-2 focus:ring-[#F25F5C] focus:outline-none placeholder:text-slate-500"
                  />
                  <div className="flex items-center justify-between mt-1.5 text-[11px] text-slate-400">
                    <span>Credentials: <code className="text-amber-300 font-mono font-bold">rupshaj_admin_2026</code> / <code className="text-amber-300 font-mono font-bold">admin123</code></span>
                  </div>
                </div>

                {loginError && (
                  <div className="p-3 bg-red-500/10 border border-red-500/30 text-red-300 rounded-xl text-xs font-bold flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 flex-none text-red-400" />
                    <span>{loginError}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isLoggingIn}
                  className="w-full py-3.5 rounded-2xl bg-[#F25F5C] hover:bg-[#E04E4B] text-white font-extrabold text-xs shadow-lg shadow-[#F25F5C]/35 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  {isLoggingIn ? 'যাচাই করা হচ্ছে...' : 'অ্যাডমিন ড্যাশবোর্ডে প্রবেশ করুন'}
                </button>
              </form>
            </motion.div>
          </div>
        ) : (
          /* Logged In Full Admin Dashboard View */
          <div className="flex-1 flex flex-col bg-slate-50 text-slate-800">
            {/* Tab Navigation */}
            <div className="flex border-b border-gray-200 bg-white px-4 sm:px-8 gap-2 overflow-x-auto no-scrollbar shadow-xs">
              <button
                onClick={() => setActiveTab('dashboard')}
                className={`py-3.5 px-4 font-bold text-xs flex items-center gap-2 border-b-2 transition-all whitespace-nowrap ${
                  activeTab === 'dashboard'
                    ? 'border-[#F25F5C] text-[#F25F5C]'
                    : 'border-transparent text-gray-600 hover:text-gray-900'
                }`}
              >
                <LayoutDashboard className="w-4 h-4" />
                <span>ড্যাশবোর্ড ওভারভিউ</span>
              </button>

              <button
                onClick={() => setActiveTab('orders')}
                className={`py-3.5 px-4 font-bold text-xs flex items-center gap-2 border-b-2 transition-all whitespace-nowrap ${
                  activeTab === 'orders'
                    ? 'border-[#F25F5C] text-[#F25F5C]'
                    : 'border-transparent text-gray-600 hover:text-gray-900'
                }`}
              >
                <ShoppingBag className="w-4 h-4" />
                <span>অর্ডার সমূহ ({ordersList.length})</span>
              </button>

              <button
                onClick={() => setActiveTab('products')}
                className={`py-3.5 px-4 font-bold text-xs flex items-center gap-2 border-b-2 transition-all whitespace-nowrap ${
                  activeTab === 'products'
                    ? 'border-[#F25F5C] text-[#F25F5C]'
                    : 'border-transparent text-gray-600 hover:text-gray-900'
                }`}
              >
                <Package className="w-4 h-4" />
                <span>পণ্য স্টক ({products.length})</span>
              </button>

              <button
                onClick={() => setActiveTab('coupons')}
                className={`py-3.5 px-4 font-bold text-xs flex items-center gap-2 border-b-2 transition-all whitespace-nowrap ${
                  activeTab === 'coupons'
                    ? 'border-[#F25F5C] text-[#F25F5C]'
                    : 'border-transparent text-gray-600 hover:text-gray-900'
                }`}
              >
                <Tag className="w-4 h-4" />
                <span>ডিসকাউন্ট কুপন</span>
              </button>

              <button
                onClick={() => setActiveTab('settings')}
                className={`py-3.5 px-4 font-bold text-xs flex items-center gap-2 border-b-2 transition-all whitespace-nowrap ${
                  activeTab === 'settings'
                    ? 'border-[#F25F5C] text-[#F25F5C]'
                    : 'border-transparent text-gray-600 hover:text-gray-900'
                }`}
              >
                <Settings className="w-4 h-4" />
                <span>স্টোর সেটিংস ও চার্জ</span>
              </button>
            </div>

            {/* Tab Contents */}
            <div className="flex-1 p-4 sm:p-8 max-w-7xl w-full mx-auto space-y-6 bg-[#FAF9F8]">
                
                {/* 1. DASHBOARD OVERVIEW */}
                {activeTab === 'dashboard' && (
                  <div className="space-y-6">
                    {/* Stat Cards */}
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                      <div className="p-5 bg-white rounded-3xl border border-gray-200/80 shadow-2xs space-y-1">
                        <span className="text-[11px] font-bold text-gray-400 uppercase">মোট বিক্রয় (Revenue)</span>
                        <h3 className="text-2xl font-black text-emerald-600">
                          ৳{totalRevenue.toLocaleString('bn-BD')}
                        </h3>
                        <span className="text-[10px] text-gray-500 font-semibold">সকল অর্ডারের সমষ্টি</span>
                      </div>

                      <div className="p-5 bg-white rounded-3xl border border-gray-200/80 shadow-2xs space-y-1">
                        <span className="text-[11px] font-bold text-gray-400 uppercase">মোট অর্ডার</span>
                        <h3 className="text-2xl font-black text-[#1E1E24]">
                          {ordersList.length} টি
                        </h3>
                        <span className="text-[10px] text-gray-500 font-semibold">লাইভ ডেটাবেস</span>
                      </div>

                      <div className="p-5 bg-white rounded-3xl border border-gray-200/80 shadow-2xs space-y-1">
                        <span className="text-[11px] font-bold text-gray-400 uppercase">পেন্ডিং অর্ডার</span>
                        <h3 className="text-2xl font-black text-amber-500">
                          {pendingOrdersCount} টি
                        </h3>
                        <span className="text-[10px] text-gray-500 font-semibold">কনফার্মেশন অপেক্ষারত</span>
                      </div>

                      <div className="p-5 bg-white rounded-3xl border border-gray-200/80 shadow-2xs space-y-1">
                        <span className="text-[11px] font-bold text-gray-400 uppercase">একটিভ প্রডাক্টস</span>
                        <h3 className="text-2xl font-black text-[#F25F5C]">
                          {products.length} টি
                        </h3>
                        <span className="text-[10px] text-gray-500 font-semibold">স্টোরফ্রন্টে প্রদর্শিত</span>
                      </div>
                    </div>

                    {/* Quick Recent Orders Table */}
                    <div className="bg-white rounded-3xl border border-gray-200/80 p-5 shadow-2xs space-y-4">
                      <div className="flex items-center justify-between">
                        <h3 className="text-sm font-extrabold text-[#1E1E24]">
                          সাম্প্রতিক অর্ডারসমূহ (Recent Orders)
                        </h3>
                        <button
                          onClick={() => setActiveTab('orders')}
                          className="text-xs font-bold text-[#F25F5C] hover:underline"
                        >
                          সব অর্ডার দেখুন
                        </button>
                      </div>

                      <div className="overflow-x-auto">
                        <table className="w-full text-xs text-left text-gray-700">
                          <thead className="bg-gray-50 text-gray-400 font-bold uppercase text-[10px]">
                            <tr>
                              <th className="p-3">অর্ডার নং</th>
                              <th className="p-3">গ্রাহকের নাম ও ফোন</th>
                              <th className="p-3">মূল্য</th>
                              <th className="p-3">পেমেন্ট</th>
                              <th className="p-3">স্ট্যাটাস</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-gray-100">
                            {ordersList.slice(0, 5).map((ord) => (
                              <tr key={ord.id} className="hover:bg-gray-50/80">
                                <td className="p-3 font-bold font-mono text-[#F25F5C]">{ord.orderNumber}</td>
                                <td className="p-3">
                                  <span className="font-bold block">{ord.customerName}</span>
                                  <span className="text-[10px] text-gray-400">{ord.phone}</span>
                                </td>
                                <td className="p-3 font-black">৳{ord.total.toLocaleString('bn-BD')}</td>
                                <td className="p-3 uppercase font-bold text-[10px]">{ord.paymentMethod}</td>
                                <td className="p-3">
                                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#F25F5C]/10 text-[#F25F5C]">
                                    {ord.orderStatus}
                                  </span>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                )}

                {/* 2. ORDERS MANAGEMENT */}
                {activeTab === 'orders' && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="text-base font-extrabold text-[#1E1E24]">
                        সকল গ্রাহকের অর্ডার তালিকা
                      </h3>
                      <button
                        onClick={fetchAdminData}
                        className="px-3 py-1.5 bg-white border border-gray-200 rounded-xl text-xs font-bold text-gray-700 hover:bg-gray-50"
                      >
                        রিফ্রেশ
                      </button>
                    </div>

                    <div className="bg-white rounded-3xl border border-gray-200 shadow-2xs overflow-hidden">
                      <div className="overflow-x-auto">
                        <table className="w-full text-xs text-left text-gray-700">
                          <thead className="bg-gray-50 text-gray-500 font-bold uppercase text-[10px]">
                            <tr>
                              <th className="p-3.5">অর্ডার নং ও সময়</th>
                              <th className="p-3.5">গ্রাহকের বিবরণ</th>
                              <th className="p-3.5">আইটেম ও সাইজ</th>
                              <th className="p-3.5">সর্বমোট</th>
                              <th className="p-3.5">পেমেন্ট</th>
                              <th className="p-3.5">স্ট্যাটাস পরিবর্তন</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-gray-100">
                            {ordersList.map((ord) => (
                              <tr key={ord.id} className="hover:bg-gray-50/50">
                                <td className="p-3.5 font-mono">
                                  <span className="font-bold text-[#F25F5C] block">{ord.orderNumber}</span>
                                  <span className="text-[10px] text-gray-400">{ord.createdAt?.split('T')[0]}</span>
                                </td>
                                <td className="p-3.5">
                                  <strong className="block text-gray-900">{ord.customerName}</strong>
                                  <span className="text-[10px] text-gray-500 block">{ord.phone}</span>
                                  <span className="text-[10px] text-gray-400 block max-w-xs truncate">{ord.address}, {ord.district}</span>
                                </td>
                                <td className="p-3.5">
                                  <div className="space-y-0.5 text-[10px]">
                                    {ord.items.map((it, i) => (
                                      <div key={i} className="font-medium text-gray-600">
                                        • {it.bengaliName} ({it.size}, {it.quantity}x)
                                      </div>
                                    ))}
                                  </div>
                                </td>
                                <td className="p-3.5 font-black text-sm text-gray-900">
                                  ৳{ord.total.toLocaleString('bn-BD')}
                                </td>
                                <td className="p-3.5">
                                  <span className="font-bold uppercase text-[10px] block">{ord.paymentMethod}</span>
                                  {ord.transactionId && (
                                    <span className="text-[9px] text-[#E2136E] font-mono block">
                                      Trx: {ord.transactionId}
                                    </span>
                                  )}
                                </td>
                                <td className="p-3.5">
                                  <select
                                    value={ord.orderStatus}
                                    onChange={(e) => handleUpdateOrderStatus(ord.id, e.target.value as OrderStatus)}
                                    className="p-1.5 bg-gray-50 border border-gray-200 rounded-lg text-xs font-bold text-gray-800 focus:ring-2 focus:ring-[#F25F5C]"
                                  >
                                    <option value="pending">পেন্ডিং (Pending)</option>
                                    <option value="confirmed">কনফার্মড (Confirmed)</option>
                                    <option value="processing">প্রসেসিং (Processing)</option>
                                    <option value="shipped">শিপড (Shipped)</option>
                                    <option value="delivered">ডেলিভার্ড (Delivered)</option>
                                    <option value="cancelled">বাতিল (Cancelled)</option>
                                  </select>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                )}

                {/* 3. PRODUCTS MANAGEMENT */}
                {activeTab === 'products' && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="text-base font-extrabold text-[#1E1E24]">
                        পণ্য তালিকা ও স্টক ব্যবস্থাপনা
                      </h3>
                      <button
                        onClick={() => {
                          setEditingProduct({
                            name: '',
                            bengaliName: '',
                            category: 'dresses',
                            categoryName: 'ড্রেস ও শাড়ি',
                            collection: 'women',
                            price: 2500,
                            originalPrice: 3200,
                            discountPercent: 20,
                            shortDescription: '',
                            description: '',
                            images: [
                              'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=600&q=80',
                            ],
                            sizes: ['S', 'M', 'L', 'XL'],
                            colors: [{ name: 'Royal Red', hex: '#F25F5C' }],
                            rating: 4.9,
                            reviewCount: 12,
                            inStock: true,
                            stockCount: 20,
                            badge: 'নতুন',
                            specifications: {
                              fabric: 'প্রিমিয়াম কটন ও সিল্ক',
                              fit: 'রেগুলার ফিট',
                              care: 'ড্রাই ওয়াশ প্রযোজ্য',
                              origin: 'বাংলাদেশ',
                            },
                          });
                          setIsProductModalOpen(true);
                        }}
                        className="px-4 py-2 bg-[#F25F5C] hover:bg-[#E04E4B] text-white text-xs font-bold rounded-2xl transition-all shadow-md shadow-[#F25F5C]/30 flex items-center gap-1.5"
                      >
                        <Plus className="w-4 h-4" />
                        <span>নতুন পণ্য যোগ করুন</span>
                      </button>
                    </div>

                    <div className="bg-white rounded-3xl border border-gray-200 shadow-2xs overflow-hidden">
                      <div className="overflow-x-auto">
                        <table className="w-full text-xs text-left text-gray-700">
                          <thead className="bg-gray-50 text-gray-500 font-bold uppercase text-[10px]">
                            <tr>
                              <th className="p-3.5">ছবি ও নাম</th>
                              <th className="p-3.5">ক্যাটাগরি</th>
                              <th className="p-3.5">মূল্য (৳)</th>
                              <th className="p-3.5">স্টক</th>
                              <th className="p-3.5">ব্যাজ</th>
                              <th className="p-3.5 text-right">অ্যাকশন</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-gray-100">
                            {products.map((prod) => (
                              <tr key={prod.id} className="hover:bg-gray-50/50">
                                <td className="p-3.5">
                                  <div className="flex items-center gap-3">
                                    <img
                                      src={prod.images[0]}
                                      alt={prod.bengaliName}
                                      className="w-10 h-12 object-cover rounded-lg"
                                    />
                                    <div>
                                      <strong className="block text-gray-900">{prod.bengaliName}</strong>
                                      <span className="text-[10px] text-gray-400">{prod.name}</span>
                                    </div>
                                  </div>
                                </td>
                                <td className="p-3.5 font-semibold text-gray-600">{prod.categoryName}</td>
                                <td className="p-3.5 font-black text-gray-900">৳{prod.price.toLocaleString('bn-BD')}</td>
                                <td className="p-3.5">
                                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                                    prod.inStock ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'
                                  }`}>
                                    {prod.stockCount} টি
                                  </span>
                                </td>
                                <td className="p-3.5">
                                  {prod.badge && (
                                    <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-[#F25F5C]/10 text-[#F25F5C]">
                                      {prod.badge}
                                    </span>
                                  )}
                                </td>
                                <td className="p-3.5 text-right">
                                  <div className="flex items-center justify-end gap-1.5">
                                    <button
                                      onClick={() => {
                                        setEditingProduct(prod);
                                        setIsProductModalOpen(true);
                                      }}
                                      className="p-1.5 text-gray-500 hover:text-blue-600 hover:bg-gray-100 rounded-lg"
                                      title="এডিট"
                                    >
                                      <Edit className="w-4 h-4" />
                                    </button>
                                    <button
                                      onClick={() => handleDeleteProduct(prod.id)}
                                      className="p-1.5 text-gray-500 hover:text-red-600 hover:bg-gray-100 rounded-lg"
                                      title="ডিলিট"
                                    >
                                      <Trash2 className="w-4 h-4" />
                                    </button>
                                  </div>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                )}

                {/* 4. COUPONS MANAGEMENT */}
                {activeTab === 'coupons' && (
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                    {/* Add Coupon */}
                    <div className="lg:col-span-5 bg-white p-5 rounded-3xl border border-gray-200 shadow-2xs space-y-4">
                      <h3 className="text-sm font-extrabold text-[#1E1E24]">
                        নতুন প্রোমো কুপন তৈরি করুন
                      </h3>
                      <form onSubmit={handleCreateCoupon} className="space-y-3 text-xs">
                        <div>
                          <label className="block font-bold text-gray-700 mb-1">কুপন কোড (উদা: EID2026)</label>
                          <input
                            type="text"
                            required
                            placeholder="CODE"
                            value={newCouponCode}
                            onChange={(e) => setNewCouponCode(e.target.value.toUpperCase())}
                            className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl font-mono uppercase focus:ring-2 focus:ring-[#F25F5C]"
                          />
                        </div>

                        <div className="grid grid-cols-2 gap-2">
                          <div>
                            <label className="block font-bold text-gray-700 mb-1">ছাড়ের ধরন</label>
                            <select
                              value={newCouponType}
                              onChange={(e) => setNewCouponType(e.target.value as any)}
                              className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl"
                            >
                              <option value="percentage">শতকরা (%)</option>
                              <option value="fixed">ফিক্সড টাকা (৳)</option>
                            </select>
                          </div>
                          <div>
                            <label className="block font-bold text-gray-700 mb-1">ছাড়ের পরিমাণ</label>
                            <input
                              type="number"
                              required
                              value={newCouponValue}
                              onChange={(e) => setNewCouponValue(Number(e.target.value))}
                              className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block font-bold text-gray-700 mb-1">সর্বনিম্ন অর্ডারের পরিমাণ (৳)</label>
                          <input
                            type="number"
                            required
                            value={newCouponMinOrder}
                            onChange={(e) => setNewCouponMinOrder(Number(e.target.value))}
                            className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl"
                          />
                        </div>

                        <button
                          type="submit"
                          className="w-full py-2.5 bg-[#F25F5C] hover:bg-[#E04E4B] text-white font-bold rounded-xl shadow-md transition-colors"
                        >
                          কুপন সেভ করুন
                        </button>
                      </form>
                    </div>

                    {/* Coupons List */}
                    <div className="lg:col-span-7 bg-white p-5 rounded-3xl border border-gray-200 shadow-2xs space-y-3">
                      <h3 className="text-sm font-extrabold text-[#1E1E24]">
                        বর্তমান সক্রিয় কুপনসমূহ
                      </h3>
                      <div className="space-y-2">
                        {couponsList.map((cp) => (
                          <div
                            key={cp.id}
                            className="p-3 bg-gray-50 rounded-2xl border border-gray-200 flex items-center justify-between text-xs"
                          >
                            <div>
                              <div className="flex items-center gap-2">
                                <span className="font-mono font-black text-sm text-[#F25F5C] bg-white px-2 py-0.5 rounded border border-[#F25F5C]/30">
                                  {cp.code}
                                </span>
                                <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded-full">
                                  {cp.discountType === 'percentage' ? `${cp.discountValue}% ছাড়` : `৳${cp.discountValue} ছাড়`}
                                </span>
                              </div>
                              <span className="text-[10px] text-gray-500 mt-1 block">
                                সর্বনিম্ন অর্ডার ৳{cp.minOrderAmount} • মেয়াদ {cp.expiresAt}
                              </span>
                            </div>

                            <button
                              onClick={() => handleDeleteCoupon(cp.id)}
                              className="p-1.5 text-gray-400 hover:text-red-600 rounded-lg"
                              title="কুপন মুছুন"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* 5. SITE SETTINGS & CHARGES */}
                {activeTab === 'settings' && (
                  <div className="bg-white p-6 rounded-3xl border border-gray-200 shadow-2xs space-y-6 max-w-3xl">
                    <h3 className="text-base font-extrabold text-[#1E1E24]">
                      স্টোর কাস্টমাইজেশন ও সেটিংস
                    </h3>

                    <div className="space-y-4 text-xs">
                      <div>
                        <label className="block font-bold text-gray-700 mb-1">
                          অ্যানাউন্সমেন্ট বার মেসেজ (শীর্ষ নোটিস)
                        </label>
                        <input
                          type="text"
                          value={announcementEdit}
                          onChange={(e) => setAnnouncementEdit(e.target.value)}
                          className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#F25F5C]"
                        />
                      </div>

                      <div>
                        <label className="block font-bold text-gray-700 mb-1">
                          হিরো সেকশন হেডলাইন (Hero Headline)
                        </label>
                        <input
                          type="text"
                          value={heroTitleEdit}
                          onChange={(e) => setHeroTitleEdit(e.target.value)}
                          className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#F25F5C]"
                        />
                      </div>

                      <div>
                        <label className="block font-bold text-gray-700 mb-1">
                          হিরো সাবটাইটেল (Hero Subtitle)
                        </label>
                        <textarea
                          rows={2}
                          value={heroSubtitleEdit}
                          onChange={(e) => setHeroSubtitleEdit(e.target.value)}
                          className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#F25F5C]"
                        />
                      </div>

                      {/* Delivery Charges Configuration */}
                      <div className="pt-4 border-t border-gray-100">
                        <label className="block font-bold text-gray-900 text-sm mb-3">
                          ডেলিভারি চার্জ নির্ধারণ (৳ BDT)
                        </label>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                          {zonesEdit.map((z, idx) => (
                            <div key={z.id} className="p-3 bg-gray-50 rounded-2xl border border-gray-200">
                              <span className="font-bold text-gray-800 block">{z.nameBn}</span>
                              <div className="mt-2 flex items-center gap-1">
                                <span className="font-bold text-gray-500">৳</span>
                                <input
                                  type="number"
                                  value={z.charge}
                                  onChange={(e) => {
                                    const val = Number(e.target.value);
                                    setZonesEdit((prev) =>
                                      prev.map((item, i) => (i === idx ? { ...item, charge: val } : item))
                                    );
                                  }}
                                  className="w-full px-2 py-1 bg-white border border-gray-300 rounded-lg text-xs font-bold"
                                />
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={handleSaveSettings}
                        className="px-6 py-3 rounded-full bg-[#F25F5C] hover:bg-[#E04E4B] text-white font-bold text-xs shadow-md flex items-center gap-2"
                      >
                        <Save className="w-4 h-4" />
                        <span>সেটিংস আপডেট সংরক্ষণ করুন</span>
                      </button>
                    </div>
                  </div>
                )}

              </div>
            </div>
          )}

          {/* Product Add / Edit Modal Sub-dialog */}
          {isProductModalOpen && editingProduct && (
            <div className="fixed inset-0 z-60 bg-black/60 flex items-center justify-center p-3">
              <div className="bg-white rounded-3xl max-w-xl w-full p-6 space-y-4 max-h-[90vh] overflow-y-auto">
                <div className="flex items-center justify-between pb-2 border-b">
                  <h4 className="font-bold text-base text-gray-900">
                    {editingProduct.id ? 'পণ্য সম্পাদনা' : 'নতুন পণ্য যুক্ত করুন'}
                  </h4>
                  <button onClick={() => setIsProductModalOpen(false)}>
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <form onSubmit={handleSaveProduct} className="space-y-3 text-xs">
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block font-bold mb-1">বাংলা নাম *</label>
                      <input
                        type="text"
                        required
                        value={editingProduct.bengaliName || ''}
                        onChange={(e) => setEditingProduct({ ...editingProduct, bengaliName: e.target.value })}
                        className="w-full p-2 border rounded-xl"
                      />
                    </div>
                    <div>
                      <label className="block font-bold mb-1">ইংরেজি নাম *</label>
                      <input
                        type="text"
                        required
                        value={editingProduct.name || ''}
                        onChange={(e) => setEditingProduct({ ...editingProduct, name: e.target.value })}
                        className="w-full p-2 border rounded-xl"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block font-bold mb-1">ক্যাটাগরি</label>
                      <select
                        value={editingProduct.category || 'dresses'}
                        onChange={(e) =>
                          setEditingProduct({
                            ...editingProduct,
                            category: e.target.value as CategoryId,
                            categoryName: e.target.value === 'dresses' ? 'ড্রেস ও শাড়ি' : e.target.value,
                          })
                        }
                        className="w-full p-2 border rounded-xl"
                      >
                        <option value="dresses">ড্রেস ও শাড়ি (Dresses)</option>
                        <option value="tshirts">টি-শার্ট (T-Shirts)</option>
                        <option value="shirts">শার্ট ও পাঞ্জাবি (Shirts)</option>
                        <option value="denim">জিন্স (Denim)</option>
                        <option value="jackets">জ্যাকেট (Jackets)</option>
                        <option value="shoes">শু ও হিলস (Shoes)</option>
                        <option value="bags">ব্যাগ (Bags)</option>
                        <option value="accessories">জুয়েলারি ও অ্যাক্সেসরিজ (Accessories)</option>
                        <option value="ai">এআই ফ্যাশন (AI & Smart Fashion)</option>
                      </select>
                    </div>

                    <div>
                      <label className="block font-bold mb-1">কালেকশন</label>
                      <select
                        value={editingProduct.collection || 'women'}
                        onChange={(e) =>
                          setEditingProduct({
                            ...editingProduct,
                            collection: e.target.value as any,
                          })
                        }
                        className="w-full p-2 border rounded-xl"
                      >
                        <option value="women">উইমেন্স (Women)</option>
                        <option value="men">মেনস (Men)</option>
                        <option value="kids">কিডস (Kids)</option>
                        <option value="accessories">অ্যাক্সেসরিজ (Accessories)</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    <div>
                      <label className="block font-bold mb-1">বিক্রয় মূল্য (৳) *</label>
                      <input
                        type="number"
                        required
                        value={editingProduct.price || 0}
                        onChange={(e) => setEditingProduct({ ...editingProduct, price: Number(e.target.value) })}
                        className="w-full p-2 border rounded-xl font-bold"
                      />
                    </div>
                    <div>
                      <label className="block font-bold mb-1">আসল মূল্য (৳)</label>
                      <input
                        type="number"
                        value={editingProduct.originalPrice || 0}
                        onChange={(e) => setEditingProduct({ ...editingProduct, originalPrice: Number(e.target.value) })}
                        className="w-full p-2 border rounded-xl"
                      />
                    </div>
                    <div>
                      <label className="block font-bold mb-1">স্টক পরিমাণ</label>
                      <input
                        type="number"
                        value={editingProduct.stockCount || 10}
                        onChange={(e) => setEditingProduct({ ...editingProduct, stockCount: Number(e.target.value) })}
                        className="w-full p-2 border rounded-xl"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-bold mb-1">ছবির URL</label>
                    <input
                      type="text"
                      value={editingProduct.images?.[0] || ''}
                      onChange={(e) => setEditingProduct({ ...editingProduct, images: [e.target.value] })}
                      className="w-full p-2 border rounded-xl"
                    />
                  </div>

                  <div>
                    <label className="block font-bold mb-1">সংক্ষিপ্ত বিবরণ</label>
                    <textarea
                      rows={2}
                      value={editingProduct.shortDescription || ''}
                      onChange={(e) => setEditingProduct({ ...editingProduct, shortDescription: e.target.value })}
                      className="w-full p-2 border rounded-xl"
                    />
                  </div>

                  <div className="flex justify-end gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => setIsProductModalOpen(false)}
                      className="px-4 py-2 border rounded-xl font-bold"
                    >
                      বাতিল
                    </button>
                    <button
                      type="submit"
                      className="px-5 py-2 bg-[#F25F5C] text-white font-bold rounded-xl shadow"
                    >
                      সংরক্ষণ করুন
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  };
