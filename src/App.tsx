import React, { useState, useEffect, useCallback } from 'react';
import { Product, CartItem, Coupon, Order, ContactInfo } from './types';
import { INITIAL_PRODUCTS, CONTACT_INFO } from './data/products';
import {
  testFirestoreConnection,
  seedFirestoreIfEmpty,
  subscribeToProducts,
  getOrIncrementVisitorCount,
  subscribeToVisitorCount,
} from './lib/firebase';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { TrustBar } from './components/TrustBar';
import { StorySection } from './components/StorySection';
import { ProductCard } from './components/ProductCard';
import { GalleryModal } from './components/GalleryModal';
import { ProductDetailsModal } from './components/ProductDetailsModal';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { AdminModal } from './components/AdminModal';
import { AdminPinModal } from './components/AdminPinModal';
import { ShareModal } from './components/ShareModal';
import { FAQSection } from './components/FAQSection';
import { LuckyWheelSection } from './components/LuckyWheelSection';
import { Footer } from './components/Footer';
import { FloatingSpeedDial } from './components/FloatingSpeedDial';
import { Sparkles, CheckCircle, AlertCircle, RefreshCw, Search, X, SlidersHorizontal } from 'lucide-react';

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

  // Prefer incoming only if cur has no updatedAt or incoming is newer/equal
  const useIncomingMedia = !curTs || (incTs > 0 && incTs >= curTs);

  if (!useIncomingMedia) {
    return {
      ...incoming,
      ...cur,
      image: cur.image || incoming.image,
      galleryImages: (cur.galleryImages && cur.galleryImages.length > 0) ? cur.galleryImages : incoming.galleryImages,
      updatedAt: cur.updatedAt,
    };
  }

  return {
    ...cur,
    ...incoming,
    image: incoming.image || cur.image,
    galleryImages: (incoming.galleryImages && incoming.galleryImages.length > 0)
      ? incoming.galleryImages
      : cur.galleryImages,
    stock: incoming.stock !== undefined ? incoming.stock : cur.stock,
    price: incoming.price ?? cur.price,
    originalPrice: incoming.originalPrice ?? cur.originalPrice,
    remainingAlert: incoming.remainingAlert ?? cur.remainingAlert,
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
  const [isFirebaseConnected, setIsFirebaseConnected] = useState(false);
  const [visitorCount, setVisitorCount] = useState<number>(200);

  // Search and Category filtering
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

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
  const handleRequestAdmin = useCallback((targetProductId?: string) => {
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
  }, [isAdminOpen, isAdminAuthenticated]);

  const handleAdminPinSuccess = useCallback(() => {
    setIsAdminAuthenticated(true);
    setIsAdminOpen(true);
    showToast('ยืนยันรหัส 9999 สำเร็จ ปลดล็อคระบบตั้งค่าแล้ว', 'success');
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
        setIsFirebaseConnected(isOnline);
        if (isOnline) {
          // Seed Firestore if empty or retrieve cloud catalog
          await seedFirestoreIfEmpty();

          // Listen to real-time changes directly from Firestore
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

  // Visitor Counter: Starts at 200, next is 201, 202...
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

  // Fetch real-time products & stock from Server fallback (respecting updatedAt so Firestore isn't overwritten)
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
    } catch (err) {
      // Offline fallback: keep current state
      console.log('Real-time stock server offline, operating in resilient local mode');
    }
  }, []);

  useEffect(() => {
    fetchServerProducts();
    // Poll real-time stock every 15 seconds to ensure 100% database accuracy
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
    if (product.stock <= 0) {
      showToast(`ขออภัย ${product.name} สินค้าหมดชั่วคราว`, 'info');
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
    // Clear cart on successful order
    setCart([]);
    setAppliedCoupon(null);
    showToast(`ยืนยันออเดอร์ ${order.id} เรียบร้อยแล้ว! ตัดสต็อกอัตโนมัติ`);
    fetchServerProducts();
  };

  const cartTotalCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#09090b] text-white flex flex-col selection:bg-zinc-700 selection:text-white relative">
      
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-24 right-6 z-50 animate-in slide-in-from-right duration-300">
          <div className="flex items-center gap-3 bg-zinc-900 border border-zinc-700 text-white px-5 py-3.5 rounded-2xl shadow-2xl backdrop-blur-xl">
            {toastType === 'success' ? (
              <CheckCircle className="w-5 h-5 text-[#00B900] flex-shrink-0" />
            ) : (
              <AlertCircle className="w-5 h-5 text-amber-400 flex-shrink-0" />
            )}
            <span className="text-sm font-medium">{toastMessage}</span>
          </div>
        </div>
      )}

      {/* Navigation */}
      <Navbar
        cartCount={cartTotalCount}
        onOpenCart={() => setIsCartOpen(true)}
        isAdmin={isAdminOpen}
        onToggleAdmin={() => handleRequestAdmin()}
        onOpenShare={() => setIsShareOpen(true)}
        isFirebaseConnected={isFirebaseConnected}
        visitorCount={visitorCount}
      />

      {/* Hero Section (Cinematic Full-Screen with Immediate Connected Contact Hub) */}
      <HeroSection
        products={products}
        contactInfo={contactInfo}
        onScrollToShop={() => scrollToSection('shop')}
        onScrollToStory={() => scrollToSection('story')}
        onOpenShare={() => setIsShareOpen(true)}
        onNotify={(msg) => showToast(msg, 'success')}
      />

      {/* Trust Bar */}
      <TrustBar />

      {/* Story & Species Biological Presentation */}
      <StorySection />

      {/* Shop Section: The Collection */}
      <section id="shop" className="py-24 sm:py-32 relative bg-zinc-950/40 border-b border-zinc-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          
          {/* Section Header */}
          <div className="text-center mb-12 sm:mb-16">
            <span className="text-amber-400 tracking-[0.25em] uppercase text-xs font-bold block mb-2">
              EXOTIC BEETLES CATALOG • WONDER BEETLE
            </span>
            <h2 className="text-3xl sm:text-5xl font-serif text-white mb-3">
              The Beetle Collection
            </h2>
            <p className="text-zinc-400 text-xs sm:text-sm font-light max-w-xl mx-auto">
              คอลเลกชันด้วงมีชีวิตสายพันธุ์หายาก คัดเกรดสมบูรณ์ครบ 100% บรรจุส่งพิเศษพร้อมรับประกัน Live Arrival
            </p>
            <div className="w-16 h-[2px] bg-gradient-to-r from-transparent via-amber-500 to-transparent mx-auto mt-4"></div>
          </div>

          {/* Search & Category Filter Controls */}
          <div className="max-w-4xl mx-auto mb-10 space-y-4">
            {/* Search Input Bar */}
            <div className="relative">
              <Search className="w-4 h-4 text-zinc-500 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="ค้นหาชื่อด้วง เช่น สายรุ้ง, ฟันเลื่อย, กวางเหลือง, แดง, แอสลาส, มูชิคิง, กว่างชน..."
                className="w-full bg-zinc-900/80 border border-zinc-800 rounded-2xl pl-11 pr-10 py-3 text-xs sm:text-sm text-zinc-200 placeholder-zinc-500 focus:outline-none focus:border-amber-500/60 transition-colors shadow-inner"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 p-1 text-zinc-400 hover:text-white rounded-full bg-zinc-800"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Category Filter Tabs */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-2 scrollbar-none text-xs">
              {[
                { id: 'all', label: 'ทั้งหมด', count: products.length },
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
                    onClick={() => setSelectedCategory(tab.id)}
                    className={`px-4 py-2 rounded-xl font-medium whitespace-nowrap transition-all flex items-center gap-1.5 cursor-pointer ${
                      isActive
                        ? 'bg-amber-400 text-zinc-950 font-bold shadow-[0_0_15px_rgba(251,191,36,0.25)]'
                        : 'bg-zinc-900/80 hover:bg-zinc-800 text-zinc-400 hover:text-zinc-200 border border-zinc-800/80'
                    }`}
                  >
                    <span>{tab.label}</span>
                    <span className={`text-[10px] px-1.5 py-0.2 rounded-md ${
                      isActive ? 'bg-zinc-950/20 text-zinc-950 font-bold' : 'bg-zinc-800 text-zinc-400'
                    }`}>
                      {tab.count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Product Cards Grid */}
          {(() => {
            const filteredProducts = products.filter((p) => {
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

              const query = searchQuery.trim().toLowerCase();
              const matchesSearch =
                !query ||
                p.name.toLowerCase().includes(query) ||
                p.subname.toLowerCase().includes(query) ||
                p.description.toLowerCase().includes(query) ||
                (p.specs?.scientificName && p.specs.scientificName.toLowerCase().includes(query)) ||
                (p.specs?.thaiName && p.specs.thaiName.toLowerCase().includes(query)) ||
                (p.specs?.family && p.specs.family.toLowerCase().includes(query));

              return matchesCategory && matchesSearch;
            });

            if (filteredProducts.length === 0) {
              return (
                <div className="py-20 text-center bg-zinc-900/30 rounded-3xl border border-zinc-800/60 max-w-lg mx-auto">
                  <p className="text-zinc-400 text-sm mb-4">
                    ไม่พบสายพันธุ์ด้วงที่ตรงกับคำค้นหา &ldquo;{searchQuery}&rdquo;
                  </p>
                  <button
                    onClick={() => {
                      setSearchQuery('');
                      setSelectedCategory('all');
                    }}
                    className="px-5 py-2.5 bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs font-medium rounded-xl transition-colors cursor-pointer"
                  >
                    ล้างตัวกรองและดูทั้งหมด
                  </button>
                </div>
              );
            }

            return (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onAddToCart={handleAddToCart}
                    onOpenGallery={(p) => setGalleryProduct(p)}
                    onOpenDetails={(p) => setDetailsProduct(p)}
                    onEditProduct={(p) => handleRequestAdmin(p.id)}
                  />
                ))}
              </div>
            );
          })()}

          {/* Live stock reassurance card */}
          <div className="mt-16 p-6 rounded-3xl bg-zinc-900/30 border border-zinc-800/80 max-w-2xl mx-auto text-center flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-left">
              <h4 className="text-white text-sm font-medium flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#00B900] animate-pulse"></span>
                <span>ระบบตัดสต็อกเรียลไทม์ (Live Inventory Sync)</span>
              </h4>
              <p className="text-zinc-400 text-xs mt-0.5 font-light">
                จำนวนที่แสดงเชื่อมต่อกับฐานข้อมูลคลัง Wonder Beetle โดยตรง มั่นใจได้ตัวที่สั่งซื้อ 100%
              </p>
            </div>
            <button
              onClick={fetchServerProducts}
              className="px-4 py-2 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 hover:text-white rounded-xl text-xs font-medium transition-colors flex items-center gap-1.5 flex-shrink-0 cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>เช็คสต็อกสด</span>
            </button>
          </div>

        </div>
      </section>

      {/* FAQ Section */}
      <FAQSection />

      {/* วงล้อหมุนสุ่มลุ้นด้วง (Lucky Beetle Wheel) */}
      <LuckyWheelSection />

      {/* Footer */}
      <Footer contactInfo={contactInfo} />

      {/* Floating Speed Dial (Phone, TikTok, FB, IG, LINE) */}
      <FloatingSpeedDial contactInfo={contactInfo} />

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
        product={galleryProduct ? products.find((p) => p.id === galleryProduct.id) || galleryProduct : null}
        isOpen={galleryProduct !== null}
        onClose={() => setGalleryProduct(null)}
        onAddToCart={handleAddToCart}
      />

      <ProductDetailsModal
        product={detailsProduct ? products.find((p) => p.id === detailsProduct.id) || detailsProduct : null}
        isOpen={detailsProduct !== null}
        onClose={() => setDetailsProduct(null)}
        onAddToCart={handleAddToCart}
        onOpenGallery={(p) => setGalleryProduct(p)}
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

      {/* Admin Security PIN 9999 Protection Modal */}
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
