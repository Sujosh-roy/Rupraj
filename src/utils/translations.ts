export type Language = 'en' | 'bn';

export interface Translations {
  [key: string]: {
    en: string;
    bn: string;
  };
}

export const translations: Translations = {
  // Brand & General
  brandName: {
    en: 'Rupshaj',
    bn: 'রূপসাজ',
  },
  brandTagline: {
    en: 'Your Style, Your Persona',
    bn: 'তোমার স্টাইল, তোমার সাজ',
  },
  taglineSub: {
    en: 'Premium Bangladeshi Fashion & Lifestyle',
    bn: 'প্রিমিয়াম বাংলাদেশি ফ্যাশন ও লাইফস্টাইল',
  },
  searchPlaceholder: {
    en: 'Search sarees, panjabis, dresses, kurtis, tops...',
    bn: 'শাড়ি, পাঞ্জাবি, ড্রেস, কুর্তি, টপস ইত্যাদি খুঁজুন...',
  },
  currencySymbol: {
    en: '৳',
    bn: '৳',
  },
  language: {
    en: 'Language',
    bn: 'ভাষা',
  },
  languageSettings: {
    en: 'Language Settings',
    bn: 'ভাষা সেটিংস',
  },
  switchLanguage: {
    en: 'Switch Language',
    bn: 'ভাষা পরিবর্তন করুন',
  },
  selectLanguage: {
    en: 'Select Preferred Language',
    bn: 'পছন্দের ভাষা নির্বাচন করুন',
  },
  english: {
    en: 'English',
    bn: 'English (ইংরেজি)',
  },
  bengali: {
    en: 'বাংলা (Bengali)',
    bn: 'বাংলা',
  },
  englishDesc: {
    en: 'Default site language',
    bn: 'আন্তর্জাতিক ভাষা',
  },
  bengaliDesc: {
    en: 'National language of Bangladesh',
    bn: 'বাংলাদেশের মাতৃভাষা',
  },
  instantUpdateNotice: {
    en: 'Selected language updates all content instantly',
    bn: 'নির্বাচিত ভাষা অনুযায়ী সম্পূর্ণ সাইট তাৎক্ষণিক পরিবর্তিত হবে',
  },
  currentLang: {
    en: 'Current',
    bn: 'বর্তমান',
  },
  close: {
    en: 'Close',
    bn: 'বন্ধ করুন',
  },
  cancel: {
    en: 'Cancel',
    bn: 'বাতিল',
  },
  save: {
    en: 'Save',
    bn: 'সংরক্ষণ',
  },
  apply: {
    en: 'Apply',
    bn: 'প্রয়োগ করুন',
  },
  remove: {
    en: 'Remove',
    bn: 'মুছে ফেলুন',
  },
  loading: {
    en: 'Loading...',
    bn: 'লোড হচ্ছে...',
  },
  noResults: {
    en: 'No results found',
    bn: 'কোনো তথ্য পাওয়া যায়নি',
  },
  viewAll: {
    en: 'View All',
    bn: 'সব দেখুন',
  },
  exploreMore: {
    en: 'Explore More',
    bn: 'আরও দেখুন',
  },
  learnMore: {
    en: 'Learn More',
    bn: 'আরও জানুন',
  },
  readMore: {
    en: 'Read Details',
    bn: 'বিস্তারিত পড়ুন',
  },
  allRightsReserved: {
    en: 'All rights reserved. Rupshaj Lifestyle Ltd.',
    bn: 'সর্বস্বত্ব সংরক্ষিত। রূপসাজ লাইফস্টাইল লিমিটেড।',
  },

  // Navbar & Header
  announcementOffer: {
    en: 'OFFER',
    bn: 'অফার',
  },
  announcementText: {
    en: '✨ Free Nationwide Home Delivery on orders over ৳2,500! Use Coupon: RUPSHAJFREE',
    bn: '✨ ২৫০০ টাকার বেশি কেনাকাটায় সারাদেশে ফ্রি হোম ডেলিভারি! কুপন: RUPSHAJFREE',
  },
  nationwideDelivery: {
    en: 'Nationwide Delivery',
    bn: 'সারাদেশে ডেলিভারি',
  },
  easyReturn7Days: {
    en: '7-Day Easy Return',
    bn: '৭ দিনের সহজ রিটার্ন',
  },
  home: {
    en: 'Home',
    bn: 'হোম',
  },
  shop: {
    en: 'Shop All',
    bn: 'শপ',
  },
  women: {
    en: 'Women',
    bn: 'নারী',
  },
  men: {
    en: 'Men',
    bn: 'পুরুষ',
  },
  kids: {
    en: 'Kids',
    bn: 'ছোটদের',
  },
  accessories: {
    en: 'Accessories',
    bn: 'এক্সেসরিজ',
  },
  newArrivals: {
    en: 'New Arrivals',
    bn: 'নতুন কালেকশন',
  },
  hotSale: {
    en: 'Flash Sale',
    bn: 'হট সেল',
  },
  aboutUs: {
    en: 'About Us',
    bn: 'আমাদের গল্প',
  },
  contactUs: {
    en: 'Contact Us',
    bn: 'যোগাযোগ',
  },
  policies: {
    en: 'Policies',
    bn: 'নীতিমালা',
  },
  admin: {
    en: 'Admin',
    bn: 'অ্যাডমিন',
  },
  trackOrder: {
    en: 'Track Order',
    bn: 'অর্ডার ট্র্যাকিং',
  },
  myAccount: {
    en: 'My Account',
    bn: 'আমার একাউন্ট',
  },
  cart: {
    en: 'Cart',
    bn: 'কার্ট',
  },
  wishlist: {
    en: 'Wishlist',
    bn: 'উইশলিস্ট',
  },
  search: {
    en: 'Search',
    bn: 'সার্চ',
  },
  callNow: {
    en: 'Call Now',
    bn: 'কল করুন',
  },

  // Hero Section
  heroPromoPill: {
    en: 'Up to 20% OFF This Week • New Summer Collection',
    bn: 'এই সপ্তাহে ২০% পর্যন্ত ছাড় • New Summer Collection',
  },
  heroHeadlinePrefix: {
    en: 'Your Style,',
    bn: 'তোমার স্টাইল,',
  },
  heroHeadlineHighlight: {
    en: 'Your Persona',
    bn: 'তোমার সাজ',
  },
  heroDescription: {
    en: 'Premium fashion, authentic cotton and silk weaving, and rapid home delivery across Bangladesh. Redefine your personal elegance with timeless craftsmanship.',
    bn: 'ট্রেন্ডি ফ্যাশন, প্রিমিয়াম কোয়ালিটি এবং বাংলাদেশের জন্য সহজ অনলাইন শপিং। ১০০% খাঁটি কটন, সিল্ক ও জামদানির আধুনিক রূপ।',
  },
  shopNow: {
    en: 'Shop Now',
    bn: 'এখনই শপ করুন',
  },
  viewCollections: {
    en: 'View Collections',
    bn: 'কালেকশন দেখুন',
  },
  happyCustomersCount: {
    en: '4,800+ Happy Customers',
    bn: '৪,৮০০+ সন্তুষ্ট গ্রাহক',
  },
  ratingReviewText: {
    en: '4.9/5 average from 850+ reviews',
    bn: '৪.৯/৫ রেটিং (৮৫০+ রিভিউ)',
  },
  badgeFastDelivery: {
    en: 'Fast Delivery (24-48h)',
    bn: 'দ্রুত ডেলিভারি (২৪-৪৮ ঘণ্টা)',
  },
  badgeCOD: {
    en: 'Cash on Delivery Available',
    bn: 'ক্যাশ অন ডেলিভারি সুবিধা',
  },
  badgeAuthentic: {
    en: '100% Authentic Fabric',
    bn: '১০০% প্রিমিয়াম ফেব্রিক',
  },
  badgeEasyReturn: {
    en: '7-Day Instant Exchange',
    bn: '৭ দিনের সহজ এক্সচেঞ্জ',
  },

  // Featured Collections
  featuredCollectionsTitle: {
    en: 'Featured Collections',
    bn: 'জনপ্রিয় কালেকশনসমূহ',
  },
  featuredCollectionsSubtitle: {
    en: 'Carefully curated traditional and contemporary attire designed for comfort, grace, and festivals.',
    bn: 'উৎসব ও প্রাত্যহিক জীবনের জন্য নিখুঁত দেশীয় ও আধুনিক পোশাকের সমাহার।',
  },
  womenCollectionTitle: {
    en: "Women's Collection",
    bn: 'নারীদের পোশাক',
  },
  womenCollectionDesc: {
    en: 'Exquisite Sarees, Fusion Gowns, Kurtis & Traditional Wear',
    bn: 'শাড়ি, গাউন, কুর্তি ও ঐতিহ্যবাহী এক্সক্লুসিভ কালেকশন',
  },
  menCollectionTitle: {
    en: "Men's Collection",
    bn: 'পুরুষদের পোশাক',
  },
  menCollectionDesc: {
    en: 'Embroidered Panjabis, Formal Shirts, Casual Polos & Denim',
    bn: 'প্রিমিয়াম পাঞ্জাবি, ফর্মাল ও ক্যাজুয়াল শার্ট, পোলো ও জিন্স',
  },
  kidsCollectionTitle: {
    en: "Kids' Collection",
    bn: 'ছোটদের পোশাক',
  },
  kidsCollectionDesc: {
    en: 'Breathable, playful traditional & western outfits for children',
    bn: 'আরামদায়ক ও আকর্ষণীয় উৎসব এবং ক্যাজুয়াল পোশাক',
  },
  accessoriesCollectionTitle: {
    en: 'Jewelry & Accessories',
    bn: 'জুয়েলারি ও এক্সেসরিজ',
  },
  accessoriesCollectionDesc: {
    en: 'Handcrafted jewelry, designer bags, dupattas & belts',
    bn: 'হাতে তৈরি অর্নামেন্টস, হ্যান্ডব্যাগ ও স্টাইলিশ এক্সেসরিজ',
  },
  exploreCollection: {
    en: 'Explore Collection',
    bn: 'কালেকশন দেখুন',
  },
  itemsCountText: {
    en: 'items',
    bn: 'টি পণ্য',
  },

  // Categories & Filters
  categoriesTitle: {
    en: 'Explore Categories',
    bn: 'ক্যাটাগরি সমূহ',
  },
  cat_all: {
    en: 'All Products',
    bn: 'সব ক্যাটাগরি',
  },
  cat_dresses: {
    en: 'Dresses & Gowns',
    bn: 'ড্রেস ও গাউন',
  },
  cat_tshirts: {
    en: 'T-Shirts & Tops',
    bn: 'টি-শার্ট ও টপস',
  },
  cat_shirts: {
    en: 'Shirts',
    bn: 'শার্ট',
  },
  cat_denim: {
    en: 'Denim & Pants',
    bn: 'ডেনিম ও প্যান্ট',
  },
  cat_jackets: {
    en: 'Jackets',
    bn: 'জ্যাকেট',
  },
  cat_coats: {
    en: 'Coats & Winter',
    bn: 'কোট ও শাল',
  },
  cat_shoes: {
    en: 'Shoes & Footwear',
    bn: 'জুতা',
  },
  cat_bags: {
    en: 'Bags & Purses',
    bn: 'ব্যাগ',
  },
  cat_accessories: {
    en: 'Accessories & Jewelry',
    bn: 'এক্সেসরিজ',
  },
  cat_ai: {
    en: 'AI & Smart Fashion',
    bn: 'এআই ফ্যাশন',
  },

  filter_all: {
    en: 'All Items',
    bn: 'সকল পণ্য',
  },
  filter_new: {
    en: 'New Arrivals',
    bn: 'নতুন কালেকশন',
  },
  filter_sale: {
    en: 'Hot Sale',
    bn: 'হট সেল',
  },
  filter_featured: {
    en: 'Featured Choice',
    bn: 'বিশেষ পছন্দ',
  },
  filter_popular: {
    en: 'Best Sellers',
    bn: 'সবচেয়ে জনপ্রিয়',
  },

  sortByLabel: {
    en: 'Sort by:',
    bn: 'সর্ট করুন:',
  },
  sort_featured: {
    en: 'Featured First',
    bn: 'জনপ্রিয়তা অনুযায়ী',
  },
  sort_price_asc: {
    en: 'Price: Low to High',
    bn: 'দাম: কম থেকে বেশি',
  },
  sort_price_desc: {
    en: 'Price: High to Low',
    bn: 'দাম: বেশি থেকে কম',
  },
  sort_rating: {
    en: 'Highest Rated',
    bn: 'রেটিং অনুযায়ী',
  },
  collectionLabel: {
    en: 'Collection:',
    bn: 'কালেকশন:',
  },
  col_all: {
    en: 'All Collections',
    bn: 'সকল কালেকশন',
  },
  col_women: {
    en: 'Women',
    bn: 'নারী',
  },
  col_men: {
    en: 'Men',
    bn: 'পুরুষ',
  },
  col_kids: {
    en: 'Kids',
    bn: 'বাচ্চা',
  },
  col_accessories: {
    en: 'Accessories',
    bn: 'এক্সেসরিজ',
  },
  productsFound: {
    en: 'products found',
    bn: 'টি পণ্য পাওয়া গেছে',
  },
  showing: {
    en: 'Showing',
    bn: 'দেখানো হচ্ছে',
  },
  clearFilters: {
    en: 'Reset Filters',
    bn: 'ফিল্টার রিসেট',
  },

  // Product Card & Details
  addToCart: {
    en: 'Add to Bag',
    bn: 'ব্যাগে নিন',
  },
  addedToCart: {
    en: 'Added to Bag!',
    bn: 'ব্যাগে যোগ হয়েছে!',
  },
  outOfStock: {
    en: 'Out of Stock',
    bn: 'স্টক শেষ',
  },
  inStock: {
    en: 'In Stock',
    bn: 'স্টকে আছে',
  },
  quickView: {
    en: 'Quick View',
    bn: 'এক ঝলক',
  },
  saveBadge: {
    en: 'SAVE',
    bn: 'সাশ্রয়',
  },
  reviewsCountLabel: {
    en: 'reviews',
    bn: 'রিভিউ',
  },
  badge_new: {
    en: 'NEW',
    bn: 'নতুন',
  },
  badge_hot: {
    en: 'HOT',
    bn: 'হট',
  },
  badge_sale: {
    en: 'SALE',
    bn: 'সেল',
  },
  badge_popular: {
    en: 'POPULAR',
    bn: 'জনপ্রিয়',
  },

  // Product Modal
  selectSize: {
    en: 'Select Size:',
    bn: 'সাইজ সিলেক্ট করুন:',
  },
  sizeGuide: {
    en: 'Size Chart',
    bn: 'সাইজ চার্ট',
  },
  selectColor: {
    en: 'Select Color:',
    bn: 'কালার সিলেক্ট করুন:',
  },
  quantity: {
    en: 'Quantity:',
    bn: 'পরিমাণ:',
  },
  buyNowCOD: {
    en: 'Cash on Delivery Order',
    bn: 'ক্যাশ অন ডেলিভারিতে অর্ডার',
  },
  addToWishlist: {
    en: 'Save to Wishlist',
    bn: 'উইশলিস্টে রাখুন',
  },
  tabDescription: {
    en: 'Description',
    bn: 'বিবরণ',
  },
  tabSpecifications: {
    en: 'Specifications',
    bn: 'বৈশিষ্ট্য',
  },
  tabDeliveryReturn: {
    en: 'Delivery & Returns',
    bn: 'ডেলিভারি ও রিটার্ন',
  },
  tabReviews: {
    en: 'Customer Reviews',
    bn: 'গ্রাহক রিভিউ',
  },
  specFabric: {
    en: 'Fabric Composition',
    bn: 'কাপড়ের ধরন',
  },
  specFit: {
    en: 'Fit Style',
    bn: 'ফিটিং',
  },
  specCare: {
    en: 'Care Instructions',
    bn: 'যত্ন নির্দেশিকা',
  },
  specOrigin: {
    en: 'Origin',
    bn: 'উৎস',
  },
  deliveryInsideDhakaDetail: {
    en: 'Inside Dhaka City: Delivered within 24-48 hours (৳60 delivery charge).',
    bn: 'ঢাকা সিটির ভেতরে: ২৪-৪৮ ঘণ্টার মধ্যে হোম ডেলিভারি (চার্জ ৳৬০)।',
  },
  deliveryOutsideDhakaDetail: {
    en: 'Outside Dhaka (All Bangladesh): 3-5 business days via reputed courier (৳120 delivery charge).',
    bn: 'ঢাকার বাইরে (সারাদেশ): ৩-৫ কার্যদিবসের মধ্যে নির্ভরযোগ্য কুরিয়ারে ডেলিভারি (চার্জ ৳১২০)।',
  },
  returnPolicyDetail: {
    en: '7-Day Easy Exchange Policy: Check the parcel in front of the delivery agent. If any size issue or defect occurs, exchange easily.',
    bn: '৭ দিনের সহজ এক্সচেঞ্জ সুবিধা: ডেলিভারি ম্যানের সামনে পণ্য চেক করার সুবিধা এবং সাইজ পরিবর্তন বা ডিফেক্ট থাকলে সহজেই এক্সচেঞ্জ গ্যারান্টি।',
  },
  writeReviewTitle: {
    en: 'Write a Review',
    bn: 'একটি রিভিউ লিখুন',
  },
  yourName: {
    en: 'Your Name',
    bn: 'আপনার নাম',
  },
  yourRating: {
    en: 'Your Rating',
    bn: 'আপনার রেটিং',
  },
  yourComment: {
    en: 'Write your honest feedback / experience...',
    bn: 'আপনার অভিজ্ঞতা বা মন্তব্য লিখুন...',
  },
  submitReview: {
    en: 'Submit Review',
    bn: 'রিভিউ জমা দিন',
  },
  verifiedPurchase: {
    en: 'Verified Purchase',
    bn: 'ভেরিফাইড ক্রেতা',
  },
  relatedProductsTitle: {
    en: 'You May Also Like',
    bn: 'সম্পর্কিত অন্যান্য পণ্য',
  },

  // Cart Drawer
  yourShoppingBag: {
    en: 'Your Shopping Bag',
    bn: 'আপনার শপিং ব্যাগ',
  },
  freeShippingProgress: {
    en: 'Add {amount} more to unlock FREE Delivery!',
    bn: 'ফ্রি ডেলিভারির জন্য আর মাত্র {amount} টাকার কেনাকাটা করুন!',
  },
  freeShippingUnlocked: {
    en: 'Congratulations! You unlocked FREE Nationwide Delivery!',
    bn: 'অভিনন্দন! আপনি ফ্রি ডেলিভারি অফার পেয়েছেন!',
  },
  emptyCartTitle: {
    en: 'Your Bag is Empty',
    bn: 'আপনার শপিং ব্যাগ খালি',
  },
  emptyCartSubtitle: {
    en: 'Explore our latest collections and add your favorite dresses or accessories to the bag.',
    bn: 'পছন্দের পোশাক বা এক্সেসরিজ খুঁজে ব্যাগে যোগ করুন।',
  },
  startShopping: {
    en: 'Start Shopping',
    bn: 'কেনাকাটা শুরু করুন',
  },
  deliveryZoneLabel: {
    en: 'Delivery Zone:',
    bn: 'ডেলিভারি এরিয়া:',
  },
  subtotalLabel: {
    en: 'Subtotal:',
    bn: 'সাবটোটাল:',
  },
  deliveryChargeLabel: {
    en: 'Delivery Charge:',
    bn: 'ডেলিভারি চার্জ:',
  },
  totalPayableLabel: {
    en: 'Total Payable:',
    bn: 'সর্বমোট প্রদেয় (Total):',
  },
  proceedToCheckout: {
    en: 'Proceed to Checkout',
    bn: 'অর্ডার সম্পন্ন করুন (Checkout)',
  },
  sizeLabel: {
    en: 'Size:',
    bn: 'সাইজ:',
  },
  colorLabel: {
    en: 'Color:',
    bn: 'রং:',
  },

  // Checkout Modal
  secureCheckoutTitle: {
    en: 'Complete Your Order',
    bn: 'নিরাপদ চেকআউট',
  },
  step1Header: {
    en: '1. Customer & Delivery Address',
    bn: '১. গ্রাহক ও ডেলিভারি ঠিকানা',
  },
  fullNameReq: {
    en: 'Full Name *',
    bn: 'আপনার নাম *',
  },
  namePlaceholder: {
    en: 'e.g. Tasnim Jahan / Rafiqul Islam',
    bn: 'উদা: তাসনিম জাহান / রফিকুল ইসলাম',
  },
  phoneReq: {
    en: 'Mobile Number *',
    bn: 'মোবাইল নম্বর *',
  },
  phonePlaceholder: {
    en: '017XXXXXXXX',
    bn: '017XXXXXXXX',
  },
  emailOpt: {
    en: 'Email Address (Optional)',
    bn: 'ইমেইল (ঐচ্ছিক)',
  },
  emailPlaceholder: {
    en: 'example@email.com',
    bn: 'example@email.com',
  },
  divisionReq: {
    en: 'Division *',
    bn: 'বিভাগ *',
  },
  districtReq: {
    en: 'District / City *',
    bn: 'জেলা / শহর *',
  },
  districtPlaceholder: {
    en: 'e.g. Dhaka, Chattogram, Sylhet, Rajshahi',
    bn: 'উদা: ঢাকা, চট্টগ্রাম, সিলেট, রাজশাহী',
  },
  areaReq: {
    en: 'Area / Thana *',
    bn: 'থানা / এরিয়া *',
  },
  areaPlaceholder: {
    en: 'e.g. Dhanmondi, Uttara, Mirpur, Gulshan',
    bn: 'উদা: ধানমন্ডি, উত্তরা, মিরপুর, গুলশান',
  },
  addressReq: {
    en: 'Detailed House & Street Address *',
    bn: 'বাড়ি নং, রোড নং ও সম্পূর্ণ ঠিকানা *',
  },
  addressPlaceholder: {
    en: 'House #, Road #, Flat/Apartment, nearby landmark...',
    bn: 'বাড়ি নং, রোড নং, ফ্ল্যাট বা পরিচিত ল্যান্ডমার্ক...',
  },
  notesOpt: {
    en: 'Special Delivery Instructions (Optional)',
    bn: 'ডেলিভারির বিশেষ নির্দেশনা (ঐচ্ছিক)',
  },
  notesPlaceholder: {
    en: 'e.g. Please deliver in the afternoon or call before arriving',
    bn: 'উদা: বিকালে ডেলিভারি দিলে ভালো হয় অথবা আসার আগে কল দিবেন',
  },
  step2Header: {
    en: '2. Select Delivery Area',
    bn: '২. ডেলিভারি এরিয়া নির্বাচন করুন',
  },
  step3Header: {
    en: '3. Choose Payment Method',
    bn: '৩. পেমেন্ট মেথড নির্বাচন করুন',
  },
  payCOD: {
    en: 'Cash on Delivery (COD)',
    bn: 'ক্যাশ অন ডেলিভারি (COD)',
  },
  payCODSubtitle: {
    en: 'Pay in cash upon receiving package',
    bn: 'পণ্য হাতে পেয়ে মূল্য পরিশোধ করুন',
  },
  payBkash: {
    en: 'bKash Merchant Payment',
    bn: 'বিকাশ (bKash)',
  },
  payNagad: {
    en: 'Nagad Merchant Payment',
    bn: 'নগদ (Nagad)',
  },
  payRocket: {
    en: 'Rocket Payment',
    bn: 'রকেট (Rocket)',
  },
  trxIdLabel: {
    en: 'Enter Transaction ID *',
    bn: 'ট্রানজেকশন আইডি দিন *',
  },
  trxIdPlaceholder: {
    en: 'e.g. BK92837410',
    bn: 'উদা: BK92837410',
  },
  orderSummaryTitle: {
    en: 'Order Summary',
    bn: 'অর্ডার সামারি',
  },
  couponCodeLabel: {
    en: 'Have a Coupon Code?',
    bn: 'কুপন কোড আছে?',
  },
  couponCodePlaceholder: {
    en: 'COUPON (e.g. WELCOME10)',
    bn: 'কুপন কোড (WELCOME10)',
  },
  applyCouponBtn: {
    en: 'Apply',
    bn: 'প্রয়োগ',
  },
  couponAppliedSuccess: {
    en: "Coupon '{code}' applied successfully!",
    bn: "কুপন '{code}' সফলভাবে প্রয়োগ হয়েছে!",
  },
  discountLabel: {
    en: 'Coupon Discount:',
    bn: 'কুপন ছাড়:',
  },
  placeOrderBtn: {
    en: 'Confirm & Place Order ({total})',
    bn: 'অর্ডার কনফার্ম করুন ({total})',
  },
  orderSuccessTitle: {
    en: 'Order Placed Successfully!',
    bn: 'অর্ডার সফল হয়েছে!',
  },
  orderSuccessDesc: {
    en: 'Thank you for shopping with Rupshaj! Our representative will call you shortly to confirm.',
    bn: 'রূপসাজে কেনাকাটা করার জন্য ধন্যবাদ। শীঘ্রই আমাদের প্রতিনিধি আপনাকে কল করে নিশ্চিত করবে।',
  },
  orderTrackingNo: {
    en: 'Order Tracking ID:',
    bn: 'অর্ডার ট্র্যাকিং নম্বর:',
  },
  estimatedDeliveryDate: {
    en: 'Estimated Delivery:',
    bn: 'সম্ভাব্য ডেলিভারি:',
  },
  trackYourOrderNow: {
    en: 'Track Order',
    bn: 'অর্ডার ট্র্যাক করুন',
  },
  continueShoppingBtn: {
    en: 'Continue Shopping',
    bn: 'আরও কেনাকাটা করুন',
  },

  // Wishlist Drawer
  wishlistHeader: {
    en: 'Saved Items (Wishlist)',
    bn: 'পছন্দের তালিকা (উইশলিস্ট)',
  },
  emptyWishlistTitle: {
    en: 'Your Wishlist is Empty',
    bn: 'আপনার উইশলিস্ট খালি',
  },
  emptyWishlistDesc: {
    en: 'Save your favorite clothing and accessories here for quick checkout later.',
    bn: 'পছন্দের পোশাক বা এক্সেসরিজ উইশলিস্টে সেভ করে রাখুন।',
  },
  moveAllToCartBtn: {
    en: 'Move All to Shopping Bag',
    bn: 'সবগুলো ব্যাগে যোগ করুন',
  },

  // Search Modal
  searchModalPlaceholder: {
    en: 'Search by dress name, fabric, category, color...',
    bn: 'পোশাকের নাম, ফেব্রিক, ক্যাটাগরি বা রং দিয়ে খুঁজুন...',
  },
  popularSearchesTitle: {
    en: 'Trending Searches',
    bn: 'জনপ্রিয় সার্চ',
  },
  recentSearchesTitle: {
    en: 'Recent Searches',
    bn: 'সাম্প্রতিক সার্চ',
  },
  clearRecent: {
    en: 'Clear All',
    bn: 'মুছুন',
  },
  noMatchingProducts: {
    en: 'No products matched your search query',
    bn: 'এই নামে কোনো পণ্য খুঁজে পাওয়া যায়নি',
  },

  // Customer Account & Tracking Modal
  accountModalTitle: {
    en: 'Customer Portal & Tracking',
    bn: 'কাস্টমার পোর্টাল ও অর্ডার ট্র্যাকিং',
  },
  tabTrackOrder: {
    en: 'Track Order',
    bn: 'অর্ডার ট্র্যাক',
  },
  tabSupportHelp: {
    en: 'Customer Care & Help',
    bn: 'সাপোর্ট ও সাহায্য',
  },
  trackInputPlaceholder: {
    en: 'Enter Order ID (e.g. RS-84920) or Phone Number...',
    bn: 'অর্ডার নং (উদা: RS-84920) অথবা মোবাইল নম্বর দিন...',
  },
  searchOrderBtn: {
    en: 'Search Order',
    bn: 'খুঁজুন',
  },
  orderStatusHeading: {
    en: 'Order Status:',
    bn: 'অর্ডার স্ট্যাটাস:',
  },
  status_pending: {
    en: 'Pending Confirmation',
    bn: 'অপেক্ষারত',
  },
  status_confirmed: {
    en: 'Order Confirmed',
    bn: 'কনফার্মড',
  },
  status_processing: {
    en: 'Packaging / Processing',
    bn: 'প্যাকিং চলছে',
  },
  status_shipped: {
    en: 'Shipped (In Transit)',
    bn: 'কুরিয়ারে হস্তান্তর',
  },
  status_delivered: {
    en: 'Delivered',
    bn: 'ডেলিভার্ড',
  },
  status_cancelled: {
    en: 'Cancelled',
    bn: 'বাতিল',
  },
  support247Title: {
    en: '24/7 Dedicated Customer Care',
    bn: '২৪/৭ কাস্টমার সাপোর্ট',
  },
  support247Desc: {
    en: 'For inquiries, order modifications, exchanges or express delivery queries, contact us anytime.',
    bn: 'আপনার যেকোনো প্রশ্ন, এক্সচেঞ্জ কিংবা ডেলিভারি আপডেটের জন্য আমাদের কল সেন্টার বা হোয়াটসঅ্যাপে যোগাযোগ করুন।',
  },
  phoneHelplineLabel: {
    en: 'Phone Helpline',
    bn: 'ফোন হেল্পলাইন',
  },
  courierTrackingLabel: {
    en: 'Courier Partners',
    bn: 'কুরিয়ার ট্র্যাকিং',
  },
  courierTrackingDesc: {
    en: 'Steadfast, Pathao & Paperfly Express',
    bn: 'Steadfast, Pathao ও Paperfly',
  },

  // Promo Banners & Flash Deals
  promoBanner1Tag: {
    en: 'LIMITED FLASH DEAL',
    bn: 'লিমিটেড ফ্ল্যাশ ডিল',
  },
  promoBanner1Title: {
    en: 'Festive Handloom Jamdani & Silk Sarees',
    bn: 'উৎসবের তাঁত জামদানি ও পিওর সিল্ক শাড়ি',
  },
  promoBanner1Desc: {
    en: 'Get flat 20% discount on orders above ৳2,500 with coupon code',
    bn: '২৫০০ টাকার বেশি কেনাকাটায় ফ্ল্যাট ২০% বিশেষ ছাড়ের সুযোগ',
  },
  promoBanner2Tag: {
    en: 'SUMMER ESSENTIALS',
    bn: 'গ্রীষ্মের আরামদায়ক কালেকশন',
  },
  promoBanner2Title: {
    en: 'Pure Combed Cotton Panjabis & Polos',
    bn: '১০০% পিওর কম্বড কটন পাঞ্জাবি ও স্মার্ট পোলো',
  },
  promoBanner2Desc: {
    en: 'Lightweight, ultra-breathable fabrics curated for maximum comfort',
    bn: 'অতিরিক্ত গরমেও সারাদিন নিখুঁত স্বস্তি ও আভিজাত্য',
  },
  copyCouponBtn: {
    en: 'Copy Code',
    bn: 'কোড কপি',
  },
  copiedCouponBtn: {
    en: 'Copied!',
    bn: 'কপি হয়েছে!',
  },

  // About Section
  aboutTitle: {
    en: 'Heritage Meets Modern Elegance',
    bn: 'ঐতিহ্য ও আধুনিকতার নিখুঁত মেলবন্ধন',
  },
  aboutSubtitle: {
    en: 'Rupshaj — Celebrating the timeless grace and authentic craft of Bangladesh',
    bn: 'রূপসাজ — বাংলাদেশের প্রতিটি মানুষের নিজস্ব সাজ ও আভিজাত্য',
  },
  aboutStoryP1: {
    en: 'Born from a deep passion for authentic Bangladeshi textiles, Rupshaj celebrates the rich heritage of Jamdani, pure silk, handloom cotton, and contemporary fusion silhouettes. We partner directly with master weavers and artisans across Bangladesh to ensure supreme fabric quality.',
    bn: 'রূপসাজ বাংলাদেশের সমৃদ্ধ তাঁতশিল্প, সিল্ক ও জামদানির ঐতিহ্যের সঙ্গে আধুনিক ফ্যাশনের মেলবন্ধন ঘটাতে প্রতিশ্রুতিবদ্ধ। আমরা সরাসরি স্থানীয় তাঁতি ও কারিগরদের সাথে কাজ করে প্রতিটি পোশাকে নিশ্চিত করি সর্বোচ্চ গুণগত মান।',
  },
  aboutStoryP2: {
    en: 'Every weave and embroidery tells a story of craftsmanship, comfort, and uncompromised dignity. From festive celebrations to daily refined wardrobe choices, Rupshaj offers fashion that feels authentic, comfortable, and deeply personal.',
    bn: 'উৎসব-পার্বণ কিংবা দৈনন্দিন ফ্যাশনে রূপসাজ আপনার বিশ্বস্ত সঙ্গী। সঠিক মূল্য, দ্রুততম হোম ডেলিভারি এবং নিখুঁত কাস্টমার সন্তুষ্টি আমাদের মূল লক্ষ্য।',
  },
  statArtisansLabel: {
    en: 'Master Artisans',
    bn: 'দক্ষ তাঁতি ও কারিগর',
  },
  statStylesLabel: {
    en: 'Exclusive Designs',
    bn: 'এক্সক্লুসিভ ডিজাইন',
  },
  statHappyCustomersLabel: {
    en: 'Satisfied Customers',
    bn: 'সন্তুষ্ট গ্রাহক',
  },
  statCoverageLabel: {
    en: 'Districts Delivered',
    bn: 'সারাদেশে জেলা কাভারেজ',
  },

  // Contact Section
  contactTitle: {
    en: 'Get in Touch',
    bn: 'আমাদের সাথে যোগাযোগ করুন',
  },
  contactSubtitle: {
    en: 'Have queries regarding styling, bulk orders, custom fits or exchange? Our team is always here to assist you.',
    bn: 'পণ্য সম্পর্কে জানতে বা যেকোনো প্রয়োজনে আমাদের সাথে সরাসরি কথা বলুন',
  },
  contactOfficeTitle: {
    en: 'Design Studio & Experience Center',
    bn: 'হেড অফিস ও স্টুডিও',
  },
  contactOfficeVal: {
    en: 'House #12, Road #07, Block #D, Banani, Dhaka-1213, Bangladesh',
    bn: 'বাড়ি #১২, রোড #০৭, ব্লক #ডি, বনানী, ঢাকা-১২১৩, বাংলাদেশ',
  },
  contactPhoneTitle: {
    en: 'Customer Helpline',
    bn: 'ফোন হেল্পলাইন',
  },
  contactPhoneHours: {
    en: '9:00 AM - 10:00 PM (7 Days a week)',
    bn: 'সকাল ৯টা - রাত ১০টা (প্রতিদিন)',
  },
  contactWhatsAppTitle: {
    en: 'WhatsApp Support',
    bn: 'হোয়াটসঅ্যাপ চ্যাট',
  },
  contactWhatsAppDesc: {
    en: 'Instant order assistance & sizing guidance',
    bn: 'দ্রুত মেসেজ ও সাইজিং সাপোর্ট',
  },
  contactEmailTitle: {
    en: 'Email Support',
    bn: 'ইমেইল সাপোর্ট',
  },
  sendMessageHeading: {
    en: 'Send us a Direct Message',
    bn: 'সরাসরি মেসেজ পাঠান',
  },
  msgYourName: {
    en: 'Your Full Name',
    bn: 'আপনার নাম',
  },
  msgYourEmail: {
    en: 'Your Email Address',
    bn: 'আপনার ইমেইল',
  },
  msgSubject: {
    en: 'Subject / Topic',
    bn: 'বিষয়',
  },
  msgBody: {
    en: 'Your Message / Inquiry...',
    bn: 'আপনার বার্তা বা প্রশ্ন লিখুন...',
  },
  msgSendBtn: {
    en: 'Send Message',
    bn: 'মেসেজ পাঠান',
  },
  msgSuccessToast: {
    en: 'Message sent successfully! Our representative will get back to you shortly.',
    bn: 'আপনার মেসেজ সফলভাবে পাঠানো হয়েছে! শীঘ্রই আমরা যোগাযোগ করব।',
  },

  // Footer
  footerBio: {
    en: 'Rupshaj is Bangladesh’s premier destination for authentic traditional attire, contemporary fusion clothing, and handcrafted lifestyle essentials. 100% genuine quality guaranteed.',
    bn: 'রূপসাজ — আধুনিক রুচিশীল মানুষের জন্য প্রিমিয়াম দেশীয় ফ্যাশন ও লাইফস্টাইল ব্র্যান্ড। ১০০% বিশ্বস্ত অনলাইন শপিং।',
  },
  footerQuickLinks: {
    en: 'Quick Links',
    bn: 'গুরুত্বপূর্ণ লিংক',
  },
  footerCustomerCare: {
    en: 'Customer Care',
    bn: 'কাস্টমার সার্ভিস',
  },
  footerPolicies: {
    en: 'Legal & Policies',
    bn: 'নীতিমালা',
  },
  footerFollowUs: {
    en: 'Follow Rupshaj',
    bn: 'সোশ্যাল মিডিয়ায় আমরা',
  },
  footerPayments: {
    en: 'Secure Payment Methods',
    bn: 'পেমেন্ট পার্টনারসমূহ',
  },
  footerPrivacy: {
    en: 'Privacy Policy',
    bn: 'গোপনীয়তা নীতি',
  },
  footerTerms: {
    en: 'Terms & Conditions',
    bn: 'ব্যবহারের শর্তাবলী',
  },
  footerReturnPolicy: {
    en: 'Return & Exchange Policy',
    bn: 'রিটার্ন ও রিফান্ড নীতি',
  },
  footerShippingPolicy: {
    en: 'Shipping Information',
    bn: 'ডেলিভারি তথ্য',
  },
};

// Helper: Translation hook translator
export function getTranslation(
  key: string,
  lang: Language,
  params?: Record<string, string | number>
): string {
  const item = translations[key];
  let text = item ? (item[lang] ?? item.en ?? key) : key;

  if (params) {
    Object.entries(params).forEach(([paramKey, paramValue]) => {
      text = text.replace(new RegExp(`\\{${paramKey}\\}`, 'g'), String(paramValue));
    });
  }

  return text;
}

// Convert English digits to Bengali digits if language is 'bn'
export function formatBanglaDigits(val: string | number, lang: Language): string {
  const str = String(val);
  if (lang !== 'bn') return str;

  const banglaDigits: { [key: string]: string } = {
    '0': '০',
    '1': '১',
    '2': '২',
    '3': '৩',
    '4': '৪',
    '5': '৫',
    '6': '৬',
    '7': '৭',
    '8': '৮',
    '9': '৯',
  };

  return str.replace(/[0-9]/g, (w) => banglaDigits[w] || w);
}

// Currency Price Formatter
export function formatCurrency(amount: number, lang: Language): string {
  const formattedNumber = amount.toLocaleString(lang === 'bn' ? 'bn-BD' : 'en-US');
  return `৳${formattedNumber}`;
}
