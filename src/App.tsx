import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { Product, CartItem, Coupon, Order, ContactInfo, AvailabilityStatus } from './types';
import { INITIAL_PRODUCTS, CONTACT_INFO } from './data/products';
import {
  testFirestoreConnection,
  seedFirestoreIfEmpty,
  subscribeToProducts,
  getOrIncrementVisitorCount,
  subscribeToVisitorCount,
} from './lib/firebase';
import {
  getProductAvailability,
  parseBeetleSize,
  getCareDifficulty,
} from './utils/productAvailability';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { TrustBar } from './components/TrustBar';
import { StorySection } from './components/StorySection';
import { ProductCard } from './components/ProductCard';
import { GalleryModal } from './components/GalleryModal';
import { ProductDetailsModal } from './components/ProductDetailsModal';
import { CompareBeetlesModal } from './components/CompareBeetlesModal';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { AdminModal } from './components/AdminModal';
import { AdminPinModal } from './components/AdminPinModal';
import { ShareModal } from './components/ShareModal';
import { FAQSection } from './components/FAQSection';
import { LuckyWheelSection } from './components/LuckyWheelSection';
import { Footer } from './components/Footer';
import { FloatingSpeedDial } from './components/FloatingSpeedDial';
import {
  CheckCircle,
  AlertCircle,
  RefreshCw,
  Search,
  X,
  CheckCircle2,
  Flame,
  Clock,
  XCircle,
  Scale,
  MessageSquare,
  ExternalLink,
} from 'lucide-react';

const PRODUCTS_CACHE_KEY = 'wonder_beetle_products_cache_v1';

function sortProductsCatalog(items: Product[]): Product[] {
  const order = INITIAL_PRODUCTS.map((p) => p.id);
  return [...items].sort((a, b) => {
    const idxA = order.indexOf(a.id);
    const idxB = order.indexOf(b.id);
    if (idxA !== -1 && idxB !== -1) return idxA - idxB;
    if (idxA !== -1) return -1;
    if (idxB !== -1) return 1;
    return a.name.localeCompare(b.name, 'th');
  });
}

function mergeProductByTimestamp(cur: Product | undefined, incoming: Product): Product {
  if (!cur) return incoming;
  const curTs = cur.updatedAt ? Date.parse(cur.updatedAt) : 0;
  const incTs = incoming.updatedAt ? Date.parse(incoming.updatedAt) : 0;

  const useIncoming = !curTs || (incTs > 0 && incTs >= curTs);

  if (!useIncoming) {
    return {
      ...incoming,
      ...cur,
      image: cur.image || incoming.image,
      galleryImages:
        cur.galleryImages && cur.galleryImages.length > 0
          ? cur.galleryImages
          : incoming.galleryImages,
      updatedAt: cur.updatedAt,
    };
  }

  return {
    ...cur,
    ...incoming,
    image: incoming.image || cur.image,
    galleryImages:
      incoming.galleryImages && incoming.galleryImages.length > 0
        ? incoming.galleryImages
        : cur.galleryImages,
    stock: incoming.stock !== undefined ? incoming.stock : cur.stock,
    price: incoming.price ?? cur.price,
    originalPrice: incoming.originalPrice ?? cur.originalPrice,
    remainingAlert: incoming.remainingAlert ?? cur.remainingAlert,
    availabilityStatus: incoming.availabilityStatus,
    expectedArrival: incoming.expectedArrival,
  };
}

export default function App() {
  const [products, setProducts] = useState<Product[]>(() => {
    try {
      const saved = localStorage.getItem(PRODUCTS_CACHE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Product[];
        if (Array.isArray(parsed) && parsed.length > 0) {
          const map = new Map<string, Product>();
          INITIAL_PRODUCTS.forEach((p) => map.set(p.id, p));
          parsed.forEach((cp) => {
            if (cp?.id) {
              map.set(cp.id, mergeProductByTimestamp(map.get(cp.id), cp));
            }
          });
          return sortProductsCatalog(Array.from(map.values()));
        }
      }
    } catch {
      // ignore invalid cache
    }
    return INITIAL_PRODUCTS;
  });

  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('eupatorus_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [appliedCoupon, setAppliedCoupon] = useState<Coupon | null>(null);
  const [contactInfo, setContactInfo] = useState<ContactInfo>(() => {
    try {
      const saved = localStorage.getItem('wonder_beetle_contact_v2');
      return saved ? { ...CONTACT_INFO, ...JSON.parse(saved) } : CONTACT_INFO;
    } catch {
      return CONTACT_INFO;
    }
  });

  // Modals state
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [isAdminPinModalOpen, setIsAdminPinModalOpen] = useState(false);
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);
  const [adminInitialProductId, setAdminInitialProductId] = useState<string | undefined>(undefined);
  const [isShareOpen, setIsShareOpen] = useState(false);
  const [galleryProduct, setGalleryProduct] = useState<Product | null>(null);
  const [detailsProduct, setDetailsProduct] = useState<Product | null>(null);
  const [visitorCount, setVisitorCount] = useState<number>(200);

  // Catalog Filters, Status Filter & Comparison State
  const [selectedStatus, setSelectedStatus] = useState<'all' | AvailabilityStatus>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedCareFilter, setSelectedCareFilter] = useState<'all' | 'beginner' | 'intermediate'>('all');
  const [sortOption, setSortOption] = useState<'featured' | 'size_desc' | 'price_asc' | 'price_desc'>('featured');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [isCompareOpen, setIsCompareOpen] = useState(false);

  // Toast state
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [toastType, setToastType] = useState<'success' | 'info'>('success');

  const showToast = useCallback((msg: string, type: 'success' | 'info' = 'success') => {
    setToastMessage(msg);
    setToastType(type);
    setTimeout(() => {
      setToastMessage(null);
    }, 3200);
  }, []);

  // Secure Admin entry - Requires Passcode 9999
  const handleRequestAdmin = useCallback(
    (targetProductId?: string) => {
      if (isAdminOpen) {
        setIsAdminOpen(false);
        setAdminInitialProductId(undefined);
        setIsAdminAuthenticated(false);
        return;
      }

      setAdminInitialProductId(targetProductId);

      if (isAdminAuthenticated) {
        setIsAdminOpen(true);
      } else {
        setIsAdminPinModalOpen(true);
      }
    },
    [isAdminOpen, isAdminAuthenticated]
  );

  const handleAdminPinSuccess = useCallback(() => {
    setIsAdminAuthenticated(true);
    setIsAdminOpen(true);
    showToast('ยืนยันรหัส 9999 สำเร็จ ปลดล็อคระบบจัดการร้านแล้ว', 'success');
  }, [showToast]);

  // Sync cart to local storage
  useEffect(() => {
    try {
      localStorage.setItem('eupatorus_cart', JSON.stringify(cart));
    } catch (e) {
      console.error('Failed to save cart to localStorage', e);
    }
  }, [cart]);

  // Firebase Firestore Connection & Real-time Synchronization
  useEffect(() => {
    let unsubscribe: (() => void) | undefined;
    async function initFirebase() {
      try {
        const isOnline = await testFirestoreConnection();
        if (isOnline) {
          await seedFirestoreIfEmpty();

          unsubscribe = subscribeToProducts((liveProducts) => {
            if (liveProducts && liveProducts.length > 0) {
              setProducts((prev) => {
                const map = new Map<string, Product>();
                INITIAL_PRODUCTS.forEach((p) => map.set(p.id, p));
                prev.forEach((p) => map.set(p.id, p));
                liveProducts.forEach((lp) => {
                  map.set(lp.id, mergeProductByTimestamp(map.get(lp.id), lp));
                });
                const next = sortProductsCatalog(Array.from(map.values()));
                try {
                  localStorage.setItem(PRODUCTS_CACHE_KEY, JSON.stringify(next));
                } catch {
                  // ignore storage quota
                }
                return next;
              });
            }
          });
        }
      } catch (err) {
        console.warn('[Firebase] Initialization notice:', err);
      }
    }

    initFirebase();
    return () => {
      if (unsubscribe) unsubscribe();
    };
  }, []);

  // Visitor Counter
  useEffect(() => {
    let unsubscribeVisitor: (() => void) | undefined;
    async function initVisitor() {
      try {
        const count = await getOrIncrementVisitorCount();
        setVisitorCount(count);
      } catch (err) {
        console.warn('Visitor counter init notice:', err);
      }

      try {
        unsubscribeVisitor = subscribeToVisitorCount((count) => {
          if (typeof count === 'number' && count >= 200) {
            setVisitorCount(count);
          }
        });
      } catch (e) {
        console.warn('Visitor counter sub notice:', e);
      }
    }

    initVisitor();
    return () => {
      if (unsubscribeVisitor) unsubscribeVisitor();
    };
  }, []);

  // Fetch real-time products & stock from Server fallback
  const fetchServerProducts = useCallback(async () => {
    try {
      const res = await fetch('/api/products');
      if (!res.ok) return;
      const data = await res.json();
      if (data.success && Array.isArray(data.products)) {
        setProducts((prev) => {
          const map = new Map<string, Product>();
          INITIAL_PRODUCTS.forEach((p) => map.set(p.id, p));
          prev.forEach((p) => map.set(p.id, p));
          data.products.forEach((sp: Product) => {
            map.set(sp.id, mergeProductByTimestamp(map.get(sp.id), sp));
          });
          const next = sortProductsCatalog(Array.from(map.values()));
          try {
            localStorage.setItem(PRODUCTS_CACHE_KEY, JSON.stringify(next));
          } catch {
            // ignore storage quota
          }
          return next;
        });
      }
    } catch {
      // Offline fallback: keep current state
    }
  }, []);

  useEffect(() => {
    fetchServerProducts();
    const interval = setInterval(fetchServerProducts, 15000);
    return () => clearInterval(interval);
  }, [fetchServerProducts]);

  // Hydrate official store contact & social channels from /api/contact
  useEffect(() => {
    let active = true;
    fetch('/api/contact')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active || !data?.success || !data.contact) return;
        const merged: ContactInfo = { ...CONTACT_INFO, ...data.contact };
        setContactInfo(merged);
        try {
          localStorage.setItem('wonder_beetle_contact_v2', JSON.stringify(merged));
        } catch {
          // ignore storage quota
        }
      })
      .catch(() => {
        // fallback cleanly to local state
      });
    return () => {
      active = false;
    };
  }, []);

  const handleSaveContactInfo = useCallback(
    async (next: ContactInfo) => {
      const merged: ContactInfo = {
        ...CONTACT_INFO,
        ...next,
        phoneClean: next.phone.replace(/\D/g, '') || next.phoneClean,
      };
      setContactInfo(merged);
      try {
        localStorage.setItem('wonder_beetle_contact_v2', JSON.stringify(merged));
      } catch {
        // ignore storage quota
      }
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(merged),
      });
      if (!res.ok) {
        throw new Error('Failed to save contact settings');
      }
      const data = await res.json();
      if (data?.success && data.contact) {
        const persisted = { ...CONTACT_INFO, ...data.contact };
        setContactInfo(persisted);
        try {
          localStorage.setItem('wonder_beetle_contact_v2', JSON.stringify(persisted));
        } catch {
          // ignore storage quota
        }
      }
      showToast('อัปเดตช่องทางติดต่อเรียบร้อยแล้ว', 'success');
    },
    [showToast]
  );

  // Cart Handlers
  const handleAddToCart = (product: Product) => {
    const avail = getProductAvailability(product);
    if (!avail.canPurchase) {
      showToast(`${product.name} (${avail.label}) — สามารถทักจองคิวผ่าน LINE ได้ทันที`, 'info');
      return;
    }

    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        if (existing.quantity >= product.stock) {
          showToast(`คุณเลือก ${product.name} เต็มจำนวนสต็อกที่มีแล้ว (${product.stock} ตัว)`, 'info');
          return prev;
        }
        showToast(`เพิ่มจำนวน ${product.name} ในตะกร้าแล้ว`);
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        showToast(`เพิ่ม ${product.name} ลงในตะกร้าแล้ว`);
        return [...prev, { product, quantity: 1 }];
      }
    });
  };

  const handleUpdateQuantity = (productId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.product.id !== productId) return item;
          const newQty = item.quantity + delta;
          if (newQty <= 0) return null;
          if (newQty > item.product.stock) {
            showToast(`สต็อกสูงสุดที่มีคือ ${item.product.stock} ตัว`, 'info');
            return item;
          }
          return { ...item, quantity: newQty };
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const handleRemoveItem = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
    showToast('ลบรายการออกจากตะกร้าแล้ว', 'info');
  };

  const handleProceedCheckout = () => {
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  const handleOrderSuccess = (order: Order) => {
    setCart([]);
    setAppliedCoupon(null);
    showToast(`ยืนยันออเดอร์ ${order.id} เรียบร้อยแล้ว! ตัดสต็อกอัตโนมัติ`);
    fetchServerProducts();
  };

  const handleToggleCompare = (product: Product) => {
    setCompareIds((prev) => {
      if (prev.includes(product.id)) {
        return prev.filter((id) => id !== product.id);
      }
      if (prev.length >= 3) {
        showToast('เปรียบเทียบได้สูงสุดครั้งละ 3 สายพันธุ์ กรุณานำออก 1 รายการก่อนครับ', 'info');
        return prev;
      }
      return [...prev, product.id];
    });
  };

  const cartTotalCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Live stock status counts
  const statusCounts = useMemo(() => {
    const counts = {
      all: products.length,
      in_stock: 0,
      low_stock: 0,
      out_of_stock: 0,
      coming_soon: 0,
    };
    products.forEach((p) => {
      const st = getProductAvailability(p).status;
      counts[st] += 1;
    });
    return counts;
  }, [products]);

  const filteredProducts = useMemo(() => {
    const list = products.filter((p) => {
      const avail = getProductAvailability(p);
      if (selectedStatus !== 'all' && avail.status !== selectedStatus) {
        return false;
      }

      let matchesCategory = true;
      if (selectedCategory === 'stag_beetle') {
        matchesCategory = p.category === 'stag_beetle';
      } else if (selectedCategory === 'horned_beetle') {
        matchesCategory =
          p.category === 'horned_beetle' ||
          p.category === 'male_short' ||
          p.category === 'male_long' ||
          p.category === 'female';
      } else if (selectedCategory === 'flower_beetle') {
        matchesCategory = p.category === 'flower_beetle';
      } else if (selectedCategory === 'display_set') {
        matchesCategory = p.category === 'display_set' || p.id === 'set-1';
      }
      if (!matchesCategory) return false;

      if (selectedCareFilter !== 'all') {
        const care = getCareDifficulty(p);
        if (care.level !== selectedCareFilter) return false;
      }

      const query = searchQuery.trim().toLowerCase();
      if (!query) return true;
      return (
        p.name.toLowerCase().includes(query) ||
        p.subname.toLowerCase().includes(query) ||
        p.description.toLowerCase().includes(query) ||
        (p.specs?.scientificName && p.specs.scientificName.toLowerCase().includes(query)) ||
        (p.specs?.thaiName && p.specs.thaiName.toLowerCase().includes(query)) ||
        (p.specs?.family && p.specs.family.toLowerCase().includes(query))
      );
    });

    if (sortOption === 'size_desc') {
      return [...list].sort(
        (a, b) => parseBeetleSize(b.specs?.size).maxMm - parseBeetleSize(a.specs?.size).maxMm
      );
    }
    if (sortOption === 'price_asc') {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortOption === 'price_desc') {
      return [...list].sort((a, b) => b.price - a.price);
    }

    // Featured: keep catalog ordering while nudging in_stock/low_stock ahead of unavailable items if viewing all
    if (selectedStatus === 'all') {
      return [...list].sort((a, b) => {
        const pa = getProductAvailability(a).priority;
        const pb = getProductAvailability(b).priority;
        if (pa <= 2 && pb > 2) return -1;
        if (pa > 2 && pb <= 2) return 1;
        return 0;
      });
    }
    return list;
  }, [products, selectedStatus, selectedCategory, selectedCareFilter, searchQuery, sortOption]);

  const comparedProducts = useMemo(
    () => compareIds.map((id) => products.find((p) => p.id === id)).filter(Boolean) as Product[],
    [compareIds, products]
  );

  return (
    <div className="min-h-screen bg-[#09090b] text-white flex flex-col selection:bg-amber-400/25 selection:text-white relative">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-20 right-4 sm:right-6 z-50 animate-in slide-in-from-right duration-200">
          <div className="flex items-center gap-3 bg-zinc-900 border border-zinc-700 text-white px-4 py-3 rounded-xl shadow-2xl backdrop-blur-xl max-w-sm">
            {toastType === 'success' ? (
              <CheckCircle className="w-4 h-4 text-[#00B900] flex-shrink-0" />
            ) : (
              <AlertCircle className="w-4 h-4 text-amber-400 flex-shrink-0" />
            )}
            <span className="text-xs sm:text-sm font-medium">{toastMessage}</span>
          </div>
        </div>
      )}

      {/* 1. Clean 3-Zone Navigation */}
      <Navbar
        cartCount={cartTotalCount}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenShare={() => setIsShareOpen(true)}
      />

      {/* 2. Opening Screen: Immediate Official Contact Channels First */}
      <HeroSection
        products={products}
        contactInfo={contactInfo}
        onScrollToShop={() => scrollToSection('shop')}
        onOpenShare={() => setIsShareOpen(true)}
        onNotify={(msg) => showToast(msg, 'success')}
      />

      {/* 3. Beetle Catalog & Live Stock Showcase Immediately Following Contact Hub */}
      <section id="shop" className="py-16 sm:py-24 relative bg-zinc-950/60 border-b border-zinc-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          {/* Section Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-amber-400 tracking-[0.22em] uppercase text-xs font-bold block mb-1.5">
                EXOTIC BEETLES &amp; LIVE INVENTORY
              </span>
              <h2 className="text-2xl sm:text-4xl font-serif text-white">
                สินค้าด้วงทั้งหมด &amp; เช็คสถานะสต็อกล่าสุด
              </h2>
              <p className="text-zinc-400 text-xs sm:text-sm font-light mt-1.5 max-w-2xl">
                เช็คตัวพร้อมส่ง ใกล้หมด หรือทักจองคิวล่วงหน้าผ่าน LINE และเพจร้านได้ทันทีสำหรับตัวที่หมดหรือกำลังเข้าใหม่
              </p>
            </div>

            <button
              type="button"
              onClick={fetchServerProducts}
              className="self-start md:self-auto px-4 py-2.5 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-200 rounded-xl text-xs font-medium transition-colors flex items-center gap-2 cursor-pointer shrink-0"
            >
              <RefreshCw className="w-3.5 h-3.5 text-amber-400" />
              <span>รีเฟรชสต็อกล่าสุด</span>
            </button>
          </div>

          {/* Interactive Live Stock Summary & Status Filter Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5 sm:gap-3 mb-7">
            {[
              {
                id: 'all' as const,
                label: 'ทั้งหมด',
                count: statusCounts.all,
                sub: 'ทุกสายพันธุ์ในร้าน',
                icon: null,
                accent: 'border-amber-400 bg-amber-400/10 text-amber-300',
              },
              {
                id: 'in_stock' as const,
                label: 'พร้อมส่ง',
                count: statusCounts.in_stock,
                sub: 'กดสั่งซื้อได้ทันที',
                icon: CheckCircle2,
                accent: 'border-[#00B900] bg-emerald-950/60 text-emerald-300',
              },
              {
                id: 'low_stock' as const,
                label: 'ใกล้หมด',
                count: statusCounts.low_stock,
                sub: 'เหลือ 1–2 ตัวสุดท้าย',
                icon: Flame,
                accent: 'border-amber-500 bg-amber-950/50 text-amber-300',
              },
              {
                id: 'out_of_stock' as const,
                label: 'หมดชั่วคราว',
                count: statusCounts.out_of_stock,
                sub: 'แจ้งเตือนเมื่อเข้าใหม่',
                icon: XCircle,
                accent: 'border-zinc-500 bg-zinc-800/80 text-zinc-200',
              },
              {
                id: 'coming_soon' as const,
                label: 'เร็วๆ นี้',
                count: statusCounts.coming_soon,
                sub: 'กดจองคิวล่วงหน้าได้',
                icon: Clock,
                accent: 'border-sky-400 bg-sky-950/60 text-sky-300',
              },
            ].map((item) => {
              const isActive = selectedStatus === item.id;
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  id={`status-filter-${item.id}`}
                  type="button"
                  onClick={() => setSelectedStatus(item.id)}
                  className={`p-3.5 rounded-2xl border text-left transition-colors cursor-pointer ${
                    isActive
                      ? item.accent
                      : 'bg-zinc-900/70 border-zinc-800 hover:border-zinc-700 text-zinc-300'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="text-xs font-bold flex items-center gap-1.5">
                      {Icon && <Icon className="w-3.5 h-3.5 shrink-0" />}
                      <span>{item.label}</span>
                    </span>
                    <span className="text-lg font-bold font-mono tabular-nums text-white">
                      {item.count}
                    </span>
                  </div>
                  <p className="text-[11px] text-zinc-400 truncate">{item.sub}</p>
                </button>
              );
            })}
          </div>

          {/* Search, Species Tabs, Care Filter & Size/Price Sort */}
          <div className="mb-8 space-y-3.5">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
              {/* Search Bar */}
              <div className="relative lg:col-span-6">
                <Search className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="ค้นหาชื่อด้วง เช่น สายรุ้ง, ฟันเลื่อย, กวางเหลือง, แอสลาส, มูชิคิง..."
                  className="w-full bg-zinc-900/80 border border-zinc-800 rounded-xl pl-10 pr-9 py-2.5 text-xs sm:text-sm text-zinc-200 placeholder-zinc-500 focus:outline-none focus:border-amber-500/60"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-zinc-400 hover:text-white rounded-md bg-zinc-800 cursor-pointer"
                    aria-label="ล้างคำค้นหา"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              {/* Care Level Filter */}
              <div className="lg:col-span-3 flex items-center gap-1.5 bg-zinc-900/80 border border-zinc-800 rounded-xl p-1">
                {[
                  { id: 'all' as const, label: 'ทุกระดับเลี้ยง' },
                  { id: 'beginner' as const, label: 'มือใหม่เลี้ยงง่าย' },
                  { id: 'intermediate' as const, label: 'ระดับกลาง' },
                ].map((lvl) => (
                  <button
                    key={lvl.id}
                    type="button"
                    onClick={() => setSelectedCareFilter(lvl.id)}
                    className={`flex-1 py-1.5 px-2 rounded-lg text-[11px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      selectedCareFilter === lvl.id
                        ? 'bg-zinc-800 text-amber-300 font-semibold'
                        : 'text-zinc-400 hover:text-zinc-200'
                    }`}
                  >
                    {lvl.label}
                  </button>
                ))}
              </div>

              {/* Sort Select */}
              <div className="lg:col-span-3">
                <select
                  value={sortOption}
                  onChange={(e) => setSortOption(e.target.value as typeof sortOption)}
                  aria-label="เรียงลำดับสินค้า"
                  className="w-full bg-zinc-900/80 border border-zinc-800 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-zinc-200 focus:outline-none focus:border-amber-500/60"
                >
                  <option value="featured">เรียงตาม: แนะนำ (พร้อมส่งก่อน)</option>
                  <option value="size_desc">เรียงตาม: ขนาดใหญ่ที่สุด → เล็ก (mm)</option>
                  <option value="price_asc">เรียงตาม: ราคาต่ำสุด → สูงสุด</option>
                  <option value="price_desc">เรียงตาม: ราคาสูงสุด → ต่ำสุด</option>
                </select>
              </div>
            </div>

            {/* Species Category Tabs */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs">
              {[
                { id: 'all', label: 'ทุกสายพันธุ์', count: products.length },
                {
                  id: 'stag_beetle',
                  label: 'ด้วงคีม (Stag)',
                  count: products.filter((p) => p.category === 'stag_beetle').length,
                },
                {
                  id: 'horned_beetle',
                  label: 'ด้วงกว่าง & ด้วงเขา',
                  count: products.filter(
                    (p) =>
                      p.category === 'horned_beetle' ||
                      p.category === 'male_short' ||
                      p.category === 'male_long' ||
                      p.category === 'female'
                  ).length,
                },
                {
                  id: 'flower_beetle',
                  label: 'ด้วงดอกไม้ (Flower)',
                  count: products.filter((p) => p.category === 'flower_beetle').length,
                },
                {
                  id: 'display_set',
                  label: 'เซ็ตพร้อมตู้โชว์',
                  count: products.filter((p) => p.category === 'display_set' || p.id === 'set-1').length,
                },
              ].map((tab) => {
                const isActive = selectedCategory === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setSelectedCategory(tab.id)}
                    className={`px-4 py-2 rounded-xl font-medium whitespace-nowrap transition-colors flex items-center gap-2 cursor-pointer border ${
                      isActive
                        ? 'bg-amber-400 text-zinc-950 border-amber-300 font-bold'
                        : 'bg-zinc-900/70 hover:bg-zinc-800 text-zinc-300 border-zinc-800'
                    }`}
                  >
                    <span>{tab.label}</span>
                    <span
                      className={`text-[11px] font-mono tabular-nums ${
                        isActive ? 'text-zinc-900' : 'text-zinc-500'
                      }`}
                    >
                      {tab.count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Product Grid or Helpful Empty State */}
          {filteredProducts.length === 0 ? (
            <div className="py-16 px-6 text-center bg-zinc-900/40 rounded-2xl border border-zinc-800 max-w-xl mx-auto space-y-4">
              <p className="text-zinc-200 text-sm sm:text-base font-medium">
                ขณะนี้ยังไม่มีรายการที่ตรงกับตัวกรองสถานะนี้
              </p>
              <p className="text-zinc-400 text-xs leading-relaxed">
                หากต้องการตามหาสายพันธุ์พิเศษหรือจองคิวล็อตหน้า สามารถทักหาแอดมินผ่าน LINE หรือเพจ Wonder Beetle ได้โดยตรงครับ
              </p>
              <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCategory('all');
                    setSelectedStatus('all');
                    setSelectedCareFilter('all');
                  }}
                  className="px-4 py-2.5 bg-zinc-800 hover:bg-zinc-700 text-white text-xs font-semibold rounded-xl transition-colors cursor-pointer"
                >
                  ดูสินค้าทั้งหมด ({products.length})
                </button>
                <a
                  href={contactInfo.lineUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2.5 bg-[#00B900] hover:bg-[#00a000] text-white text-xs font-bold rounded-xl inline-flex items-center gap-1.5 transition-colors"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>สอบถาม / จองคิวทาง LINE</span>
                </a>
                <a
                  href={contactInfo.beetlePageUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2.5 bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold rounded-xl inline-flex items-center gap-1.5 transition-colors"
                >
                  <span>ทักเพจ {contactInfo.beetlePageName}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  contactInfo={contactInfo}
                  onAddToCart={handleAddToCart}
                  onOpenGallery={(p) => setGalleryProduct(p)}
                  onOpenDetails={(p) => setDetailsProduct(p)}
                  onToggleCompare={handleToggleCompare}
                  isCompared={compareIds.includes(product.id)}
                  onEditProduct={(p) => handleRequestAdmin(p.id)}
                  isAdminAuthenticated={isAdminAuthenticated}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 4. Below-the-Fold Trust, Care Guide, FAQ, Wheel & Footer */}
      <TrustBar />
      <StorySection />
      <FAQSection />
      <LuckyWheelSection />
      <Footer
        contactInfo={contactInfo}
        onOpenAdmin={() => handleRequestAdmin()}
        visitorCount={visitorCount}
      />

      {/* Compact Floating Speed Dial */}
      <FloatingSpeedDial contactInfo={contactInfo} />

      {/* Floating Comparison Bar (when 1–3 beetles selected) */}
      {compareIds.length > 0 && (
        <div className="fixed bottom-4 left-4 right-20 sm:right-auto sm:left-1/2 sm:-translate-x-1/2 z-40">
          <div className="bg-zinc-900/95 backdrop-blur-xl border border-amber-500/50 rounded-2xl px-4 py-2.5 shadow-2xl flex items-center justify-between gap-3 sm:gap-5">
            <div className="flex items-center gap-2 text-xs text-zinc-200">
              <Scale className="w-4 h-4 text-amber-400 shrink-0" />
              <span>
                เลือกเปรียบเทียบแล้ว <strong className="text-amber-300 font-mono">{compareIds.length}/3</strong>
              </span>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setCompareIds([])}
                className="text-xs text-zinc-400 hover:text-white px-2 py-1 cursor-pointer"
              >
                ล้าง
              </button>
              <button
                type="button"
                onClick={() => setIsCompareOpen(true)}
                className="px-3.5 py-1.5 bg-amber-400 hover:bg-amber-300 text-zinc-950 text-xs font-bold rounded-xl transition-colors cursor-pointer whitespace-nowrap"
              >
                เทียบขนาด &amp; สเปก
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modals */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onProceedCheckout={handleProceedCheckout}
        appliedCoupon={appliedCoupon}
        onApplyCoupon={(c) => setAppliedCoupon(c)}
        contactInfo={contactInfo}
      />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cart={cart}
        appliedCoupon={appliedCoupon}
        onOrderSuccess={handleOrderSuccess}
        contactInfo={contactInfo}
      />

      <GalleryModal
        product={
          galleryProduct ? products.find((p) => p.id === galleryProduct.id) || galleryProduct : null
        }
        contactInfo={contactInfo}
        isOpen={galleryProduct !== null}
        onClose={() => setGalleryProduct(null)}
        onAddToCart={handleAddToCart}
      />

      <ProductDetailsModal
        product={
          detailsProduct ? products.find((p) => p.id === detailsProduct.id) || detailsProduct : null
        }
        contactInfo={contactInfo}
        isOpen={detailsProduct !== null}
        onClose={() => setDetailsProduct(null)}
        onAddToCart={handleAddToCart}
        onOpenGallery={(p) => setGalleryProduct(p)}
      />

      <CompareBeetlesModal
        isOpen={isCompareOpen}
        onClose={() => setIsCompareOpen(false)}
        products={comparedProducts}
        contactInfo={contactInfo}
        onRemoveProduct={(id) => setCompareIds((prev) => prev.filter((item) => item !== id))}
        onAddToCart={handleAddToCart}
      />

      <AdminModal
        isOpen={isAdminOpen}
        onClose={() => {
          setIsAdminOpen(false);
          setAdminInitialProductId(undefined);
          setIsAdminAuthenticated(false);
        }}
        products={products}
        onRefreshProducts={fetchServerProducts}
        initialProductId={adminInitialProductId}
        visitorCount={visitorCount}
        contactInfo={contactInfo}
        onSaveContactInfo={handleSaveContactInfo}
      />

      <AdminPinModal
        isOpen={isAdminPinModalOpen}
        onClose={() => {
          setIsAdminPinModalOpen(false);
          setAdminInitialProductId(undefined);
        }}
        onSuccess={handleAdminPinSuccess}
      />

      <ShareModal
        isOpen={isShareOpen}
        onClose={() => setIsShareOpen(false)}
        contactInfo={contactInfo}
      />
    </div>
  );
}
