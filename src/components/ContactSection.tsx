import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { Mail, Phone, MapPin, Clock, Send, MessageCircle, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

export const ContactSection: React.FC = () => {
  const { showToast, language } = useStore();

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !message.trim()) {
      showToast(
        language === 'bn'
          ? 'দয়া করে নাম, ফোন নম্বর ও বার্তা পূরণ করুন।'
          : 'Please fill in your name, phone number, and message.',
        'error'
      );
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      setName('');
      setPhone('');
      setEmail('');
      setMessage('');
      showToast(
        language === 'bn'
          ? 'আপনার বার্তা সফলভাবে গ্রহণ করা হয়েছে! আমরা শীঘ্রই যোগাযোগ করবো।'
          : 'Your message has been sent successfully! We will get back to you shortly.',
        'success'
      );
      setTimeout(() => setSubmitted(false), 4000);
    }, 800);
  };

  return (
    <section id="contact-section" className="py-16 bg-white/40 backdrop-blur-xl border-t border-white/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#F25F5C] mb-2">
            <MessageCircle className="w-3.5 h-3.5" />
            <span>{language === 'bn' ? 'যোগাযোগ ও সহায়তা' : 'Contact & Support'}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-[#1E1E24] tracking-tight">
            {language === 'bn' ? 'আমাদের সাথে যোগাযোগ করুন' : 'Get In Touch With Us'}
          </h2>
          <p className="text-xs sm:text-sm text-gray-500 mt-2">
            {language === 'bn'
              ? 'পণ্য, অর্ডার, কাস্টম সাইজ বা পাইকারি তথ্যের জন্য নির্দ্বিধায় বার্তা পাঠান।'
              : 'Feel free to drop us a message regarding products, orders, sizing inquiries, or wholesale partnerships.'}
          </p>
          <div className="w-16 h-1 bg-[#F25F5C] rounded-full mx-auto mt-3" />
        </div>

        {/* 2 Column Form & Contact Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Info Cards */}
          <div className="lg:col-span-5 space-y-4">
            <div className="p-6 bg-white/70 backdrop-blur-md rounded-[28px] border border-white/80 shadow-sm space-y-4">
              <h3 className="text-base font-extrabold text-[#1E1E24]">
                {language === 'bn' ? 'ফ্ল্যাগশিপ শো-রুম ও হেড অফিস' : 'Flagship Store & Head Office'}
              </h3>

              <div className="space-y-3.5 text-xs text-gray-700">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#F25F5C] flex-none mt-0.5" />
                  <div>
                    <strong className="block text-gray-900 font-bold">
                      {language === 'bn' ? 'শো-রুম লোকেশন:' : 'Store Location:'}
                    </strong>
                    <span>
                      {language === 'bn'
                        ? 'হাউজ #২৮ (৩য় তলা), রোড #১১, ধানমন্ডি, ঢাকা-১২০৯, বাংলাদেশ।'
                        : 'House #28 (3rd Floor), Road #11, Dhanmondi, Dhaka-1209, Bangladesh.'}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-[#F25F5C] flex-none" />
                  <div>
                    <strong className="block text-gray-900 font-bold">
                      {language === 'bn' ? 'হটলাইন ও হোয়াটসঅ্যাপ:' : 'Hotline & WhatsApp:'}
                    </strong>
                    <span>+880 1711 000000 / +880 1811 000000</span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-[#F25F5C] flex-none" />
                  <div>
                    <strong className="block text-gray-900 font-bold">
                      {language === 'bn' ? 'ইমেইল সহায়তা:' : 'Email Support:'}
                    </strong>
                    <span>support@rupshaj.com / info@rupshaj.com</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-[#F25F5C] flex-none mt-0.5" />
                  <div>
                    <strong className="block text-gray-900 font-bold">
                      {language === 'bn' ? 'কাস্টমার সার্ভিস সময়:' : 'Customer Care Hours:'}
                    </strong>
                    <span>
                      {language === 'bn'
                        ? 'সকাল ১০:০০ টা - রাত ১০:০০ টা (সপ্তাহের ৭ দিন খোলা)'
                        : '10:00 AM - 10:00 PM (Open 7 days a week)'}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick WhatsApp CTA Card */}
            <div className="p-5 bg-white/70 backdrop-blur-md rounded-[24px] border border-white/80 shadow-sm flex items-center justify-between gap-4">
              <div>
                <h4 className="text-xs font-bold text-gray-900">
                  {language === 'bn' ? 'তাত্ক্ষণিক হোয়াটসঅ্যাপ চ্যাট' : 'Instant WhatsApp Chat'}
                </h4>
                <p className="text-[11px] text-gray-600">
                  {language === 'bn' ? 'যেকোনো প্রশ্ন থাকলে সরাসরি লাইভ কথা বলুন।' : 'Connect with our fashion advisors instantly.'}
                </p>
              </div>
              <a
                href="https://wa.me/8801711000000"
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2 bg-[#25D366] text-white text-xs font-bold rounded-full shadow-md hover:bg-[#20bd5a] transition-all flex items-center gap-1.5 flex-none"
              >
                <span>{language === 'bn' ? 'মেসেজ দিন' : 'Chat Now'}</span>
              </a>
            </div>
          </div>

          {/* Right Form */}
          <div className="lg:col-span-7 bg-white/70 backdrop-blur-xl p-6 sm:p-8 rounded-[32px] border border-white/80 shadow-sm">
            <h3 className="text-base font-extrabold text-[#1E1E24] mb-4">
              {language === 'bn' ? 'আপনার বার্তা পাঠান' : 'Send Us a Message'}
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    {language === 'bn' ? 'আপনার নাম *' : 'Your Name *'}
                  </label>
                  <input
                    type="text"
                    required
                    placeholder={language === 'bn' ? 'আপনার পূর্ণ নাম' : 'Your Full Name'}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-white/80 backdrop-blur-md border border-white/80 rounded-xl text-xs focus:ring-2 focus:ring-[#F25F5C] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    {language === 'bn' ? 'মোবাইল নম্বর *' : 'Phone Number *'}
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="017XXXXXXXX"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-white/80 backdrop-blur-md border border-white/80 rounded-xl text-xs focus:ring-2 focus:ring-[#F25F5C] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  {language === 'bn' ? 'ইমেইল এড্রেস (অপশনাল)' : 'Email Address (Optional)'}
                </label>
                <input
                  type="email"
                  placeholder="your.email@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-white/80 backdrop-blur-md border border-white/80 rounded-xl text-xs focus:ring-2 focus:ring-[#F25F5C] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  {language === 'bn' ? 'আপনার বার্তা / প্রশ্ন *' : 'Your Message / Inquiry *'}
                </label>
                <textarea
                  required
                  rows={4}
                  placeholder={
                    language === 'bn'
                      ? 'আপনার কাঙ্ক্ষিত পণ্য বা যেকোনো জিজ্ঞাসা বিস্তারিত লিখুন...'
                      : 'Write your questions or inquiry in detail...'
                  }
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-white/80 backdrop-blur-md border border-white/80 rounded-xl text-xs focus:ring-2 focus:ring-[#F25F5C] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-[#F25F5C] hover:bg-[#E04E4B] text-white font-extrabold text-xs shadow-lg shadow-[#F25F5C]/35 hover:shadow-xl transition-all flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {isSubmitting ? (
                  <span>{language === 'bn' ? 'পাঠানো হচ্ছে...' : 'Sending...'}</span>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>{language === 'bn' ? 'বার্তা পাঠান' : 'Send Message'}</span>
                  </>
                )}
              </button>
            </form>
          </div>

        </div>

      </div>
    </section>
  );
};
