import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { PaymentMethod, Order } from '../types';
import {
  X,
  ShieldCheck,
  Truck,
  CheckCircle2,
  Tag,
  ArrowRight,
  CreditCard,
  Building2,
  MapPin,
  Phone,
  User,
  AlertCircle,
  Clock,
  Sparkles,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';

const BANGLADESH_DIVISIONS = [
  'Dhaka (ঢাকা)',
  'Chattogram (চট্টগ্রাম)',
  'Rajshahi (রাজশাহী)',
  'Khulna (খুলনা)',
  'Barishal (বরিশাল)',
  'Sylhet (সিলেট)',
  'Rangpur (রংপুর)',
  'Mymensingh (ময়মনসিংহ)',
];

export const CheckoutModal: React.FC = () => {
  const {
    isCheckoutOpen,
    setIsCheckoutOpen,
    cart,
    cartSubtotal,
    deliveryZones,
    clearCart,
    showToast,
    setIsAccountOpen,
    language,
    t,
    formatPrice,
    formatNumber,
  } = useStore();

  // Form State
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [division, setDivision] = useState(BANGLADESH_DIVISIONS[0]);
  const [district, setDistrict] = useState(language === 'bn' ? 'ঢাকা' : 'Dhaka');
  const [area, setArea] = useState('');
  const [notes, setNotes] = useState('');
  const [selectedZoneId, setSelectedZoneId] = useState(
    deliveryZones[0]?.id || 'dhaka_inside'
  );
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('cod');
  const [transactionId, setTransactionId] = useState('');

  // Coupon State
  const [couponCodeInput, setCouponCodeInput] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<{
    code: string;
    discountAmount: number;
  } | null>(null);
  const [couponLoading, setCouponLoading] = useState(false);
  const [couponError, setCouponError] = useState('');

  // Submission State
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [completedOrder, setCompletedOrder] = useState<Order | null>(null);

  if (!isCheckoutOpen) return null;

  const currentZone =
    deliveryZones.find((z) => z.id === selectedZoneId) ||
    deliveryZones[0] || {
      id: 'dhaka_inside',
      name: 'Inside Dhaka',
      nameBn: 'ঢাকা সদর (ভিতরে)',
      charge: 60,
      estimatedDays: '1-2 Days',
    };

  const deliveryCharge = currentZone.charge;
  const discountAmount = appliedCoupon ? appliedCoupon.discountAmount : 0;
  const calculatedTotal = Math.max(0, cartSubtotal + deliveryCharge - discountAmount);

  // Apply Coupon
  const handleApplyCoupon = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponCodeInput.trim()) return;

    setCouponLoading(true);
    setCouponError('');

    try {
      const res = await fetch('/api/coupons/validate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          code: couponCodeInput.trim(),
          subtotal: cartSubtotal,
        }),
      });

      const data = await res.json();
      if (res.ok && data.valid) {
        setAppliedCoupon({
          code: data.code,
          discountAmount: data.discountAmount,
        });
        showToast(data.message, 'success');
        setCouponError('');
      } else {
        setCouponError(data.error || (language === 'bn' ? 'ভুল বা মেয়াদোত্তীর্ণ কুপন কোড' : 'Invalid or expired coupon code'));
        setAppliedCoupon(null);
      }
    } catch {
      setCouponError(language === 'bn' ? 'কুপন যাচাই করা সম্ভব হয়নি।' : 'Could not validate coupon.');
    } finally {
      setCouponLoading(false);
    }
  };

  // Submit Order
  const handleConfirmOrder = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!customerName.trim() || !phone.trim() || !address.trim()) {
      showToast(language === 'bn' ? 'দয়া করে নাম, ফোন নম্বর এবং সম্পূর্ণ ঠিকানা পূরণ করুন।' : 'Please enter your name, phone number, and full address.', 'error');
      return;
    }

    if (paymentMethod !== 'cod' && !transactionId.trim()) {
      showToast(language === 'bn' ? 'দয়া করে মোবাইল ব্যাংকিং ট্রানজেকশন আইডি (TrxID) প্রদান করুন।' : 'Please provide the transaction ID (TrxID).', 'error');
      return;
    }

    setIsSubmitting(true);

    try {
      const payload = {
        customerName: customerName.trim(),
        phone: phone.trim(),
        email: email.trim(),
        address: address.trim(),
        division,
        district,
        area: area.trim(),
        notes: notes.trim(),
        items: cart.map((item) => ({
          productId: item.product.id,
          quantity: item.quantity,
          size: item.selectedSize,
          colorName: item.selectedColor.name,
        })),
        deliveryZoneId: selectedZoneId,
        couponCode: appliedCoupon?.code,
        paymentMethod,
        transactionId: transactionId.trim() || undefined,
      };

      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setCompletedOrder(data.order);
        clearCart();

        // Trigger celebratory confetti
        confetti({
          particleCount: 120,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#F25F5C', '#FFE066', '#2EC4B6', '#E71D36'],
        });

        showToast(data.message, 'success');
      } else {
        showToast(data.error || (language === 'bn' ? 'অর্ডার সম্পন্ন হতে সমস্যা হয়েছে।' : 'Failed to place order.'), 'error');
      }
    } catch {
      showToast(language === 'bn' ? 'সার্ভারের সাথে সংযোগ বিচ্ছিন্ন হয়েছে। পুনরায় চেষ্টা করুন।' : 'Server connection lost. Please try again.', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    setCompletedOrder(null);
    setIsCheckoutOpen(false);
  };

  return (
    <AnimatePresence>
      <div
        id="checkout-modal-overlay"
        className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
        onClick={handleClose}
      >
        <motion.div
          id="checkout-modal-content"
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 20 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-4xl bg-white/85 backdrop-blur-2xl border border-white/80 rounded-[28px] sm:rounded-[36px] shadow-[0_25px_60px_-15px_rgba(0,0,0,0.3)] overflow-hidden my-auto max-h-[95vh] flex flex-col"
        >
          {/* Top Header */}
          <div className="p-4 sm:p-6 border-b border-white/60 flex items-center justify-between bg-white/60 backdrop-blur-md">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-2xl bg-[#F25F5C]/15 flex items-center justify-center text-[#F25F5C]">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-base sm:text-lg font-extrabold text-[#1E1E24]">
                  {completedOrder
                    ? (language === 'bn' ? 'অর্ডার কনফার্মেশন' : 'Order Confirmation')
                    : t('checkoutHeader')}
                </h2>
                <span className="text-[11px] text-gray-500 font-medium">
                  {completedOrder
                    ? (language === 'bn' ? 'ধন্যবাদ আপনার আস্থার জন্য' : 'Thank you for shopping with Rupshaj')
                    : (language === 'bn' ? 'ক্যাশ অন ডেলিভারি ও মোবাইল ব্যাংকিং' : 'Cash on Delivery & Mobile Banking')}
                </span>
              </div>
            </div>

            <button
              onClick={handleClose}
              className="p-2 rounded-full text-gray-500 hover:bg-white/80 transition-colors"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Modal Body */}
          <div className="overflow-y-auto p-4 sm:p-8 flex-1">
            {completedOrder ? (
              /* ORDER SUCCESS SCREEN */
              <div className="text-center py-6 sm:py-8 space-y-6 max-w-xl mx-auto">
                <div className="w-20 h-20 rounded-full bg-emerald-100/90 text-emerald-600 flex items-center justify-center mx-auto shadow-md border border-emerald-200 animate-in zoom-in-50">
                  <CheckCircle2 className="w-10 h-10" />
                </div>

                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-emerald-600 bg-emerald-50/80 border border-emerald-200/60 px-3 py-1 rounded-full">
                    {t('orderSuccess')}
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-black text-[#1E1E24] mt-2">
                    {language === 'bn' ? `ধন্যবাদ, ${completedOrder.customerName}!` : `Thank you, ${completedOrder.customerName}!`}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-600 mt-1">
                    {language === 'bn'
                      ? 'আপনার অর্ডারটি সফলভাবে গ্রহণ করা হয়েছে। শীঘ্রই আমাদের কাস্টমার কেয়ার টিম আপনার সাথে যোগাযোগ করবে।'
                      : 'Your order has been placed successfully. Our customer care team will reach out to you soon.'}
                  </p>
                </div>

                {/* Order Summary Card */}
                <div className="p-5 sm:p-6 bg-white/70 backdrop-blur-md rounded-[24px] border border-white/80 text-left space-y-3.5 shadow-sm">
                  <div className="flex items-center justify-between pb-3 border-b border-white/60">
                    <span className="text-xs font-bold text-gray-500">
                      {language === 'bn' ? 'অর্ডার ট্র্যাকিং নম্বর:' : 'Tracking Number:'}
                    </span>
                    <span className="text-sm font-black text-[#F25F5C] bg-[#F25F5C]/10 border border-[#F25F5C]/20 px-3 py-1 rounded-lg">
                      {completedOrder.orderNumber}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-3 text-xs">
                    <div>
                      <span className="text-gray-400 font-medium block">{t('paymentMethod')}:</span>
                      <span className="font-bold text-gray-800 uppercase">
                        {completedOrder.paymentMethod === 'cod'
                          ? t('cashOnDelivery')
                          : completedOrder.paymentMethod}
                      </span>
                    </div>

                    <div>
                      <span className="text-gray-400 font-medium block">
                        {language === 'bn' ? 'আনুমানিক ডেলিভারি:' : 'Estimated Delivery:'}
                      </span>
                      <span className="font-bold text-gray-800">
                        {completedOrder.estimatedDelivery}
                      </span>
                    </div>

                    <div className="col-span-2">
                      <span className="text-gray-400 font-medium block">{t('deliveryAddress')}:</span>
                      <span className="font-semibold text-gray-800">
                        {completedOrder.address}, {completedOrder.district}, {completedOrder.division}
                      </span>
                    </div>

                    <div className="col-span-2 pt-2 border-t border-white/60 flex justify-between items-center text-sm font-black text-[#1E1E24]">
                      <span>{t('total')}:</span>
                      <span className="text-base text-[#F25F5C]">
                        {formatPrice(completedOrder.total)}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <button
                    onClick={() => {
                      handleClose();
                      setIsAccountOpen(true);
                    }}
                    className="flex-1 py-3.5 rounded-full bg-[#1E1E24] text-white font-bold text-xs shadow-md hover:bg-gray-800 transition-all flex items-center justify-center gap-2"
                  >
                    <Clock className="w-4 h-4 text-[#F25F5C]" />
                    <span>{t('trackOrder')}</span>
                  </button>

                  <button
                    onClick={handleClose}
                    className="flex-1 py-3.5 rounded-full bg-[#F25F5C] text-white font-bold text-xs shadow-md hover:bg-[#E04E4B] transition-all"
                  >
                    {t('startShopping')}
                  </button>
                </div>
              </div>
            ) : (
              /* CHECKOUT FORM */
              <form onSubmit={handleConfirmOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                
                {/* Left Form: Customer Details & Address */}
                <div className="lg:col-span-7 space-y-6">
                  
                  {/* Step 1: Customer Info */}
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 pb-2 border-b border-white/60">
                      <div className="w-6 h-6 rounded-full bg-[#F25F5C] text-white text-xs font-bold flex items-center justify-center shadow-xs">
                        1
                      </div>
                      <h3 className="text-sm font-bold text-[#1E1E24]">
                        {language === 'bn' ? 'গ্রাহকের তথ্য ও ডেলিভারি ঠিকানা' : 'Customer Info & Delivery Address'}
                      </h3>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-bold text-gray-700 mb-1">
                          {t('fullName')} *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder={language === 'bn' ? 'উদা: তাসনিম জাহান' : 'e.g. Tasnim Jahan'}
                          value={customerName}
                          onChange={(e) => setCustomerName(e.target.value)}
                          className="w-full px-3.5 py-2.5 bg-white/70 backdrop-blur-md border border-white/80 rounded-xl text-xs focus:ring-2 focus:ring-[#F25F5C] focus:bg-white focus:outline-none transition-all shadow-2xs"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-gray-700 mb-1">
                          {t('phoneNumber')} *
                        </label>
                        <input
                          type="tel"
                          required
                          placeholder="017XXXXXXXX"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          className="w-full px-3.5 py-2.5 bg-white/70 backdrop-blur-md border border-white/80 rounded-xl text-xs focus:ring-2 focus:ring-[#F25F5C] focus:bg-white focus:outline-none transition-all font-mono shadow-2xs"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1">
                        {language === 'bn' ? 'ইমেইল এড্রেস (অপশনাল)' : 'Email Address (Optional)'}
                      </label>
                      <input
                        type="email"
                        placeholder="example@mail.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full px-3.5 py-2.5 bg-white/70 backdrop-blur-md border border-white/80 rounded-xl text-xs focus:ring-2 focus:ring-[#F25F5C] focus:bg-white focus:outline-none transition-all shadow-2xs"
                      />
                    </div>

                    {/* Division & District */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-bold text-gray-700 mb-1">
                          {language === 'bn' ? 'বিভাগ (Division) *' : 'Division *'}
                        </label>
                        <select
                          value={division}
                          onChange={(e) => setDivision(e.target.value)}
                          className="w-full px-3.5 py-2.5 bg-white/70 backdrop-blur-md border border-white/80 rounded-xl text-xs focus:ring-2 focus:ring-[#F25F5C] focus:bg-white focus:outline-none transition-all shadow-2xs"
                        >
                          {BANGLADESH_DIVISIONS.map((div) => (
                            <option key={div} value={div}>
                              {div}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-gray-700 mb-1">
                          {language === 'bn' ? 'জেলা (District) *' : 'District *'}
                        </label>
                        <input
                          type="text"
                          required
                          placeholder={language === 'bn' ? 'উদা: ঢাকা / চট্টগ্রাম / সিলেট' : 'e.g. Dhaka, Chattogram'}
                          value={district}
                          onChange={(e) => setDistrict(e.target.value)}
                          className="w-full px-3.5 py-2.5 bg-white/70 backdrop-blur-md border border-white/80 rounded-xl text-xs focus:ring-2 focus:ring-[#F25F5C] focus:bg-white focus:outline-none transition-all shadow-2xs"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1">
                        {language === 'bn' ? 'এরিয়া / থানা / পোস্টকোড' : 'Area / Thana / Postcode'}
                      </label>
                      <input
                        type="text"
                        placeholder={language === 'bn' ? 'উদা: ধানমন্ডি, মিরপুর, গুলশান' : 'e.g. Dhanmondi, Gulshan'}
                        value={area}
                        onChange={(e) => setArea(e.target.value)}
                        className="w-full px-3.5 py-2.5 bg-white/70 backdrop-blur-md border border-white/80 rounded-xl text-xs focus:ring-2 focus:ring-[#F25F5C] focus:bg-white focus:outline-none transition-all shadow-2xs"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1">
                        {t('deliveryAddress')} *
                      </label>
                      <textarea
                        required
                        rows={2}
                        placeholder={language === 'bn' ? 'বাড়ি নং, রোড নং, ফ্ল্যাট বা পরিচিত ল্যান্ডমার্ক...' : 'House no, Road no, Flat or landmark...'}
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        className="w-full px-3.5 py-2.5 bg-white/70 backdrop-blur-md border border-white/80 rounded-xl text-xs focus:ring-2 focus:ring-[#F25F5C] focus:bg-white focus:outline-none transition-all shadow-2xs"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1">
                        {language === 'bn' ? 'স্পেশাল ডেলিভারি নোট (অপশনাল)' : 'Special Delivery Note (Optional)'}
                      </label>
                      <input
                        type="text"
                        placeholder={language === 'bn' ? 'উদা: বিকালে ডেলিভারি দিলে ভালো হয়' : 'e.g. Deliver in the afternoon'}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        className="w-full px-3.5 py-2.5 bg-white/70 backdrop-blur-md border border-white/80 rounded-xl text-xs focus:ring-2 focus:ring-[#F25F5C] focus:bg-white focus:outline-none transition-all shadow-2xs"
                      />
                    </div>
                  </div>

                  {/* Step 2: Delivery Zone selection */}
                  <div className="space-y-3 pt-4 border-t border-white/60">
                    <div className="flex items-center gap-2 pb-1">
                      <div className="w-6 h-6 rounded-full bg-[#F25F5C] text-white text-xs font-bold flex items-center justify-center shadow-xs">
                        2
                      </div>
                      <h3 className="text-sm font-bold text-[#1E1E24]">
                        {t('deliveryArea')} & {language === 'bn' ? 'সময়' : 'Timing'}
                      </h3>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                      {deliveryZones.map((zone) => (
                        <div
                          key={zone.id}
                          onClick={() => setSelectedZoneId(zone.id)}
                          className={`p-3 rounded-2xl border cursor-pointer transition-all ${
                            selectedZoneId === zone.id
                              ? 'border-[#F25F5C] bg-[#FFF6F5]/80 ring-2 ring-[#F25F5C]/20 shadow-xs'
                              : 'border-white/80 bg-white/60 backdrop-blur-md hover:bg-white'
                          }`}
                        >
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-xs font-bold text-gray-900">
                              {language === 'bn' ? zone.nameBn : zone.name}
                            </span>
                            <span className="text-xs font-black text-[#F25F5C]">
                              {formatPrice(zone.charge)}
                            </span>
                          </div>
                          <span className="text-[10px] text-gray-500 font-medium block">
                            {zone.estimatedDays}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Step 3: Payment Method */}
                  <div className="space-y-3 pt-4 border-t border-white/60">
                    <div className="flex items-center gap-2 pb-1">
                      <div className="w-6 h-6 rounded-full bg-[#F25F5C] text-white text-xs font-bold flex items-center justify-center shadow-xs">
                        3
                      </div>
                      <h3 className="text-sm font-bold text-[#1E1E24]">
                        {t('paymentMethod')}
                      </h3>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                      {/* COD */}
                      <button
                        type="button"
                        onClick={() => setPaymentMethod('cod')}
                        className={`p-3 rounded-2xl border text-center transition-all flex flex-col items-center justify-center gap-1.5 ${
                          paymentMethod === 'cod'
                            ? 'border-[#F25F5C] bg-[#FFF6F5]/90 ring-2 ring-[#F25F5C]/20 font-bold text-[#F25F5C] shadow-xs'
                            : 'border-white/80 bg-white/60 backdrop-blur-md text-gray-700 hover:bg-white'
                        }`}
                      >
                        <Truck className="w-5 h-5 text-[#F25F5C]" />
                        <span className="text-xs">{t('cashOnDelivery')}</span>
                      </button>

                      {/* bKash */}
                      <button
                        type="button"
                        onClick={() => setPaymentMethod('bkash')}
                        className={`p-3 rounded-2xl border text-center transition-all flex flex-col items-center justify-center gap-1.5 ${
                          paymentMethod === 'bkash'
                            ? 'border-[#E2136E] bg-[#FFF0F6]/90 ring-2 ring-[#E2136E]/20 font-bold text-[#E2136E] shadow-xs'
                            : 'border-white/80 bg-white/60 backdrop-blur-md text-gray-700 hover:bg-white'
                        }`}
                      >
                        <span className="text-xs font-black text-[#E2136E]">bKash</span>
                        <span className="text-[11px]">{language === 'bn' ? 'বিকাশ' : 'Mobile Pay'}</span>
                      </button>

                      {/* Nagad */}
                      <button
                        type="button"
                        onClick={() => setPaymentMethod('nagad')}
                        className={`p-3 rounded-2xl border text-center transition-all flex flex-col items-center justify-center gap-1.5 ${
                          paymentMethod === 'nagad'
                            ? 'border-[#F7921E] bg-[#FFF8F0]/90 ring-2 ring-[#F7921E]/20 font-bold text-[#F7921E] shadow-xs'
                            : 'border-white/80 bg-white/60 backdrop-blur-md text-gray-700 hover:bg-white'
                        }`}
                      >
                        <span className="text-xs font-black text-[#F7921E]">Nagad</span>
                        <span className="text-[11px]">{language === 'bn' ? 'নগদ' : 'Mobile Pay'}</span>
                      </button>

                      {/* Rocket / Card */}
                      <button
                        type="button"
                        onClick={() => setPaymentMethod('rocket')}
                        className={`p-3 rounded-2xl border text-center transition-all flex flex-col items-center justify-center gap-1.5 ${
                          paymentMethod === 'rocket'
                            ? 'border-[#8C3494] bg-[#FAF0FC]/90 ring-2 ring-[#8C3494]/20 font-bold text-[#8C3494] shadow-xs'
                            : 'border-white/80 bg-white/60 backdrop-blur-md text-gray-700 hover:bg-white'
                        }`}
                      >
                        <span className="text-xs font-black text-[#8C3494]">Rocket</span>
                        <span className="text-[11px]">{language === 'bn' ? 'রকেট' : 'Mobile Pay'}</span>
                      </button>
                    </div>

                    {/* Mobile Banking Instructions when bKash / Nagad / Rocket selected */}
                    {paymentMethod !== 'cod' && (
                      <motion.div
                        initial={{ opacity: 0, y: -8 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="p-4 bg-white/70 backdrop-blur-md rounded-2xl border border-white/80 text-xs space-y-2 shadow-2xs"
                      >
                        <div className="font-bold text-gray-800">
                          {paymentMethod === 'bkash' && (language === 'bn' ? 'বিকাশ মার্চেন্ট পেমেন্ট নির্দেশিকা:' : 'bKash Payment Guide:')}
                          {paymentMethod === 'nagad' && (language === 'bn' ? 'নগদ মার্চেন্ট পেমেন্ট নির্দেশিকা:' : 'Nagad Payment Guide:')}
                          {paymentMethod === 'rocket' && (language === 'bn' ? 'রকেট পেমেন্ট নির্দেশিকা:' : 'Rocket Payment Guide:')}
                        </div>
                        <p className="text-gray-600">
                          {language === 'bn'
                            ? 'অনুগ্রহ করে আমাদের মার্চেন্ট নম্বর ০১৭১১-০০০০০০ তে Send Money অথবা Payment করুন এবং নিচে প্রাপ্ত TrxID লিখুন।'
                            : 'Please send payment to merchant number 01711-000000 and enter the TrxID below.'}
                        </p>
                        <div>
                          <label className="block text-[11px] font-bold text-gray-700 mb-1">
                            Transaction ID (TrxID) *
                          </label>
                          <input
                            type="text"
                            required
                            placeholder="e.g. BK92837410"
                            value={transactionId}
                            onChange={(e) => setTransactionId(e.target.value)}
                            className="w-full px-3.5 py-2 bg-white/90 border border-white/80 rounded-xl text-xs font-mono uppercase focus:ring-2 focus:ring-[#F25F5C] focus:outline-none shadow-2xs"
                          />
                        </div>
                      </motion.div>
                    )}
                  </div>

                </div>

                {/* Right Form: Order Items & Summary */}
                <div className="lg:col-span-5 bg-white/60 backdrop-blur-md p-5 sm:p-6 rounded-[28px] border border-white/80 space-y-5 shadow-sm">
                  <h3 className="text-sm font-extrabold text-[#1E1E24] pb-2 border-b border-white/60">
                    {t('orderSummary')} ({formatNumber(cart.length)} {language === 'bn' ? 'টি আইটেম' : 'items'})
                  </h3>

                  {/* Items List */}
                  <div className="max-h-48 overflow-y-auto space-y-2.5 pr-1">
                    {cart.map((item) => (
                      <div key={item.id} className="flex items-center gap-3 bg-white/80 backdrop-blur-sm p-2.5 rounded-xl border border-white/80 shadow-2xs">
                        <img
                          src={item.product.images[0]}
                          alt={language === 'bn' ? item.product.bengaliName : item.product.name}
                          className="w-12 h-14 object-cover rounded-lg"
                        />
                        <div className="flex-1 min-w-0 text-xs">
                          <h4 className="font-bold text-gray-800 truncate">
                            {language === 'bn' ? item.product.bengaliName : item.product.name}
                          </h4>
                          <span className="text-[10px] text-gray-500 font-medium">
                            {item.selectedSize} • {item.selectedColor.name.split(' ')[0]} • {formatNumber(item.quantity)}x
                          </span>
                        </div>
                        <span className="text-xs font-black text-gray-900">
                          {formatPrice(item.product.price * item.quantity)}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Coupon Code Form */}
                  <div className="pt-2 border-t border-white/60">
                    <div className="flex gap-2">
                      <div className="relative flex-1">
                        <Tag className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          placeholder={t('couponCode') + " (WELCOME10)"}
                          value={couponCodeInput}
                          onChange={(e) => setCouponCodeInput(e.target.value)}
                          className="w-full pl-8 pr-3 py-2 bg-white/80 backdrop-blur-md border border-white/80 rounded-xl text-xs uppercase font-mono focus:ring-2 focus:ring-[#F25F5C] focus:outline-none shadow-2xs"
                        />
                      </div>
                      <button
                        type="button"
                        onClick={handleApplyCoupon}
                        disabled={couponLoading || !couponCodeInput}
                        className="px-4 py-2 bg-[#1E1E24] hover:bg-[#F25F5C] text-white text-xs font-bold rounded-xl transition-colors disabled:opacity-50"
                      >
                        {couponLoading ? '...' : t('applyCoupon')}
                      </button>
                    </div>

                    {couponError && (
                      <p className="text-[11px] text-red-500 mt-1.5 flex items-center gap-1 font-medium">
                        <AlertCircle className="w-3.5 h-3.5" />
                        {couponError}
                      </p>
                    )}

                    {appliedCoupon && (
                      <div className="mt-2 p-2 bg-emerald-50/80 backdrop-blur-sm text-emerald-800 rounded-xl border border-emerald-200 text-xs flex items-center justify-between font-bold shadow-2xs">
                        <span>{language === 'bn' ? `কুপন '${appliedCoupon.code}' প্রয়োগ হয়েছে` : `Coupon '${appliedCoupon.code}' Applied`}</span>
                        <span>-{formatPrice(appliedCoupon.discountAmount)}</span>
                      </div>
                    )}
                  </div>

                  {/* Price Calculations */}
                  <div className="space-y-2 pt-3 border-t border-white/60 text-xs text-gray-600">
                    <div className="flex justify-between">
                      <span>{t('subtotal')}:</span>
                      <span className="font-bold text-gray-900">
                        {formatPrice(cartSubtotal)}
                      </span>
                    </div>

                    <div className="flex justify-between">
                      <span>{t('shippingFee')} ({language === 'bn' ? currentZone.nameBn : currentZone.name}):</span>
                      <span className="font-bold text-gray-900">
                        {formatPrice(deliveryCharge)}
                      </span>
                    </div>

                    {appliedCoupon && (
                      <div className="flex justify-between text-emerald-600 font-bold">
                        <span>{t('discount')}:</span>
                        <span>-{formatPrice(appliedCoupon.discountAmount)}</span>
                      </div>
                    )}

                    <div className="flex justify-between text-base font-black text-[#1E1E24] pt-3 border-t border-white/60">
                      <span>{t('total')}:</span>
                      <span className="text-lg text-[#F25F5C]">
                        {formatPrice(calculatedTotal)}
                      </span>
                    </div>
                  </div>

                  {/* Submit CTA */}
                  <button
                    id="checkout-confirm-btn"
                    type="submit"
                    disabled={isSubmitting || cart.length === 0}
                    className="w-full py-4 rounded-full bg-gradient-to-r from-[#F25F5C] to-[#E04E4B] text-white font-extrabold text-sm shadow-lg shadow-[#F25F5C]/35 hover:shadow-xl hover:shadow-[#F25F5C]/45 transition-all flex items-center justify-center gap-2 disabled:opacity-50 active:scale-98"
                  >
                    {isSubmitting ? (
                      <span>{language === 'bn' ? 'অর্ডার প্রসেস হচ্ছে...' : 'Processing Order...'}</span>
                    ) : (
                      <>
                        <ShieldCheck className="w-5 h-5" />
                        <span>{t('confirmOrder')}</span>
                      </>
                    )}
                  </button>

                  <p className="text-[10px] text-gray-400 text-center font-medium">
                    {language === 'bn'
                      ? 'অর্ডার কনফার্ম করার পর আমরা এসএমএস ও ফোন কলের মাধ্যমে কনফার্মেশন পাঠাবো।'
                      : 'We will confirm your order via SMS and phone call immediately after placement.'}
                  </p>
                </div>

              </form>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
