export type CategoryId =
  | 'all'
  | 'dresses'
  | 'tshirts'
  | 'shirts'
  | 'denim'
  | 'jackets'
  | 'coats'
  | 'shoes'
  | 'bags'
  | 'accessories'
  | 'ai';

export type ProductBadge = 'নতুন' | 'হট' | 'সেল' | 'জনপ্রিয়' | null;

export interface ColorOption {
  name: string;
  hex: string;
}

export interface Review {
  id: string;
  productId: string;
  customerName: string;
  rating: number;
  comment: string;
  date: string;
  approved: boolean;
  verifiedPurchase?: boolean;
}

export interface Product {
  id: string;
  name: string;
  bengaliName: string;
  slug: string;
  price: number;
  originalPrice: number;
  discountPercent?: number;
  rating: number;
  reviewCount: number;
  category: CategoryId;
  categoryName: string;
  collection: 'women' | 'men' | 'kids' | 'accessories';
  badge: ProductBadge;
  images: string[];
  description: string;
  shortDescription: string;
  specifications: {
    fabric: string;
    fit: string;
    care: string;
    origin: string;
  };
  sizes: string[];
  colors: ColorOption[];
  inStock: boolean;
  stockCount: number;
  isFeatured?: boolean;
  isNew?: boolean;
  isSale?: boolean;
  isPopular?: boolean;
}

export interface CartItem {
  id: string; // unique item instance id (productId + size + color)
  product: Product;
  selectedSize: string;
  selectedColor: ColorOption;
  quantity: number;
}

export interface WishlistItem {
  productId: string;
  product: Product;
  addedAt: string;
}

export type OrderStatus =
  | 'pending'
  | 'confirmed'
  | 'processing'
  | 'shipped'
  | 'delivered'
  | 'cancelled';

export type PaymentMethod = 'cod' | 'bkash' | 'nagad' | 'rocket' | 'card';
export type PaymentStatus = 'pending' | 'paid' | 'failed';

export interface OrderItemSummary {
  productId: string;
  name: string;
  bengaliName: string;
  image: string;
  price: number;
  quantity: number;
  size: string;
  colorName: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  customerName: string;
  phone: string;
  email?: string;
  address: string;
  division: string;
  district: string;
  area: string;
  notes?: string;
  items: OrderItemSummary[];
  subtotal: number;
  deliveryCharge: number;
  deliveryZoneName: string;
  discountAmount: number;
  couponCode?: string;
  total: number;
  paymentMethod: PaymentMethod;
  paymentStatus: PaymentStatus;
  orderStatus: OrderStatus;
  transactionId?: string;
  estimatedDelivery: string;
  createdAt: string;
}

export interface Coupon {
  id: string;
  code: string;
  discountType: 'percent' | 'fixed';
  value: number; // percentage or fixed BDT
  minOrder: number;
  maxDiscount?: number;
  expiryDate: string;
  isActive: boolean;
  usageCount: number;
}

export interface DeliveryZone {
  id: string;
  name: string;
  nameBn: string;
  charge: number;
  estimatedDays: string;
  isDefault?: boolean;
}

export interface SiteContent {
  heroPromoText: string;
  heroHeadline: string;
  heroHeadlineHighlight: string;
  heroDescription: string;
  heroImageUrl: string;
  announcementText: string;
  phone: string;
  whatsapp: string;
  email: string;
  address: string;
  facebookUrl: string;
  instagramUrl: string;
  tiktokUrl: string;
}

export interface CustomerProfile {
  id: string;
  name: string;
  phone: string;
  email: string;
  address: string;
  division: string;
  district: string;
  savedAddresses?: Array<{
    id: string;
    label: string;
    address: string;
    phone: string;
  }>;
}

export interface AdminStats {
  totalSales: number;
  totalOrders: number;
  pendingOrders: number;
  deliveredOrders: number;
  totalCustomers: number;
  totalProducts: number;
  lowStockProducts: number;
  recentSales: Array<{ date: string; amount: number; orders: number }>;
}
