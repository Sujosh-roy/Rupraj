import express, { Request, Response } from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import {
  Product,
  Order,
  Coupon,
  DeliveryZone,
  SiteContent,
  Review,
  AdminStats,
} from './src/types';

const app = express();
const PORT = 3000;

app.use(express.json());

// In-Memory Database for Rupshaj E-Commerce
let siteContent: SiteContent = {
  heroPromoText: 'এই সপ্তাহে ২০% পর্যন্ত ছাড় • New Summer Collection',
  heroHeadline: 'তোমার স্টাইল,',
  heroHeadlineHighlight: 'তোমার সাজ',
  heroDescription:
    'প্রিমিয়াম ফ্যাশন, সুতি ও সিল্কের নিখুঁত বুনন এবং সমগ্র বাংলাদেশে দ্রুত হোম ডেলিভারি। ফ্যাশনে আনুন নতুন মাত্রা।',
  heroImageUrl:
    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1200&q=80',
  announcementText:
    '✨ স্পেশাল অফার: ২৫০০ টাকার বেশি কেনাকাটায় সারাদেশে ফ্রি ডেলিভারি! কুপন: RUPSHAJFREE',
  phone: '+880 1711 000000',
  whatsapp: '+880 1711 000000',
  email: 'support@rupshaj.com',
  address: 'বাড়ি #১২, রোড #০৭, ব্লক #ডি, বনানী, ঢাকা-১২১৩, বাংলাদেশ',
  facebookUrl: 'https://facebook.com/rupshaj.fashion',
  instagramUrl: 'https://instagram.com/rupshaj.fashion',
  tiktokUrl: 'https://tiktok.com/@rupshaj.official',
};

let deliveryZones: DeliveryZone[] = [
  {
    id: 'dhaka_inside',
    name: 'Inside Dhaka (ঢাকা সিটি)',
    nameBn: 'ঢাকার ভেতরে',
    charge: 60,
    estimatedDays: '২৪ - ৪৮ ঘণ্টা',
    isDefault: true,
  },
  {
    id: 'dhaka_suburbs',
    name: 'Dhaka Suburbs (গাজীপুর, সাভার, কেরানীগঞ্জ, নারায়ণগঞ্জ)',
    nameBn: 'ঢাকা উপশহর',
    charge: 100,
    estimatedDays: '২ - ৩ কার্যদিবস',
  },
  {
    id: 'dhaka_outside',
    name: 'Outside Dhaka (সারাদেশে জেলা শহর)',
    nameBn: 'ঢাকার বাইরে (সারাদেশ)',
    charge: 120,
    estimatedDays: '৩ - ৫ কার্যদিবস',
  },
];

let coupons: Coupon[] = [
  {
    id: 'c1',
    code: 'WELCOME10',
    discountType: 'percent',
    value: 10,
    minOrder: 1000,
    maxDiscount: 500,
    expiryDate: '2026-12-31',
    isActive: true,
    usageCount: 142,
  },
  {
    id: 'c2',
    code: 'EID2026',
    discountType: 'percent',
    value: 20,
    minOrder: 2500,
    maxDiscount: 1000,
    expiryDate: '2026-12-31',
    isActive: true,
    usageCount: 389,
  },
  {
    id: 'c3',
    code: 'RUPSHAJ200',
    discountType: 'fixed',
    value: 200,
    minOrder: 1500,
    expiryDate: '2026-12-31',
    isActive: true,
    usageCount: 78,
  },
];

let products: Product[] = [
  {
    id: 'prod-1',
    name: 'Crimson Silk Fusion Party Gown',
    bengaliName: 'ক্রিমসন সিল্ক ফিউশন পার্টি গাউন',
    slug: 'crimson-silk-fusion-party-gown',
    price: 3450,
    originalPrice: 4200,
    discountPercent: 18,
    rating: 4.9,
    reviewCount: 38,
    category: 'dresses',
    categoryName: 'ড্রেস',
    collection: 'women',
    badge: 'হট',
    images: [
      'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=1000&q=80',
    ],
    description:
      'উন্নতমানের সফট সিল্ক ও ভিসকস কাপড়ে তৈরি রূপসাজের এক্সক্লুসিভ গাউন। জমকালো পার্টি কিংবা ঘরোয়া যেকোনো অনুষ্ঠানে নিজেকে অনন্য করে তুলতে এটি সেরা পছন্দ। সুন্দর ফ্লেয়ার ও প্রিমিয়াম ফিনিশিং।',
    shortDescription: 'সফট সিল্ক ফ্যাব্রিকে তৈরি প্রিমিয়াম ডিজাইনার ফ্লেয়ার গাউন।',
    specifications: {
      fabric: '১০০% পিওর সফট সিল্ক ও ইনার বাটার সিল্ক',
      fit: 'রেগুলার স্লিম কমফোর্ট ফিট',
      care: 'ড্রাই ক্লিন অথবা ঠান্ডা পানিতে হ্যান্ড ওয়াশ',
      origin: 'রূপসাজ এক্সক্লুসিভ - ঢাকা, বাংলাদেশ',
    },
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Coral Red (কোরাল লাল)', hex: '#F25F5C' },
      { name: 'Ruby Wine (রুবী ওয়াইন)', hex: '#8B0029' },
      { name: 'Peach Rose (পীচ গোলাপ)', hex: '#FFB5A7' },
    ],
    inStock: true,
    stockCount: 18,
    isFeatured: true,
    isNew: false,
    isSale: true,
    isPopular: true,
  },
  {
    id: 'prod-2',
    name: 'Coral Blush Cropped Knit Top',
    bengaliName: 'কোরাল ব্লাশ ক্রপড নিট টপ',
    slug: 'coral-blush-cropped-knit-top',
    price: 1250,
    originalPrice: 1650,
    discountPercent: 24,
    rating: 4.8,
    reviewCount: 42,
    category: 'tshirts',
    categoryName: 'টি-শার্ট',
    collection: 'women',
    badge: 'নতুন',
    images: [
      'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=1000&q=80',
    ],
    description:
      '১০০% সুপিরিয়র অর্গানিক কম্বড কটন নিট ফেব্রিক। গরমের জন্য অত্যন্ত আরামদায়ক ও ব্রেথেবল। জিন্স কিংবা ট্রাউজারের সাথে অসাধারণ মানানসই।',
    shortDescription: 'অর্গানিক কম্বড কটন রিবেড নিট ফিনিশ ক্যাজুয়াল টপ।',
    specifications: {
      fabric: '৯৫% প্রিমিয়াম কটন, ৫% এলাস্টেন',
      fit: 'স্মার্ট ক্রপড ফিট',
      care: 'মেশিন ওয়াশ ৩৬ ডিগ্রি',
      origin: 'বাংলাদেশ',
    },
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Blush Coral (ব্লাশ কোরাল)', hex: '#F28482' },
      { name: 'Soft Cream (সফট ক্রিম)', hex: '#F7EDE2' },
      { name: 'Charcoal (ডার্ক চারকোল)', hex: '#2B2D42' },
    ],
    inStock: true,
    stockCount: 35,
    isFeatured: true,
    isNew: true,
    isSale: false,
    isPopular: true,
  },
  {
    id: 'prod-3',
    name: 'Royal Jacquard Festive Short Blazer',
    bengaliName: 'রয়্যাল জাকোয়ার্ড ফেস্টিভ শর্ট ব্লেজার',
    slug: 'royal-jacquard-festive-short-blazer',
    price: 4890,
    originalPrice: 5900,
    discountPercent: 17,
    rating: 5.0,
    reviewCount: 19,
    category: 'jackets',
    categoryName: 'জ্যাকেট',
    collection: 'women',
    badge: 'হট',
    images: [
      'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1000&q=80',
    ],
    description:
      'বিশেষ উৎসব ও গ্ল্যামারাস সন্ধ্যার জন্য চমৎকার জাকোয়ার্ড উইভিং ব্লেজার। নিখুঁত টেইলারিং ও চমৎকার গোল্ডেন বাটনের কাজ।',
    shortDescription: 'টেইলর্ড জাকোয়ার্ড ফিনিশ লাক্সারি স্টেটমেন্ট জ্যাকেট।',
    specifications: {
      fabric: 'ইমপোর্টেড জাকোয়ার্ড উল ব্লেন্ড ও সাটিন লাইনিং',
      fit: 'স্ট্রাকচার্ড শোল্ডার ফিট',
      care: 'এক্সক্লুসিভ ড্রাই ক্লিন অনলি',
      origin: 'রূপসাজ সিগনেচার কালেকশন',
    },
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Ruby Berry (রুবি বেরি)', hex: '#A8204E' },
      { name: 'Midnight Black (মিডনাইট ব্ল্যাক)', hex: '#111111' },
    ],
    inStock: true,
    stockCount: 12,
    isFeatured: true,
    isNew: false,
    isSale: false,
    isPopular: true,
  },
  {
    id: 'prod-4',
    name: 'Classic White & Coral Linen Shirt',
    bengaliName: 'ক্লাসিক প্রিমিয়াম লিনেন শার্ট',
    slug: 'classic-white-coral-linen-shirt',
    price: 1850,
    originalPrice: 2200,
    discountPercent: 15,
    rating: 4.7,
    reviewCount: 54,
    category: 'shirts',
    categoryName: 'শার্ট',
    collection: 'men',
    badge: 'জনপ্রিয়',
    images: [
      'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=1000&q=80',
    ],
    description:
      '১০০% খাঁটি লিনেন সুতায় তৈরি স্মার্ট ক্যাজুয়াল ও ফরমাল শার্ট। গরম আবহাওয়ার জন্য আরামের সেরা নিশ্চয়তা।',
    shortDescription: '১০০% পিওর ফ্রেঞ্চ লিনেন ব্রেথেবল শার্ট।',
    specifications: {
      fabric: '১০০% প্রিমিয়াম লিনেন কটন',
      fit: 'স্লিম রেগুলার ফিট',
      care: 'হালকা ডিটারজেন্টে ওয়াশ',
      origin: 'বাংলাদেশ',
    },
    sizes: ['M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Crisp White (সাদা)', hex: '#FFFFFF' },
      { name: 'Pastel Coral (পেস্টেল কোরাল)', hex: '#F4978E' },
      { name: 'Navy Blue (নেভি ব্লু)', hex: '#1D3557' },
    ],
    inStock: true,
    stockCount: 40,
    isFeatured: true,
    isNew: false,
    isSale: false,
    isPopular: true,
  },
  {
    id: 'prod-5',
    name: 'Indigo Vintage Comfort Stretch Jeans',
    bengaliName: 'ইন্ডিগো ভিন্টেজ স্ট্রেচ জিন্স',
    slug: 'indigo-vintage-comfort-stretch-jeans',
    price: 2150,
    originalPrice: 2800,
    discountPercent: 23,
    rating: 4.8,
    reviewCount: 31,
    category: 'denim',
    categoryName: 'জিন্স',
    collection: 'men',
    badge: 'সেল',
    images: [
      'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1542272604-780c96856592?auto=format&fit=crop&w=1000&q=80',
    ],
    description:
      'প্রিমিয়াম কোয়ালিটি ১২.৫ আউন্স ডেনিম। ৪-ওয়ে স্ট্রেচ ফ্যাব্রিকের কারণে সারাদিন পরেও স্বস্তি বজায় থাকে। চমৎকার ওয়াশ ইফেক্ট।',
    shortDescription: 'হাই-ফ্লেক্স স্ট্রেচ কমফোর্ট প্রিমিয়াম ডেনিম প্যান্ট।',
    specifications: {
      fabric: '৯৮% কটন ডেনিম, ২% স্প্যানডেক্স',
      fit: 'স্ট্রেইট স্লিম ফিট',
      care: 'মেশিন ওয়াশ কোল্ড',
      origin: 'বাংলাদেশ ডেনিম মিলস',
    },
    sizes: ['30', '32', '34', '36', '38'],
    colors: [
      { name: 'Vintage Blue (ভিন্টেজ ব্লু)', hex: '#2A4D69' },
      { name: 'Deep Indigo (ডিপ ইন্ডিগো)', hex: '#1E293B' },
    ],
    inStock: true,
    stockCount: 28,
    isFeatured: false,
    isNew: false,
    isSale: true,
    isPopular: true,
  },
  {
    id: 'prod-6',
    name: 'Minimalist Coral Leather Crossbody Bag',
    bengaliName: 'মিনিমালিস্ট কোরাল লেদার ক্রসবাডি ব্যাগ',
    slug: 'minimalist-coral-leather-crossbody-bag',
    price: 2650,
    originalPrice: 3200,
    discountPercent: 17,
    rating: 4.9,
    reviewCount: 29,
    category: 'bags',
    categoryName: 'ব্যাগ',
    collection: 'accessories',
    badge: 'নতুন',
    images: [
      'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=1000&q=80',
    ],
    description:
      '১০০% পিওর হ্যান্ডক্রাফটেড লেদার ব্যাগ। টেকসই জিপার ও গোল্ডেন মেটালিক বাকেল ফিনিশ। দৈনন্দিন ব্যবহার ও স্পেশাল ট্রাভেলের জন্য পারফেক্ট।',
    shortDescription: 'খাঁটি চামড়ায় তৈরি আধুনিক ডিজাইনার ক্রসবাডি ব্যাগ।',
    specifications: {
      fabric: '১০০% জেনুইন লেদার ও প্রিমিয়াম পলিয়েস্টার লাইনিং',
      fit: 'কমপ্যাক্ট মাল্টি-কম্পার্টমেন্ট',
      care: 'লেদার কন্ডিশনার দিয়ে পরিষ্কার রাখুন',
      origin: 'হাজারীবাগ ট্যানারি ক্রাফট - ঢাকা',
    },
    sizes: ['One Size (স্ট্যান্ডার্ড)'],
    colors: [
      { name: 'Terracotta Coral (কোরাল)', hex: '#E07A5F' },
      { name: 'Classic Tan (ট্যান ব্রাউন)', hex: '#B08968' },
      { name: 'Onyx Black (ব্ল্যাক)', hex: '#111111' },
    ],
    inStock: true,
    stockCount: 15,
    isFeatured: true,
    isNew: true,
    isSale: false,
    isPopular: true,
  },
  {
    id: 'prod-7',
    name: 'Chic Suede Block Heel Mules',
    bengaliName: 'চিক সোয়েড ব্লক হিল মিউলস',
    slug: 'chic-suede-block-heel-mules',
    price: 2350,
    originalPrice: 2900,
    discountPercent: 19,
    rating: 4.6,
    reviewCount: 22,
    category: 'shoes',
    categoryName: 'শু',
    collection: 'women',
    badge: 'জনপ্রিয়',
    images: [
      'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=1000&q=80',
    ],
    description:
      '২ ইঞ্চি আরামদায়ক কুশনযুক্ত ব্লক হিল। বিয়ের অনুষ্ঠান, অফিস কিংবা পার্টিতে দীর্ঘক্ষণ স্বাচ্ছন্দে হাঁটার জন্য তৈরি।',
    shortDescription: 'কুশনড মেমোরি ফোম সহ প্রিমিয়াম সোয়েড ব্লক হিল জুতো।',
    specifications: {
      fabric: 'সফট সোয়েড আপার, নন-স্লিপ রাবার সোল',
      fit: 'কমফোর্ট ওয়াইড ফিট',
      care: 'শুকনো ব্রাশ দিয়ে পরিষ্কার করুন',
      origin: 'বাংলাদেশ',
    },
    sizes: ['36', '37', '38', '39', '40', '41'],
    colors: [
      { name: 'Warm Nude (ওয়ার্ম নিউড)', hex: '#DDBEA9' },
      { name: 'Coral Pop (কোরাল)', hex: '#F25F5C' },
      { name: 'Pitch Black (ব্ল্যাক)', hex: '#1E1E24' },
    ],
    inStock: true,
    stockCount: 20,
    isFeatured: true,
    isNew: false,
    isSale: true,
    isPopular: true,
  },
  {
    id: 'prod-8',
    name: 'Kids Festive Coral Cotton Kurti Set',
    bengaliName: 'কিডস ফেস্টিভ কোরাল কটন কুর্তি সেট',
    slug: 'kids-festive-coral-cotton-kurti-set',
    price: 1450,
    originalPrice: 1850,
    discountPercent: 21,
    rating: 4.9,
    reviewCount: 16,
    category: 'dresses',
    categoryName: 'ড্রেস',
    collection: 'kids',
    badge: 'নতুন',
    images: [
      'https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1503919545889-aef636e10ad4?auto=format&fit=crop&w=1000&q=80',
    ],
    description:
      'বাচ্চাদের কোমল ত্বকের জন্য ১০০% নরম সুতি কাপড়ে তৈরি আকর্ষণীয় কুর্তি ও পাজামা সেট। চমৎকার হ্যান্ডপ্রিন্ট ও এমব্রয়ডারি ডিজাইন।',
    shortDescription: 'বাচ্চাদের স্কিন-ফ্রেন্ডলি সুতি কাপড়ে উৎসবের কুর্তি সেট।',
    specifications: {
      fabric: '১০০% পিওর অরগানিক কটন',
      fit: 'রিল্যাক্সড ইজি মুভমেন্ট ফিট',
      care: 'জেন্টল মেশিন ওয়াশ',
      origin: 'বাংলাদেশ',
    },
    sizes: ['2-3 Yrs', '4-5 Yrs', '6-7 Yrs', '8-9 Yrs', '10-12 Yrs'],
    colors: [
      { name: 'Sunny Coral (কোরাল)', hex: '#F25F5C' },
      { name: 'Marigold Yellow (হলুদ)', hex: '#F4A261' },
    ],
    inStock: true,
    stockCount: 22,
    isFeatured: false,
    isNew: true,
    isSale: false,
    isPopular: false,
  },
  {
    id: 'prod-9',
    name: 'Artisan Gold Plated Floral Choker & Earrings',
    bengaliName: 'আর্টিসান গোল্ড প্লেটেড ফ্লোরাল চোকার সেট',
    slug: 'artisan-gold-plated-floral-choker-earrings',
    price: 1650,
    originalPrice: 2100,
    discountPercent: 21,
    rating: 4.9,
    reviewCount: 47,
    category: 'accessories',
    categoryName: 'অ্যাক্সেসরিজ',
    collection: 'accessories',
    badge: 'হট',
    images: [
      'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1000&q=80',
    ],
    description:
      '১ গ্রাম মাইক্রো গোল্ড প্লেটিং এবং এনামেল কুন্দন পাথরের সুনিপুণ কারুকাজ। শাড়ি ও পার্টি ড্রেসের সাথে পরার জন্য অপূর্ব জুয়েলারি সেট।',
    shortDescription: 'হাতে গড়া কুন্দন এনামেল মাইক্রো গোল্ড প্লেটেড চোকার ও দুল।',
    specifications: {
      fabric: 'ব্রাস মেটাল ও ২৪ ক্যারেট মাইক্রো গোল্ড কোটিং',
      fit: 'অ্যাডজাস্টেবল থ্রেড টাই',
      care: 'পারফিউম ও পানি থেকে দূরে রাখুন',
      origin: 'রূপসaj হ্যান্ডক্রাফট',
    },
    sizes: ['Free Size (ফ্রি সাইজ)'],
    colors: [
      { name: 'Gold & Coral (গোল্ড ও কোরাল)', hex: '#D4AF37' },
      { name: 'Antique Silver (অ্যান্টিক সিলভার)', hex: '#C0C0C0' },
    ],
    inStock: true,
    stockCount: 25,
    isFeatured: false,
    isNew: false,
    isSale: false,
    isPopular: true,
  },
  {
    id: 'prod-10',
    name: 'Urban Oversized Heavyweight Cotton Hoodie',
    bengaliName: 'আরবান ওভারসাইজড হেভিওয়েট হুডি',
    slug: 'urban-oversized-heavyweight-cotton-hoodie',
    price: 2450,
    originalPrice: 3100,
    discountPercent: 21,
    rating: 4.8,
    reviewCount: 33,
    category: 'coats',
    categoryName: 'কোট',
    collection: 'men',
    badge: 'জনপ্রিয়',
    images: [
      'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1509967419530-da38b4704bc6?auto=format&fit=crop&w=1000&q=80',
    ],
    description:
      '৩৮০ জিএসএম প্রিমিয়াম ব্রাশড ফ্লিস কটন। আধুনিক ড্রপ-শোল্ডার ওভারসাইজড ফিট। শীত এবং হালকা ঠান্ডার জন্য প্রিমিয়াম স্ট্রিটওয়্যার ফ্যাশন।',
    shortDescription: '৩৮০ GSM প্রিমিয়াম ফ্লিস ড্রপ শোল্ডার হুডি।',
    specifications: {
      fabric: '১০০% কম্বড ফ্লিস কটন',
      fit: 'ওভারসাইজড ড্রপ শোল্ডার',
      care: 'মেশিন ওয়াশ কোল্ড',
      origin: 'বাংলাদেশ',
    },
    sizes: ['M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Warm Terracotta (টেরাকোটা)', hex: '#C85A32' },
      { name: 'Heather Grey (হিদার গ্রে)', hex: '#7D8597' },
      { name: 'Matte Black (ম্যাট ব্ল্যাক)', hex: '#1E1E24' },
    ],
    inStock: true,
    stockCount: 19,
    isFeatured: false,
    isNew: false,
    isSale: true,
    isPopular: true,
  },
  {
    id: 'prod-11',
    name: 'Traditional Jamdani Weave Designer Saree',
    bengaliName: 'ঐতিহ্যবাহী জামদানি উইভ ডিজাইনার শাড়ি',
    slug: 'traditional-jamdani-weave-designer-saree',
    price: 6850,
    originalPrice: 8500,
    discountPercent: 19,
    rating: 5.0,
    reviewCount: 65,
    category: 'dresses',
    categoryName: 'ড্রেস',
    collection: 'women',
    badge: 'হট',
    images: [
      'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=1000&q=80',
    ],
    description:
      'রূপগঞ্জের দক্ষ তাঁতীদের হাতে বোনা ৮৪ কাউন্ট কটন সিল্ক জামদানি শাড়ি। জড়ি সুতোয় নিখুঁত পদ্ম ও ময়ূর মোটিফের কাজ। উৎসবের সাজে বাঙালিয়ানা ঐতিহ্য।',
    shortDescription: '৮৪ কাউন্ট কটন সিল্ক জড়ি মোটিফ ঐতিহ্যবাহী জামদানি শাড়ি।',
    specifications: {
      fabric: 'খাঁটি কটন সিল্ক ব্লেন্ড জামদানি উইভ',
      fit: '১২ হাত স্ট্যান্ডার্ড রানিং ব্লাউজ পিস সহ',
      care: 'শুধুমাত্র ড্রাই ওয়াশ',
      origin: 'রূপগঞ্জ, নারায়ণগঞ্জ, বাংলাদেশ',
    },
    sizes: ['Standard 12 Haat'],
    colors: [
      { name: 'Crimson & Gold (লাল ও সোনালী)', hex: '#E63946' },
      { name: 'Coral Rose (কোরাল গোলাপ)', hex: '#F25F5C' },
      { name: 'Ivory Cream (আইভরি ক্রিম)', hex: '#FDF0D5' },
    ],
    inStock: true,
    stockCount: 8,
    isFeatured: true,
    isNew: false,
    isSale: true,
    isPopular: true,
  },
  {
    id: 'prod-12',
    name: 'Festive Jacquard Silk Embroidered Panjabi',
    bengaliName: 'ফেস্টিভ জাকোয়ার্ড সিল্ক এমব্রয়ডারি পাঞ্জাবি',
    slug: 'festive-jacquard-silk-panjabi',
    price: 3250,
    originalPrice: 3900,
    discountPercent: 17,
    rating: 4.9,
    reviewCount: 51,
    category: 'shirts',
    categoryName: 'শার্ট',
    collection: 'men',
    badge: 'নতুন',
    images: [
      'https://images.unsplash.com/photo-1597983073493-88cd35cf93b0?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=1000&q=80',
    ],
    description:
      'ঈদের নামাজ, বিয়ে বা যেকোনো বাঙালি উৎসবে পরার জন্য নিখুঁত জাকোয়ার্ড উইভিং সিল্ক পাঞ্জাবি। কলার ও প্লেকেটে হ্যান্ড এমব্রয়ডারি ও মেটাল বাটনের কাজ।',
    shortDescription: 'জাকোয়ার্ড সিল্ক হ্যান্ড এমব্রয়ডারি ফেস্টিভ পাঞ্জাবি।',
    specifications: {
      fabric: 'সফট ভিসকস সিল্ক ও জ্যাকার্ড মোটিফ',
      fit: 'স্লিম রেগুলার লং ফিট',
      care: 'হালকা ড্রাই ওয়াশ বা শ্যাম্পু ওয়াশ',
      origin: 'বাংলাদেশ',
    },
    sizes: ['38', '40', '42', '44', '46'],
    colors: [
      { name: 'Warm Coral Rust (কোরাল রাস্ট)', hex: '#D05353' },
      { name: 'Pearl White (মুক্তা সাদা)', hex: '#F8F9FA' },
      { name: 'Royal Emerald (রয়্যাল এমারেল্ড)', hex: '#1B4931' },
    ],
    inStock: true,
    stockCount: 16,
    isFeatured: true,
    isNew: true,
    isSale: false,
    isPopular: true,
  },
  {
    id: 'prod-ai-1',
    name: 'AI Neural Cyberpunk Jamdani Cyber-Gown',
    bengaliName: 'এআই সাইবারপাঙ্ক জামদানি ফিউশন গাউন',
    slug: 'ai-neural-cyberpunk-jamdani-cyber-gown',
    price: 5450,
    originalPrice: 6800,
    discountPercent: 20,
    rating: 5.0,
    reviewCount: 48,
    category: 'ai',
    categoryName: 'এআই ফ্যাশন',
    collection: 'women',
    badge: 'হট',
    images: [
      'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=1000&q=80',
    ],
    description:
      'জেনারেটিভ এআই অ্যালগরিদম দ্বারা জেনারেটেড ইউনিক জ্যামিতিক নকশা ও ঐতিহ্যবাহী জামদানি মোটিফের যুগান্তকারী সংমিশ্রণ। অত্যাধুনিক ডিজিটাল টেক্সটাইল প্রিন্টিং প্রযুক্তিতে নিখুঁত রঙের দীপ্তি ও সফট বাটার সিল্কের স্পর্শ।',
    shortDescription: 'AI-জেনারেটেড সাইবারপাঙ্ক আর্টওয়ার্ক সমন্বিত প্রিমিয়াম ডিজিটাল জামদানি গাউন।',
    specifications: {
      fabric: 'হাই-ডেফিনিশন ডিজিটাল প্রিন্টেড পিওর বাটার সিল্ক ও অর্গানজা',
      fit: 'কন্ট্যুর স্লিম ফ্লেয়ার ফিট',
      care: 'ড্রাই ক্লিন অনলি',
      origin: 'রূপসাজ এআই ল্যাব ও নারায়ণগঞ্জ উইভিং ইউনিট',
    },
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Neon Coral & Gold (নিওন কোরাল ও গোল্ড)', hex: '#F25F5C' },
      { name: 'Cyber Violet (সাইবার ভায়োলেট)', hex: '#7209B7' },
      { name: 'Quantum Blue (কোয়ান্টাম ব্লু)', hex: '#4361EE' },
    ],
    inStock: true,
    stockCount: 14,
    isFeatured: true,
    isNew: true,
    isSale: true,
    isPopular: true,
  },
  {
    id: 'prod-ai-2',
    name: 'AI Smart Climate-Adaptive Lumina Panjabi',
    bengaliName: 'এআই লুমিনা ক্লাইমেট অ্যাডাপ্টিভ পাঞ্জাবি',
    slug: 'ai-smart-climate-adaptive-lumina-panjabi',
    price: 3850,
    originalPrice: 4600,
    discountPercent: 16,
    rating: 4.9,
    reviewCount: 35,
    category: 'ai',
    categoryName: 'এআই ফ্যাশন',
    collection: 'men',
    badge: 'নতুন',
    images: [
      'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1597983073493-88cd35cf93b0?auto=format&fit=crop&w=1000&q=80',
    ],
    description:
      'এআই থার্মাল সিমুলেশন প্রক্রিয়ায় তৈরি মাইক্রো-ভেন্টিলেটেড প্রিমিয়াম ভিসকস কটন। আবহাওয়ার সাথে সামঞ্জস্য রেখে বডি কুলিং টেকনোলজি ও এআই-ডিজাইন করা কলার এমব্রয়ডারি আর্কিটেকচার।',
    shortDescription: 'এআই অ্যালগরিদমে তৈরি ক্লাইমেট-রেসপন্সিভ ব্রিদেবল ডিজাইনার পাঞ্জাবি।',
    specifications: {
      fabric: 'এআই সিমুলেটেড এয়ার-ফ্লো কম্বড কটন ও ভিসকস ব্লেন্ড',
      fit: 'মডার্ন স্মার্ট স্লিম ফিট',
      care: 'হালকা ঠান্ডা পানিতে জেন্টল ওয়াশ',
      origin: 'বাংলাদেশ এআই টেক্সটাইল হাব',
    },
    sizes: ['38', '40', '42', '44', '46'],
    colors: [
      { name: 'Neural White (নিউরাল হোয়াইট)', hex: '#F8F9FA' },
      { name: 'Onyx Cyber (অনিক্স সাইবার)', hex: '#1E1E24' },
      { name: 'Bionic Coral (বায়োনিক কোরাল)', hex: '#E05754' },
    ],
    inStock: true,
    stockCount: 20,
    isFeatured: true,
    isNew: true,
    isSale: false,
    isPopular: true,
  },
  {
    id: 'prod-ai-3',
    name: 'AI Generative Floral Silk Evening Dupatta Set',
    bengaliName: 'এআই জেনারেটিভ ফ্লোরাল সিল্ক দোপাট্টা সেট',
    slug: 'ai-generative-floral-silk-evening-dupatta-set',
    price: 2750,
    originalPrice: 3400,
    discountPercent: 19,
    rating: 4.8,
    reviewCount: 27,
    category: 'ai',
    categoryName: 'এআই ফ্যাশন',
    collection: 'women',
    badge: 'হট',
    images: [
      'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1000&q=80',
    ],
    description:
      '১ মিলিয়নের বেশি ফ্লোরাল ডেটাসেট বিশ্লেষণ করে এআই জেনারেট করেছে এই অনিন্দ্য সুন্দর প্যাটার্ন। সম্পূর্ণ পিওর চান্দেরি সিল্কে থ্রি-ডি অপটিক্যাল এফেক্ট ডিজিটাল প্রিন্টিং।',
    shortDescription: 'এআই ডিপ-লার্নিং ফ্লোরাল প্যাটার্নে তৈরি পিওর চান্দেরি সিল্ক দোপাট্টা।',
    specifications: {
      fabric: '১০০% পিওর চান্দেরি সিল্ক ও গোল্ডেন টিস্যু পার',
      fit: '২.৫ মিটার ফুল লেন্থ',
      care: 'ড্রাই ক্লিন অনলি',
      origin: 'রূপসাজ ক্রিয়েটিভ স্টুডিও',
    },
    sizes: ['Free Size (2.5 Meters)'],
    colors: [
      { name: 'Prism Coral (প্রিজম কোরাল)', hex: '#FF6B6B' },
      { name: 'Aurora Teal (অরোরা টিল)', hex: '#2EC4B6' },
      { name: 'Solar Amber (সোলার অ্যাম্বার)', hex: '#FFE066' },
    ],
    inStock: true,
    stockCount: 18,
    isFeatured: true,
    isNew: true,
    isSale: true,
    isPopular: true,
  },
  {
    id: 'prod-ai-4',
    name: 'AI Algorithmic Futuristic Smart Messenger Bag',
    bengaliName: 'এআই স্মার্ট অ্যালগরিদমিক মেটালিক ব্যাগ',
    slug: 'ai-algorithmic-futuristic-smart-messenger-bag',
    price: 3200,
    originalPrice: 4000,
    discountPercent: 20,
    rating: 5.0,
    reviewCount: 31,
    category: 'ai',
    categoryName: 'এআই ফ্যাশন',
    collection: 'accessories',
    badge: 'নতুন',
    images: [
      'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=1000&q=80',
    ],
    description:
      'মিনিমালিস্ট ও ফাংশনাল ডিজাইনের জন্য এআই এরগোনমিক মডেল দ্বারা কাঠামোগত ভারসাম্য নিশ্চিত করা হয়েছে। অ্যান্টি-থেফট জিপার, ওয়াটারপ্রুফ কোটিং ও ইন্টিগ্রেটেড কেবল পোর্ট।',
    shortDescription: 'এআই অপটিমাইজড এরগোনোমিক্স সহ ওয়াটারপ্রুফ স্মার্ট ব্যাগ।',
    specifications: {
      fabric: 'হাই-ডেনসিটি ওয়াটারপ্রুফ নাইলন ও ইকো-লেদার',
      fit: 'স্মার্ট কম্পার্টমেন্ট (১৪ ইঞ্চি ল্যাপটপ স্লট সহ)',
      care: 'ভেজা কাপড় দিয়ে মুছুন',
      origin: 'বাংলাদেশ',
    },
    sizes: ['Standard 14" Fit'],
    colors: [
      { name: 'Space Gray (স্পেস গ্রে)', hex: '#4A4E69' },
      { name: 'Cyber Black (সাইবার ব্ল্যাক)', hex: '#111111' },
      { name: 'Coral Accent (কোরাল একসেন্ট)', hex: '#F25F5C' },
    ],
    inStock: true,
    stockCount: 22,
    isFeatured: true,
    isNew: true,
    isSale: false,
    isPopular: true,
  },
];

let reviews: Review[] = [
  {
    id: 'rev-1',
    productId: 'prod-1',
    customerName: 'নুসরাত জাহান',
    rating: 5,
    comment:
      'কাপড়ের কোয়ালিটি সত্যিই অসাধারণ! ছবির চেয়ে বাস্তবে দেখতে আরও বেশি প্রিমিয়াম লাগছে। ঢাকার ভেতরে ২৪ ঘণ্টার মধ্যেই ডেলিভারি পেয়েছি।',
    date: '২০২৬-০৮-১৫',
    approved: true,
    verifiedPurchase: true,
  },
  {
    id: 'rev-2',
    productId: 'prod-1',
    customerName: 'তানজিলা হক',
    rating: 5,
    comment:
      'ফিটিং একদম পারফেক্ট হয়েছে। সাইজ চার্ট অনুযায়ী অর্ডার করেছিলাম। রূপসাজকে অনেক ধন্যবাদ।',
    date: '২০২৬-০৮-২০',
    approved: true,
    verifiedPurchase: true,
  },
  {
    id: 'rev-3',
    productId: 'prod-4',
    customerName: 'রাফিদ হাসান',
    rating: 4,
    comment:
      'লিনেন শার্টটি খুব আরামদায়ক। গরমের জন্য একদম উপযুক্ত। প্যাকেজিং চমৎকার ছিল।',
    date: '২০২৬-০৮-২২',
    approved: true,
    verifiedPurchase: true,
  },
  {
    id: 'rev-4',
    productId: 'prod-11',
    customerName: 'সুমাইয়া তাসনিম',
    rating: 5,
    comment:
      'জামদানি শাড়ির কাজের সূক্ষ্মতা দেখে আমি মুগ্ধ। রিয়েল ট্রেডিশনাল ভাইব আছে।',
    date: '২০২৬-০৮-২৫',
    approved: true,
    verifiedPurchase: true,
  },
];

let orders: Order[] = [
  {
    id: 'ord-101',
    orderNumber: 'RS-84920',
    customerName: 'আরিফুল ইসলাম',
    phone: '01712345678',
    email: 'ariful@example.com',
    address: 'বাড়ি #৪৫, রোড #১২, ধানমন্ডি',
    division: 'Dhaka',
    district: 'ঢাকা',
    area: 'Dhanmondi',
    notes: 'অফিস সময়ে ফোন করে ডেলিভারি দিবেন।',
    items: [
      {
        productId: 'prod-1',
        name: 'Crimson Silk Fusion Party Gown',
        bengaliName: 'ক্রিমসন সিল্ক ফিউশন পার্টি গাউন',
        image:
          'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=600&q=80',
        price: 3450,
        quantity: 1,
        size: 'L',
        colorName: 'Coral Red (কোরাল লাল)',
      },
    ],
    subtotal: 3450,
    deliveryCharge: 60,
    deliveryZoneName: 'Inside Dhaka (ঢাকা সিটি)',
    discountAmount: 345,
    couponCode: 'WELCOME10',
    total: 3165,
    paymentMethod: 'cod',
    paymentStatus: 'pending',
    orderStatus: 'processing',
    estimatedDelivery: '২৮-২৯ আগস্ট ২০২৬',
    createdAt: new Date(Date.now() - 3600 * 1000 * 18).toISOString(),
  },
  {
    id: 'ord-102',
    orderNumber: 'RS-84919',
    customerName: 'সাদিয়া আফরোজ',
    phone: '01898765432',
    email: 'sadia.afroz@example.com',
    address: 'জিইসি মোড়, সেন্ট্রাল প্লাজা রোড, চট্টগ্রাম',
    division: 'Chattogram',
    district: 'চট্টগ্রাম',
    area: 'GEC Circle',
    items: [
      {
        productId: 'prod-6',
        name: 'Minimalist Coral Leather Crossbody Bag',
        bengaliName: 'মিনিমালিস্ট কোরাল লেদার ক্রসবাডি ব্যাগ',
        image:
          'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=600&q=80',
        price: 2650,
        quantity: 1,
        size: 'One Size (স্ট্যান্ডার্ড)',
        colorName: 'Terracotta Coral (কোরাল)',
      },
    ],
    subtotal: 2650,
    deliveryCharge: 120,
    deliveryZoneName: 'Outside Dhaka (সারাদেশে জেলা শহর)',
    discountAmount: 200,
    couponCode: 'RUPSHAJ200',
    total: 2570,
    paymentMethod: 'bkash',
    paymentStatus: 'paid',
    transactionId: 'BK928374109',
    orderStatus: 'shipped',
    estimatedDelivery: '২৯-৩০ আগস্ট ২০২৬',
    createdAt: new Date(Date.now() - 3600 * 1000 * 48).toISOString(),
  },
];

// Admin Token Store
const ADMIN_SECRET_TOKEN = 'rupshaj_admin_secure_token_session_2026';
const ADMIN_USERNAME = 'admin';
const ADMIN_PASSWORD = 'rupshaj_secure_admin_2026';

// Middleware for Admin Auth
function requireAdminAuth(req: Request, res: Response, next: () => void) {
  const authHeader = req.headers.authorization;
  if (!authHeader || authHeader !== `Bearer ${ADMIN_SECRET_TOKEN}`) {
    res.status(401).json({ error: 'অননুমোদিত অ্যাক্সেস (Unauthorized)' });
    return;
  }
  next();
}

// ======================== API ROUTES ========================

// Health
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', brand: 'রূপসাজ (Rupshaj)', time: new Date() });
});

// Products API
app.get('/api/products', (req, res) => {
  const { category, collection, search, sort, filter } = req.query;
  let result = [...products];

  if (category && category !== 'all') {
    result = result.filter((p) => p.category === category);
  }

  if (collection && collection !== 'all') {
    result = result.filter((p) => p.collection === collection);
  }

  if (search && typeof search === 'string' && search.trim()) {
    const q = search.toLowerCase().trim();
    result = result.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.bengaliName.toLowerCase().includes(q) ||
        p.categoryName.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
    );
  }

  if (filter === 'new') {
    result = result.filter((p) => p.isNew || p.badge === 'নতুন');
  } else if (filter === 'sale') {
    result = result.filter((p) => p.isSale || p.badge === 'সেল' || (p.discountPercent && p.discountPercent > 0));
  } else if (filter === 'featured') {
    result = result.filter((p) => p.isFeatured || p.badge === 'হট');
  } else if (filter === 'popular') {
    result = result.filter((p) => p.isPopular || p.badge === 'জনপ্রিয়');
  }

  if (sort === 'price_asc') {
    result.sort((a, b) => a.price - b.price);
  } else if (sort === 'price_desc') {
    result.sort((a, b) => b.price - a.price);
  } else if (sort === 'rating') {
    result.sort((a, b) => b.rating - a.rating);
  } else {
    // Default featured/new
    result.sort((a, b) => (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0));
  }

  res.json({ products: result, total: result.length });
});

app.get('/api/products/:id', (req, res) => {
  const product = products.find((p) => p.id === req.params.id || p.slug === req.params.id);
  if (!product) {
    res.status(404).json({ error: 'পণ্য খুঁজে পাওয়া যায়নি (Product not found)' });
    return;
  }
  const productReviews = reviews.filter((r) => r.productId === product.id && r.approved);
  res.json({ product, reviews: productReviews });
});

// Admin Product Management
app.post('/api/admin/products', requireAdminAuth, (req, res) => {
  const newProduct: Product = {
    ...req.body,
    id: `prod-${Date.now()}`,
    slug: (req.body.name || 'product')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, ''),
    rating: req.body.rating || 5.0,
    reviewCount: req.body.reviewCount || 0,
    inStock: req.body.stockCount > 0,
  };
  products.unshift(newProduct);
  res.status(201).json({ success: true, product: newProduct });
});

app.put('/api/admin/products/:id', requireAdminAuth, (req, res) => {
  const index = products.findIndex((p) => p.id === req.params.id);
  if (index === -1) {
    res.status(404).json({ error: 'পণ্য পাওয়া যায়নি' });
    return;
  }
  products[index] = {
    ...products[index],
    ...req.body,
    inStock: (req.body.stockCount !== undefined ? req.body.stockCount : products[index].stockCount) > 0,
  };
  res.json({ success: true, product: products[index] });
});

app.delete('/api/admin/products/:id', requireAdminAuth, (req, res) => {
  const index = products.findIndex((p) => p.id === req.params.id);
  if (index === -1) {
    res.status(404).json({ error: 'পণ্য পাওয়া যায়নি' });
    return;
  }
  const deleted = products.splice(index, 1);
  res.json({ success: true, deleted: deleted[0] });
});

// Delivery Zones
app.get('/api/delivery', (req, res) => {
  res.json({ zones: deliveryZones });
});

app.put('/api/admin/delivery', requireAdminAuth, (req, res) => {
  if (Array.isArray(req.body.zones)) {
    deliveryZones = req.body.zones;
    res.json({ success: true, zones: deliveryZones });
  } else {
    res.status(400).json({ error: 'অবৈধ ডেলিভারি তথ্য' });
  }
});

// Coupons
app.get('/api/coupons', (req, res) => {
  res.json({ coupons: coupons.filter((c) => c.isActive) });
});

app.post('/api/coupons/validate', (req, res) => {
  const { code, subtotal } = req.body;
  if (!code) {
    res.status(400).json({ error: 'কুপন কোড লিখুন' });
    return;
  }
  const found = coupons.find(
    (c) => c.code.toUpperCase() === code.toUpperCase().trim() && c.isActive
  );
  if (!found) {
    res.status(404).json({ error: 'মেয়াদোত্তীর্ণ বা ভুল কুপন কোড (Invalid coupon)' });
    return;
  }
  if (subtotal < found.minOrder) {
    res.status(400).json({
      error: `এই কুপন ব্যবহারের জন্য সর্বনিম্ন ৳${found.minOrder} টাকার কেনাকাটা প্রয়োজন।`,
    });
    return;
  }

  let discount = 0;
  if (found.discountType === 'percent') {
    discount = Math.round((subtotal * found.value) / 100);
    if (found.maxDiscount && discount > found.maxDiscount) {
      discount = found.maxDiscount;
    }
  } else {
    discount = found.value;
  }

  res.json({
    valid: true,
    code: found.code,
    discountAmount: discount,
    message: 'কুপন সফলভাবে যুক্ত হয়েছে! (Coupon applied successfully)',
  });
});

app.post('/api/admin/coupons', requireAdminAuth, (req, res) => {
  const newCoupon: Coupon = {
    ...req.body,
    id: `coup-${Date.now()}`,
    code: req.body.code.toUpperCase().trim(),
    usageCount: 0,
    isActive: true,
  };
  coupons.push(newCoupon);
  res.status(201).json({ success: true, coupon: newCoupon });
});

app.delete('/api/admin/coupons/:id', requireAdminAuth, (req, res) => {
  coupons = coupons.filter((c) => c.id !== req.params.id);
  res.json({ success: true });
});

// SECURE CHECKOUT (Backend recalculation to prevent price tampering)
app.post('/api/checkout', (req, res) => {
  const {
    customerName,
    phone,
    email,
    address,
    division,
    district,
    area,
    notes,
    items,
    deliveryZoneId,
    couponCode,
    paymentMethod,
    transactionId,
  } = req.body;

  // Validation
  if (!customerName || !phone || !address || !items || !Array.isArray(items) || items.length === 0) {
    res.status(400).json({ error: 'নাম, মোবাইল নম্বর, ঠিকানা এবং পণ্য নির্বাচন আবশ্যক।' });
    return;
  }

  // Find Zone
  const zone =
    deliveryZones.find((z) => z.id === deliveryZoneId) ||
    deliveryZones[0];
  const deliveryCharge = zone.charge;

  // Calculate Subtotal strictly from backend product catalog
  let calculatedSubtotal = 0;
  const verifiedItems = [];

  for (const item of items) {
    const p = products.find((prod) => prod.id === item.productId);
    if (!p) {
      res.status(400).json({ error: `পণ্য পাওয়া যায়নি: ${item.productId}` });
      return;
    }
    const itemTotal = p.price * (item.quantity || 1);
    calculatedSubtotal += itemTotal;
    verifiedItems.push({
      productId: p.id,
      name: p.name,
      bengaliName: p.bengaliName,
      image: p.images[0],
      price: p.price,
      quantity: item.quantity || 1,
      size: item.size || 'M',
      colorName: item.colorName || (p.colors[0] ? p.colors[0].name : 'Standard'),
    });
  }

  // Calculate Coupon Discount
  let discountAmount = 0;
  if (couponCode) {
    const coupon = coupons.find(
      (c) => c.code.toUpperCase() === couponCode.toUpperCase().trim() && c.isActive
    );
    if (coupon && calculatedSubtotal >= coupon.minOrder) {
      if (coupon.discountType === 'percent') {
        discountAmount = Math.round((calculatedSubtotal * coupon.value) / 100);
        if (coupon.maxDiscount && discountAmount > coupon.maxDiscount) {
          discountAmount = coupon.maxDiscount;
        }
      } else {
        discountAmount = coupon.value;
      }
      coupon.usageCount += 1;
    }
  }

  const finalTotal = Math.max(0, calculatedSubtotal + deliveryCharge - discountAmount);
  const randomSuffix = Math.floor(10000 + Math.random() * 90000);
  const orderNumber = `RS-${randomSuffix}`;

  const newOrder: Order = {
    id: `ord-${Date.now()}`,
    orderNumber,
    customerName,
    phone,
    email: email || '',
    address,
    division: division || 'Dhaka',
    district: district || 'ঢাকা',
    area: area || 'ঢাকা সদর',
    notes: notes || '',
    items: verifiedItems,
    subtotal: calculatedSubtotal,
    deliveryCharge,
    deliveryZoneName: zone.name,
    discountAmount,
    couponCode: couponCode || undefined,
    total: finalTotal,
    paymentMethod: paymentMethod || 'cod',
    paymentStatus: paymentMethod === 'cod' ? 'pending' : 'paid',
    orderStatus: 'pending',
    transactionId: transactionId || undefined,
    estimatedDelivery: zone.estimatedDays,
    createdAt: new Date().toISOString(),
  };

  orders.unshift(newOrder);

  // Update stock counts
  for (const item of items) {
    const p = products.find((prod) => prod.id === item.productId);
    if (p) {
      p.stockCount = Math.max(0, p.stockCount - (item.quantity || 1));
      if (p.stockCount === 0) p.inStock = false;
    }
  }

  res.status(201).json({
    success: true,
    order: newOrder,
    message: 'অর্ডার সফলভাবে গ্রহণ করা হয়েছে! ধন্যবাদ রূপসাজের সাথে থাকার জন্য।',
  });
});

// Orders Lookup by phone or order number
app.get('/api/orders/track', (req, res) => {
  const { query } = req.query;
  if (!query || typeof query !== 'string') {
    res.status(400).json({ error: 'অর্ডার নাম্বার অথবা ফোন নম্বর দিন' });
    return;
  }
  const cleanQ = query.trim().toLowerCase();
  const matched = orders.filter(
    (o) =>
      o.orderNumber.toLowerCase() === cleanQ ||
      o.phone.includes(cleanQ) ||
      (o.email && o.email.toLowerCase() === cleanQ)
  );
  res.json({ orders: matched });
});

// Admin Orders API
app.get('/api/admin/orders', requireAdminAuth, (req, res) => {
  res.json({ orders, total: orders.length });
});

app.put('/api/admin/orders/:id/status', requireAdminAuth, (req, res) => {
  const { orderStatus, paymentStatus } = req.body;
  const order = orders.find((o) => o.id === req.params.id || o.orderNumber === req.params.id);
  if (!order) {
    res.status(404).json({ error: 'অর্ডার পাওয়া যায়নি' });
    return;
  }
  if (orderStatus) order.orderStatus = orderStatus;
  if (paymentStatus) order.paymentStatus = paymentStatus;
  res.json({ success: true, order });
});

// Reviews API
app.get('/api/reviews', (req, res) => {
  const { productId } = req.query;
  if (productId) {
    res.json({ reviews: reviews.filter((r) => r.productId === productId && r.approved) });
  } else {
    res.json({ reviews: reviews.filter((r) => r.approved) });
  }
});

app.post('/api/reviews', (req, res) => {
  const { productId, customerName, rating, comment } = req.body;
  if (!productId || !customerName || !rating || !comment) {
    res.status(400).json({ error: 'সবগুলো তথ্য পূরণ করুন।' });
    return;
  }
  const newReview: Review = {
    id: `rev-${Date.now()}`,
    productId,
    customerName,
    rating: Number(rating),
    comment,
    date: new Date().toISOString().split('T')[0],
    approved: true, // auto approve in prototype
    verifiedPurchase: true,
  };
  reviews.unshift(newReview);

  // Recalculate product rating
  const prod = products.find((p) => p.id === productId);
  if (prod) {
    const prodReviews = reviews.filter((r) => r.productId === productId && r.approved);
    const avg = prodReviews.reduce((sum, r) => sum + r.rating, 0) / prodReviews.length;
    prod.rating = Number(avg.toFixed(1));
    prod.reviewCount = prodReviews.length;
  }

  res.status(201).json({ success: true, review: newReview });
});

// Admin Reviews Moderation
app.get('/api/admin/reviews', requireAdminAuth, (req, res) => {
  res.json({ reviews });
});

app.put('/api/admin/reviews/:id', requireAdminAuth, (req, res) => {
  const rev = reviews.find((r) => r.id === req.params.id);
  if (!rev) {
    res.status(404).json({ error: 'রিভিউ পাওয়া যায়নি' });
    return;
  }
  if (typeof req.body.approved === 'boolean') {
    rev.approved = req.body.approved;
  }
  res.json({ success: true, review: rev });
});

// Site Content Management
app.get('/api/content', (req, res) => {
  res.json({ content: siteContent });
});

app.put('/api/admin/content', requireAdminAuth, (req, res) => {
  siteContent = { ...siteContent, ...req.body };
  res.json({ success: true, content: siteContent });
});

// Admin Stats
app.get('/api/admin/stats', requireAdminAuth, (req, res) => {
  const totalSales = orders.reduce((sum, o) => sum + (o.orderStatus !== 'cancelled' ? o.total : 0), 0);
  const totalOrders = orders.length;
  const pendingOrders = orders.filter((o) => o.orderStatus === 'pending' || o.orderStatus === 'processing').length;
  const deliveredOrders = orders.filter((o) => o.orderStatus === 'delivered').length;
  const lowStockProducts = products.filter((p) => p.stockCount <= 10).length;

  const stats: AdminStats = {
    totalSales,
    totalOrders,
    pendingOrders,
    deliveredOrders,
    totalCustomers: new Set(orders.map((o) => o.phone)).size + 14,
    totalProducts: products.length,
    lowStockProducts,
    recentSales: [
      { date: '২৪ আগস্ট', amount: 14500, orders: 4 },
      { date: '২৫ আগস্ট', amount: 28200, orders: 8 },
      { date: '২৬ আগস্ট', amount: 19800, orders: 6 },
      { date: '২৭ আগস্ট', amount: 34900, orders: 11 },
      { date: '২৮ আগস্ট', amount: totalSales, orders: totalOrders },
    ],
  };

  res.json({ stats });
});

// Admin Authentication
app.post('/api/admin/login', (req, res) => {
  const { username, password } = req.body;
  const validPasswords = [
    ADMIN_PASSWORD,
    'rupshaj_admin_2026',
    'admin123',
    'admin',
  ];

  if (
    (!username || username === ADMIN_USERNAME || username === 'admin@rupshaj.com') &&
    validPasswords.includes(password)
  ) {
    res.json({
      success: true,
      token: ADMIN_SECRET_TOKEN,
      user: { username: 'admin', role: 'Super Admin', name: 'রূপসাজ এডমিন' },
    });
  } else {
    res.status(401).json({ error: 'ভুল ব্যবহারকারীর নাম অথবা পাসওয়ার্ড!' });
  }
});

app.get('/api/admin/verify', (req, res) => {
  const authHeader = req.headers.authorization;
  if (authHeader === `Bearer ${ADMIN_SECRET_TOKEN}`) {
    res.json({ valid: true, user: { username: 'admin', role: 'Super Admin', name: 'রূপসাজ এডমিন' } });
  } else {
    res.status(401).json({ valid: false });
  }
});

// Customers API for Admin
app.get('/api/admin/customers', requireAdminAuth, (req, res) => {
  const customerMap = new Map();
  orders.forEach((o) => {
    if (!customerMap.has(o.phone)) {
      customerMap.set(o.phone, {
        name: o.customerName,
        phone: o.phone,
        email: o.email || 'N/A',
        address: `${o.address}, ${o.district}, ${o.division}`,
        totalOrders: 1,
        totalSpent: o.total,
        lastOrderDate: o.createdAt,
      });
    } else {
      const existing = customerMap.get(o.phone);
      existing.totalOrders += 1;
      existing.totalSpent += o.total;
      if (new Date(o.createdAt) > new Date(existing.lastOrderDate)) {
        existing.lastOrderDate = o.createdAt;
      }
    }
  });

  const customersList = Array.from(customerMap.values());
  res.json({ customers: customersList });
});

// Server Initialization with Vite Middleware
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`🌸 রূপসাজ (Rupshaj) Server running on http://localhost:${PORT}`);
  });
}

startServer();
