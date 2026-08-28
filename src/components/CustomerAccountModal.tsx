import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { Order, OrderStatus } from '../types';
import {
  X,
  User,
  Package,
  Search,
  Clock,
  CheckCircle2,
  Truck,
  MapPin,
  Phone,
  AlertCircle,
  ShieldCheck,
  ChevronRight,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const STATUS_STEPS: Array<{ key: OrderStatus; label: string; desc: string }> = [
  { key: 'pending', label: 'পেন্ডিং', desc: 'অর্ডার যাচাই হচ্ছে' },
  { key: 'confirmed', label: 'কনফার্মড', desc: 'অর্ডার কনফার্ম হয়েছে' },
  { key: 'processing', label: 'প্রসেসিং', desc: 'প্যাকেজিং ও প্রস্তুতি' },
  { key: 'shipped', label: 'শিপড', desc: 'কুরিয়ারে হস্তান্তর' },
  { key: 'delivered', label: 'ডেলিভার্ড', desc: 'সফলভাবে ডেলিভারি সম্পন্ন' },
];

export const CustomerAccountModal: React.FC = () => {
  const { isAccountOpen, setIsAccountOpen, showToast, language, t, formatPrice, formatNumber } = useStore();

  const STATUS_STEPS: Array<{ key: OrderStatus; label: string; desc: string }> = [
    {
      key: 'pending',
      label: language === 'bn' ? 'পেন্ডিং' : 'Pending',
      desc: language === 'bn' ? 'অর্ডার যাচাই হচ্ছে' : 'Verifying order',
    },
    {
      key: 'confirmed',
      label: language === 'bn' ? 'কনফার্মড' : 'Confirmed',
      desc: language === 'bn' ? 'অর্ডার কনফার্ম হয়েছে' : 'Order confirmed',
    },
    {
      key: 'processing',
      label: language === 'bn' ? 'প্রসেসিং' : 'Processing',
      desc: language === 'bn' ? 'প্যাকেজিং ও প্রস্তুতি' : 'Packaging & preparing',
    },
    {
      key: 'shipped',
      label: language === 'bn' ? 'শিপড' : 'Shipped',
      desc: language === 'bn' ? 'কুরিয়ারে হস্তান্তর' : 'Handed to courier',
    },
    {
      key: 'delivered',
      label: language === 'bn' ? 'ডেলিভার্ড' : 'Delivered',
      desc: language === 'bn' ? 'সফলভাবে ডেলিভারি সম্পন্ন' : 'Delivered successfully',
    },
  ];

  const [searchPhoneOrOrder, setSearchPhoneOrOrder] = useState('');
  const [trackedOrders, setTrackedOrders] = useState<Order[]>([]);
  const [hasSearched, setHasSearched] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<'track' | 'saved' | 'support'>('track');

  if (!isAccountOpen) return null;

  const handleTrack = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchPhoneOrOrder.trim()) {
      showToast(language === 'bn' ? 'অর্ডার নম্বর অথবা মোবাইল নম্বর লিখুন।' : 'Please enter order number or phone number.', 'error');
      return;
    }

    setIsLoading(true);
    setHasSearched(true);

    try {
      const res = await fetch(`/api/orders/track?query=${encodeURIComponent(searchPhoneOrOrder.trim())}`);
      const data = await res.json();
      if (res.ok) {
        setTrackedOrders(data.orders || []);
      } else {
        setTrackedOrders([]);
      }
    } catch {
      showToast(language === 'bn' ? 'অর্ডার অনুসন্ধান করা যায়নি।' : 'Could not track order.', 'error');
      setTrackedOrders([]);
    } finally {
      setIsLoading(false);
    }
  };

  const getStepIndex = (status: OrderStatus) => {
    switch (status) {
      case 'pending':
        return 0;
      case 'confirmed':
        return 1;
      case 'processing':
        return 2;
      case 'shipped':
        return 3;
      case 'delivered':
        return 4;
      case 'cancelled':
        return -1;
      default:
        return 0;
    }
  };

  return (
    <AnimatePresence>
      <div
        id="customer-account-modal-overlay"
        className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
        onClick={() => setIsAccountOpen(false)}
      >
        <motion.div
          id="customer-account-modal-content"
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-2xl bg-white/85 backdrop-blur-2xl border border-white/80 rounded-[28px] sm:rounded-[36px] shadow-[0_25px_60px_-15px_rgba(0,0,0,0.3)] overflow-hidden my-auto max-h-[90vh] flex flex-col"
        >
          {/* Top Bar */}
          <div className="p-4 sm:p-6 border-b border-white/60 flex items-center justify-between bg-white/60 backdrop-blur-md">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#F25F5C] to-[#FF8583] text-white flex items-center justify-center shadow-md shadow-[#F25F5C]/25">
                <User className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-base sm:text-lg font-black text-[#1E1E24]">
                  {language === 'bn' ? 'কাস্টমার পোর্টাল ও অর্ডার ট্র্যাকিং' : 'Customer Portal & Order Tracking'}
                </h2>
                <span className="text-[11px] text-gray-500 font-medium">
                  {language === 'bn' ? 'রূপসাজ প্রিমিয়াম শপিং সার্ভিস' : 'Rupshaj Premium Shopping Service'}
                </span>
              </div>
            </div>

            <button
              onClick={() => setIsAccountOpen(false)}
              className="p-2 rounded-full text-gray-500 hover:bg-white/80 transition-colors"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Navigation Tabs */}
          <div className="flex border-b border-white/60 px-6 bg-white/40 backdrop-blur-sm text-xs font-bold">
            <button
              onClick={() => setActiveTab('track')}
              className={`py-3 px-3 border-b-2 transition-colors ${
                activeTab === 'track'
                  ? 'border-[#F25F5C] text-[#F25F5C]'
                  : 'border-transparent text-gray-500 hover:text-gray-900'
              }`}
            >
              {t('trackOrder')}
            </button>
            <button
              onClick={() => setActiveTab('support')}
              className={`py-3 px-3 border-b-2 transition-colors ${
                activeTab === 'support'
                  ? 'border-[#F25F5C] text-[#F25F5C]'
                  : 'border-transparent text-gray-500 hover:text-gray-900'
              }`}
            >
              {t('customerCare')}
            </button>
          </div>

          {/* Modal Body */}
          <div className="overflow-y-auto p-4 sm:p-6 space-y-6 flex-1">
            {activeTab === 'track' && (
              <div className="space-y-6">
                {/* Search Box */}
                <form onSubmit={handleTrack} className="flex gap-2">
                  <div className="relative flex-1">
                    <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      placeholder={language === 'bn' ? 'অর্ডার নং (উদা: RS-84920) অথবা মোবাইল নম্বর দিন...' : 'Enter Order No (e.g. RS-84920) or Phone...'}
                      value={searchPhoneOrOrder}
                      onChange={(e) => setSearchPhoneOrOrder(e.target.value)}
                      className="w-full pl-10 pr-3 py-3 bg-white/70 backdrop-blur-md border border-white/80 rounded-2xl text-xs font-medium focus:ring-2 focus:ring-[#F25F5C] focus:bg-white focus:outline-none shadow-2xs"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="px-6 py-3 bg-[#F25F5C] hover:bg-[#E04E4B] text-white font-bold text-xs rounded-2xl transition-colors shadow-md shadow-[#F25F5C]/30 disabled:opacity-50 flex items-center gap-1.5"
                  >
                    {isLoading ? (language === 'bn' ? 'খোঁজা হচ্ছে...' : 'Tracking...') : (language === 'bn' ? 'ট্র্যাক করুন' : 'Track')}
                  </button>
                </form>

                {/* Orders Search Results */}
                {hasSearched && (
                  <div className="space-y-4">
                    {trackedOrders.length === 0 ? (
                      <div className="text-center py-10 bg-white/60 backdrop-blur-md rounded-2xl border border-white/80 shadow-2xs">
                        <AlertCircle className="w-10 h-10 text-gray-400 mx-auto mb-2" />
                        <h4 className="text-sm font-bold text-gray-800">
                          {language === 'bn' ? 'কোনো অর্ডার পাওয়া যায়নি' : 'No Orders Found'}
                        </h4>
                        <p className="text-xs text-gray-500 mt-1 max-w-sm mx-auto">
                          {language === 'bn'
                            ? 'দয়া করে অর্ডার নম্বর অথবা চেকআউটে ব্যবহৃত সঠিক মোবাইল নম্বর দিয়ে আবার চেষ্টা করুন।'
                            : 'Please try again with your valid Order ID or the phone number used at checkout.'}
                        </p>
                      </div>
                    ) : (
                      trackedOrders.map((order) => {
                        const stepIndex = getStepIndex(order.orderStatus);

                        return (
                          <div
                            key={order.id}
                            className="p-5 bg-white/75 backdrop-blur-md rounded-3xl border border-white/80 shadow-sm space-y-4"
                          >
                            {/* Order Header */}
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-white/60">
                              <div>
                                <span className="text-[10px] uppercase font-bold text-gray-400">
                                  {language === 'bn' ? 'অর্ডার নম্বর' : 'Order ID'}
                                </span>
                                <h3 className="text-base font-black text-[#1E1E24]">
                                  {order.orderNumber}
                                </h3>
                              </div>

                              <div className="text-right">
                                <span className="text-[10px] uppercase font-bold text-gray-400 block">
                                  {t('total')}
                                </span>
                                <span className="text-sm font-black text-[#F25F5C]">
                                  {formatPrice(order.total)}
                                </span>
                              </div>
                            </div>

                            {/* Order Status Visual Progress Steps */}
                            <div className="py-2">
                              <div className="text-xs font-bold text-gray-700 mb-3 flex items-center justify-between">
                                <span>{language === 'bn' ? 'অর্ডার স্ট্যাটাস:' : 'Order Status:'}</span>
                                <span className="text-xs font-extrabold uppercase px-2.5 py-0.5 rounded-full bg-[#F25F5C]/10 text-[#F25F5C] border border-[#F25F5C]/20">
                                  {order.orderStatus}
                                </span>
                              </div>

                              {order.orderStatus === 'cancelled' ? (
                                <div className="p-3 bg-red-50/90 text-red-600 rounded-xl text-xs font-bold border border-red-200">
                                  {language === 'bn' ? 'অর্ডারটি বাতিল করা হয়েছে।' : 'The order has been cancelled.'}
                                </div>
                              ) : (
                                <div className="grid grid-cols-5 gap-1 text-center">
                                  {STATUS_STEPS.map((s, idx) => {
                                    const isCompleted = idx <= stepIndex;
                                    const isCurrent = idx === stepIndex;

                                    return (
                                      <div key={s.key} className="flex flex-col items-center">
                                        <div
                                          className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold mb-1 transition-all ${
                                            isCompleted
                                              ? 'bg-[#F25F5C] text-white shadow-xs'
                                              : 'bg-white/80 border border-white/80 text-gray-400'
                                          } ${isCurrent ? 'ring-4 ring-[#F25F5C]/20 scale-110' : ''}`}
                                        >
                                          {isCompleted ? <CheckCircle2 className="w-4 h-4" /> : formatNumber(idx + 1)}
                                        </div>
                                        <span
                                          className={`text-[10px] font-bold ${
                                            isCompleted ? 'text-gray-900' : 'text-gray-400'
                                          }`}
                                        >
                                          {s.label}
                                        </span>
                                      </div>
                                    );
                                  })}
                                </div>
                              )}
                            </div>

                            {/* Items in order */}
                            <div className="space-y-2 pt-2 border-t border-white/60">
                              <span className="text-[11px] font-bold text-gray-500 block">
                                {language === 'bn' ? 'অর্ডারকৃত পণ্যসমূহ:' : 'Ordered Items:'}
                              </span>
                              <div className="space-y-1.5">
                                {order.items.map((it, idx) => (
                                  <div
                                    key={idx}
                                    className="flex items-center justify-between text-xs bg-white/60 backdrop-blur-sm border border-white/80 p-2 rounded-xl"
                                  >
                                    <div className="flex items-center gap-2">
                                      <img
                                        src={it.image}
                                        alt={language === 'bn' ? it.bengaliName : it.name}
                                        className="w-8 h-10 object-cover rounded-md"
                                      />
                                      <div>
                                        <span className="font-bold text-gray-800 block">
                                          {language === 'bn' ? it.bengaliName : it.name}
                                        </span>
                                        <span className="text-[10px] text-gray-400">
                                          {t('size')}: {it.size} • {formatNumber(it.quantity)}x
                                        </span>
                                      </div>
                                    </div>
                                    <span className="font-bold text-gray-900">
                                      {formatPrice(it.price * it.quantity)}
                                    </span>
                                  </div>
                                ))}
                              </div>
                            </div>

                            {/* Delivery details */}
                            <div className="pt-2 border-t border-white/60 text-[11px] text-gray-500 space-y-1">
                              <p>
                                <strong>{t('deliveryAddress')}:</strong> {order.address}, {order.district}, {order.division}
                              </p>
                              <p>
                                <strong>{t('paymentMethod')}:</strong>{' '}
                                {order.paymentMethod === 'cod' ? t('cashOnDelivery') : order.paymentMethod.toUpperCase()}{' '}
                                ({order.paymentStatus})
                              </p>
                            </div>
                          </div>
                        );
                      })
                    )}
                  </div>
                )}
              </div>
            )}

            {activeTab === 'support' && (
              <div className="space-y-4 text-xs text-gray-700">
                <div className="p-4 bg-[#FFF5F4]/80 backdrop-blur-md rounded-2xl border border-[#F25F5C]/20 space-y-2 shadow-2xs">
                  <h4 className="text-sm font-bold text-[#F25F5C]">
                    {language === 'bn' ? '২৪/৭ কাস্টমার সাপোর্ট' : '24/7 Customer Support'}
                  </h4>
                  <p className="text-gray-600">
                    {language === 'bn'
                      ? 'আপনার যেকোনো প্রশ্ন, এক্সচেঞ্জ কিংবা ডেলিভারি আপডেটের জন্য আমাদের কল সেন্টার বা হোয়াটসঅ্যাপে মেসেজ দিন।'
                      : 'For any queries, exchange requests, or delivery updates, feel free to call our hotline or message us on WhatsApp.'}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="p-4 bg-white/70 backdrop-blur-md rounded-2xl border border-white/80 flex items-center gap-3 shadow-2xs">
                    <Phone className="w-5 h-5 text-[#F25F5C]" />
                    <div>
                      <span className="text-[10px] text-gray-400 font-bold block">
                        {language === 'bn' ? 'ফোন হেল্পলাইন' : 'Phone Helpline'}
                      </span>
                      <span className="text-xs font-bold text-gray-900">+880 1711 000000</span>
                    </div>
                  </div>

                  <div className="p-4 bg-white/70 backdrop-blur-md rounded-2xl border border-white/80 flex items-center gap-3 shadow-2xs">
                    <Truck className="w-5 h-5 text-[#F25F5C]" />
                    <div>
                      <span className="text-[10px] text-gray-400 font-bold block">
                        {language === 'bn' ? 'কুরিয়ার পার্টনার' : 'Courier Partners'}
                      </span>
                      <span className="text-xs font-bold text-gray-900">Steadfast / RedX</span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
