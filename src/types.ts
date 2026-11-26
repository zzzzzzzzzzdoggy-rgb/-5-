export interface ProductSpecs {
  scientificName: string;
  thaiName: string;
  family?: string; // e.g. Lucanidae, Dynastinae, Cetoniinae
  careLevel?: string;
  origin: string;
  size: string;
  hornCount: number;
  lifespan: string;
  diet: string;
  temperature: string;
  humidity: string;
}

export type BeetleCategory = 
  | 'stag_beetle'      // ด้วงคีม (Stag Beetles)
  | 'horned_beetle'    // ด้วงกว่าง & ด้วงเขา (Rhinoceros & Horned)
  | 'flower_beetle'    // ด้วงดอกไม้ (Flower Beetles)
  | 'display_set'      // เซ็ตพร้อมตู้โชว์
  | 'male_short'       // legacy
  | 'male_long'
  | 'female'
  | 'accessory';

export type AvailabilityStatus =
  | 'in_stock'
  | 'low_stock'
  | 'out_of_stock'
  | 'coming_soon';

export interface Product {
  id: string;
  name: string;
  subname: string;
  category: BeetleCategory;
  price: number;
  originalPrice: number;
  stock: number;
  availabilityStatus?: AvailabilityStatus;
  expectedArrival?: string;
  remainingAlert?: string;
  badge?: string;
  isBestSeller?: boolean;
  description: string;
  longDescription: string;
  image: string;
  galleryImages: string[];
  specs: ProductSpecs;
  inBoxIncludes: string[];
  updatedAt?: string;
}

export interface StoredMedia {
  id: string;
  dataUrl: string;
  mimeType: string;
  width: number;
  height: number;
  size: number;
  productId?: string;
  createdAt: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Order {
  id: string;
  createdAt: string;
  customerName: string;
  customerPhone: string;
  customerAddress: string;
  notes?: string;
  paymentMethod: 'promptpay' | 'credit_card' | 'line';
  items: {
    productId: string;
    name: string;
    price: number;
    quantity: number;
    image: string;
  }[];
  subtotal: number;
  discountAmount: number;
  shippingFee: number;
  totalAmount: number;
  couponCode?: string;
  slipImage?: string;
  status: 'pending_payment' | 'paid_verified' | 'preparing' | 'shipped';
  trackingNumber?: string;
}

export interface Coupon {
  code: string;
  discountType: 'percentage' | 'fixed';
  value: number;
  minSpend: number;
  description: string;
}

export interface ContactInfo {
  phone: string;
  phoneClean: string;
  lineId: string;
  lineUrl: string;
  facebookName: string;
  facebookUrl: string;
  beetlePageName: string;
  beetlePageUrl: string;
  instagramHandle: string;
  instagramUrl: string;
  tiktokHandle: string;
  tiktokUrl: string;
}
