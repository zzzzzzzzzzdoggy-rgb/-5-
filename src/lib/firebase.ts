import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut } from 'firebase/auth';
import {
  getFirestore,
  collection,
  doc,
  getDocs,
  getDoc,
  setDoc,
  updateDoc,
  onSnapshot,
  getDocFromServer,
  query,
  orderBy,
  deleteDoc,
  deleteField,
} from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';
import { Product, Order, StoredMedia } from '../types';
import { INITIAL_PRODUCTS } from '../data/products';

// Initialize Firebase App
const app = initializeApp(firebaseConfig);

// CRITICAL: Initialize Firestore with custom databaseId from firebaseConfig
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null) {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo: auth.currentUser?.providerData?.map((provider) => ({
        providerId: provider.providerId,
        email: provider.email,
      })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

export function sanitizeForFirestore<T>(data: T): T {
  return JSON.parse(JSON.stringify(data));
}

// Connection test on boot as required by Firebase skill
export async function testFirestoreConnection(): Promise<boolean> {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
    console.log('[Firebase] Firestore connection test successful.');
    return true;
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.warn('[Firebase] Client is offline or database initializing.');
      return false;
    }
    // Test doc missing is normal and means server responded
    console.log('[Firebase] Firestore connected and active.');
    return true;
  }
}

// Initial default products to seed Firestore if empty
const DEFAULT_PRODUCTS: Product[] = [
  {
    id: 'set-1',
    name: 'เซท 1: ด้วงเขาสั้น',
    subname: 'Premium Display Set',
    category: 'male_short',
    price: 399,
    originalPrice: 499,
    stock: 5,
    badge: 'Ready To Display',
    isBestSeller: false,
    description: 'เซ็ตของขวัญพร้อมตั้งโชว์ (Ready-to-display) บรรจุในถุงกระดาษหน้าต่างใสผูกโบว์สีทองสุดหรู ภายในครบจบ: เปลือกไม้ ขี้เลื่อย อ้อย และเยลลี่ นำไปตั้งโชว์ประดับห้องได้ทันที ดูแลรักษาง่ายเพียงแค่คอยเปลี่ยนอาหาร',
    longDescription: 'กว่างซางเหนือเพศผู้ฟอร์มเขาสั้น (Minor Form) โครงสร้างบึกบึน แข็งแรง ว่องไว อายุยืนยาว จุดเด่นคือจัดมาเป็นเซ็ตของขวัญสำเร็จรูปพร้อมเคสใสโชว์และวัสดุรองพื้นครบชุด',
    image: '/images/set1_short_1.jpg',
    galleryImages: [
      '/images/set1_short_1.jpg',
      '/images/set1_short_2.jpg',
      '/images/set1_short_3.jpg',
    ],
    specs: {
      scientificName: 'Eupatorus gracilicornis (Minor)',
      thaiName: 'กว่างซางเหนือ (ตัวผู้เขาสั้น)',
      origin: 'ป่าดิบเขาภาคเหนือ ประเทศไทย (เชียงใหม่ / น่าน)',
      size: '50 - 65 mm (บอดี้หนากำยำ)',
      hornCount: 5,
      lifespan: '2 - 4 เดือนในสภาพเลี้ยงดูที่เหมาะสม',
      diet: 'เยลลี่โปรตีนพรีเมียม / อ้อยสดสะอาด',
      temperature: '22 - 27 °C',
      humidity: '65 - 75 %',
    },
    inBoxIncludes: [
      'ตัวด้วงกว่างซางเหนือเพศผู้เขาสั้น (แข็งแรงสมบูรณ์ 100%)',
      'กล่องเคสอะคริลิคใสระบายอากาศอย่างดีสำหรับตั้งโชว์',
      'ขอนไม้และเปลือกไม้ธรรมชาติสำหรับปีนป่ายและเกาะพักผ่อน',
      'วัสดุรองพื้นขี้เลื่อยหมักสูตรธรรมชาติ (Substrate)',
      'อ้อยสดเกรดสะอาดพร้อมรับประทาน',
      'เยลลี่โปรตีนนำเข้าสูตรพิเศษ 2 ถ้วย',
      'คู่มือการดูแลและรับประกันการเดินทาง 100%',
    ],
  },
  {
    id: 'set-2',
    name: 'เซท 2: เขายาว (ตัวท็อปประกวด)',
    subname: 'Premium Long Horn (Masterpiece)',
    category: 'male_long',
    price: 499,
    originalPrice: 690,
    stock: 7,
    badge: 'Masterpiece',
    isBestSeller: true,
    description: 'เกรดคัดพิเศษ เขายาวเรียวสวยงาม ครบ 5 แฉกสมบูรณ์แบบ ไซส์ใหญ่ ฟอร์มประกวด โดดเด่นที่สุด สง่างามสมศักดิ์ศรีราชันย์แห่งขุนเขา',
    longDescription: 'กว่างซางเหนือเพศผู้ฟอร์มเขายาวพิเศษ (Major Form) สุดยอดความภูมิใจของนักสะสมแมลงปีกแข็งระดับประเทศ คัดเฉพาะตัวที่มีเขาหน้าผากยาวโค้งได้องศาได้สัดส่วนทองคำ',
    image: '/images/สั้นยาว ใหญ่.jfif',
    galleryImages: [
      '/images/สั้นยาว ใหญ่.jfif',
      '/images/Gemini_Generated_Image_9px4ih9px4ih9px4.jfif',
      '/images/ยาว3.jfif',
      '/images/ยาว4.jfif',
    ],
    specs: {
      scientificName: 'Eupatorus gracilicornis (Major)',
      thaiName: 'กว่างซางเหนือ (ตัวผู้เขายาวคัดประกวด)',
      origin: 'ดอยสะเก็ด / แม่แตง เชียงใหม่ (ระดับความสูง 800+ ม.)',
      size: '72 - 85+ mm (เกรด Masterpiece)',
      hornCount: 5,
      lifespan: '3 - 5 เดือน',
      diet: 'เยลลี่โปรตีนสูง / กล้วยน้ำว้าสุก / อ้อย',
      temperature: '20 - 26 °C',
      humidity: '70 - 80 %',
    },
    inBoxIncludes: [
      'กว่างซางเหนือเพศผู้ตัวท็อปเขายาว 5 แฉกสมบูรณ์แบบ',
      'เคสใสโชว์ระดับพรีเมียมกันรอยขีดข่วน',
      'ขอนไม้เนื้อแข็งธรรมชาติจัดทรงสวยงาม',
      'ใบไม้แห้งและเปลือกสนสำหรับตกแต่งระบบนิเวศจำลอง',
      'เยลลี่โปรตีนสูตรเร่งพลังงาน 3 ถ้วย',
      'เซ็ตอ้อยสดตัดชิ้นพอดีคำ',
      'ใบ Certificate รับรองสายพันธุ์แท้',
    ],
  },
  {
    id: 'set-3',
    name: 'เซท 3: ตัวเมีย (สายพันธุ์เพาะขยาย)',
    subname: 'Breeding Essential',
    category: 'female',
    price: 119,
    originalPrice: 199,
    stock: 4,
    badge: 'Breeding Essential',
    isBestSeller: false,
    description: 'แข็งแรง ปราดเปรียว สายเลือดดีเยี่ยม เหมาะสำหรับนำไปเพาะพันธุ์เพื่อสร้างสายเลือดเกรดพรีเมียมในรุ่นต่อไป ผสมติดง่าย ไข่ดก',
    longDescription: 'เพศเมียกว่างซางเหนือคัดไซส์ใหญ่พิเศษ น้ำหนักตัวดี ลำตัวแน่น ผิวเปลือกปีกเรียบเงา ขาแข็งแรง เล็บเกาะเหนียวแน่น ผ่านการพักฟื้นและเสริมอาหารบำรุงไข่',
    image: '/images/set3.jpg',
    galleryImages: [
      '/images/set3.jpg',
      '/images/hero.jpg',
      '/images/set2.jpg',
      '/images/set1.jpg',
    ],
    specs: {
      scientificName: 'Eupatorus gracilicornis (Female)',
      thaiName: 'กว่างซางเหนือ (เพศเมียเพาะพันธุ์)',
      origin: 'ป่าสนธรรมชาติ ดอยอินทนนท์ เชียงใหม่',
      size: '45 - 55 mm (แม่พันธุ์เกรด A+)',
      hornCount: 0,
      lifespan: '3 - 6 เดือน',
      diet: 'เยลลี่โปรตีนบำรุงไข่ / ผลไม้หวาน',
      temperature: '22 - 27 °C',
      humidity: '70 - 85 %',
    },
    inBoxIncludes: [
      'ด้วงกว่างซางเหนือเพศเมียไซส์บิ๊ก แข็งแรงมาก 1 ตัว',
      'กล่องระบายอากาศพร้อมวัสดุปูรองชุ่มชื้น',
      'เยลลี่โปรตีนสูตรบำรุงไข่สำหรับแม่พันธุ์ 2 ถ้วย',
      'แผ่นคำแนะนำสูตรการผสมพันธุ์และเตรียมตู้เพาะไข่',
    ],
  },
];

// Seed initial products into Firestore if not exists (ensuring all sets exist)
export async function seedFirestoreIfEmpty(): Promise<Product[]> {
  const collectionPath = 'products';
  try {
    const snap = await getDocs(collection(db, collectionPath));
    const existingMap = new Map<string, Product>();
    snap.forEach((d) => {
      existingMap.set(d.id, d.data() as Product);
    });

    // Make sure all 3 sets exist in Firestore!
    for (const prod of INITIAL_PRODUCTS) {
      if (!existingMap.has(prod.id)) {
        console.log(`[Firebase] Seeding missing product ${prod.id} (${prod.name}) into Firestore...`);
        await setDoc(doc(db, collectionPath, prod.id), sanitizeForFirestore(prod));
        existingMap.set(prod.id, prod);
      }
    }

    const prods = Array.from(existingMap.values());
    const order = INITIAL_PRODUCTS.map((p) => p.id);
    prods.sort((a, b) => {
      const idxA = order.indexOf(a.id);
      const idxB = order.indexOf(b.id);
      if (idxA !== -1 && idxB !== -1) return idxA - idxB;
      if (idxA !== -1) return -1;
      if (idxB !== -1) return 1;
      return a.name.localeCompare(b.name, 'th');
    });
    return prods;
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, collectionPath);
    return INITIAL_PRODUCTS;
  }
}

// Seed existing orders into Firestore if missing
export async function seedExistingOrdersToFirestore(orders: Order[]): Promise<void> {
  if (!orders || orders.length === 0) return;
  for (const ord of orders) {
    try {
      await setDoc(doc(db, 'orders', ord.id), sanitizeForFirestore(ord), { merge: true });
    } catch (e) {
      console.warn('[Firebase] Order seed error for ' + ord.id, e);
    }
  }
}

// Subscribe to real-time products updates from Firestore
export function subscribeToProducts(
  onUpdate: (products: Product[]) => void,
  onError?: (err: Error) => void
) {
  const path = 'products';
  return onSnapshot(
    collection(db, path),
    (snap) => {
      // Start with INITIAL_PRODUCTS as base so sets are never lost if partial
      const map = new Map<string, Product>();
      INITIAL_PRODUCTS.forEach((p) => map.set(p.id, p));

      snap.forEach((docSnap) => {
        const live = docSnap.data() as Product;
        const current = map.get(live.id) || live;
        map.set(live.id, { ...current, ...live });
      });

      const items = Array.from(map.values());
      const order = INITIAL_PRODUCTS.map((p) => p.id);
      items.sort((a, b) => {
        const idxA = order.indexOf(a.id);
        const idxB = order.indexOf(b.id);
        if (idxA !== -1 && idxB !== -1) return idxA - idxB;
        if (idxA !== -1) return -1;
        if (idxB !== -1) return 1;
        return a.name.localeCompare(b.name, 'th');
      });
      onUpdate(items);
    },
    (err) => {
      handleFirestoreError(err, OperationType.LIST, path);
      if (onError) onError(err);
    }
  );
}

// Update a product document in Firestore (strips transient blob: URLs and stamps updatedAt)
export async function updateProductInFirestore(product: Product): Promise<Product> {
  const path = `products/${product.id}`;
  const cleanGallery = (product.galleryImages || []).filter(
    (u) => typeof u === 'string' && u.length > 0 && !u.startsWith('blob:')
  );
  const cleanImage =
    product.image && !product.image.startsWith('blob:')
      ? product.image
      : cleanGallery[0] || '/images/hero.jpg';

  const cleanExpectedArrival = product.expectedArrival?.trim();
  const payload: Product = sanitizeForFirestore({
    ...product,
    image: cleanImage,
    galleryImages: cleanGallery,
    updatedAt: product.updatedAt || new Date().toISOString(),
  });
  if (!product.availabilityStatus) {
    delete payload.availabilityStatus;
  }
  if (!cleanExpectedArrival) {
    delete payload.expectedArrival;
  } else {
    payload.expectedArrival = cleanExpectedArrival;
  }

  const firestoreWriteDoc: Record<string, unknown> = {
    ...payload,
    ...(product.availabilityStatus
      ? { availabilityStatus: product.availabilityStatus }
      : { availabilityStatus: deleteField() }),
    ...(cleanExpectedArrival
      ? { expectedArrival: cleanExpectedArrival }
      : { expectedArrival: deleteField() }),
  };

  try {
    await setDoc(doc(db, 'products', product.id), firestoreWriteDoc, { merge: true });
    console.log(`[Firebase] Product ${product.id} updated in Firestore`);
    return payload;
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, path);
    return payload;
  }
}

// ==========================================
// Permanent Cloud Media Storage (/media/{mediaId})
// ==========================================
export async function saveMediaToFirestore(media: StoredMedia): Promise<void> {
  const path = `media/${media.id}`;
  try {
    await setDoc(doc(db, 'media', media.id), sanitizeForFirestore(media));
    console.log(`[Firebase] Media ${media.id} persisted to Cloud Firestore (${media.size} bytes)`);
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, path);
  }
}

export async function getMediaFromFirestore(mediaId: string): Promise<StoredMedia | null> {
  const path = `media/${mediaId}`;
  try {
    const snap = await getDoc(doc(db, 'media', mediaId));
    if (!snap.exists()) return null;
    return snap.data() as StoredMedia;
  } catch (err) {
    console.warn(`[Firebase] Failed to load media ${mediaId}:`, err);
    return null;
  }
}

export async function deleteMediaFromFirestore(mediaId: string): Promise<void> {
  const path = `media/${mediaId}`;
  try {
    await deleteDoc(doc(db, 'media', mediaId));
  } catch (err) {
    console.warn(`[Firebase] Media delete notice for ${mediaId}:`, err);
  }
}

// Save order to Firestore
export async function saveOrderToFirestore(order: Order): Promise<void> {
  const path = `orders/${order.id}`;
  try {
    await setDoc(doc(db, 'orders', order.id), sanitizeForFirestore(order));
    console.log(`[Firebase] Order ${order.id} saved in Firestore`);
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, path);
  }
}

// Get orders directly from Firestore
export async function getOrdersFromFirestore(): Promise<Order[]> {
  const path = 'orders';
  try {
    const snap = await getDocs(collection(db, path));
    const items: Order[] = [];
    snap.forEach((docSnap) => {
      items.push(docSnap.data() as Order);
    });
    items.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    return items;
  } catch (err) {
    console.warn('[Firebase] getOrdersFromFirestore fallback warning:', err);
    return [];
  }
}

// Subscribe to orders in Firestore
export function subscribeToOrders(
  onUpdate: (orders: Order[]) => void,
  onError?: (err: Error) => void
) {
  const path = 'orders';
  return onSnapshot(
    collection(db, path),
    (snap) => {
      const items: Order[] = [];
      snap.forEach((docSnap) => {
        items.push(docSnap.data() as Order);
      });
      // Sort newest first
      items.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
      onUpdate(items);
    },
    (err) => {
      handleFirestoreError(err, OperationType.LIST, path);
      if (onError) onError(err);
    }
  );
}

// Update order status in Firestore
export async function updateOrderStatusInFirestore(
  orderId: string,
  status: Order['status'],
  existingOrder?: Order
): Promise<void> {
  const path = `orders/${orderId}`;
  try {
    if (existingOrder) {
      const updated = sanitizeForFirestore({ ...existingOrder, status });
      await setDoc(doc(db, 'orders', orderId), updated, { merge: true });
    } else {
      await setDoc(doc(db, 'orders', orderId), { status }, { merge: true });
    }
    console.log(`[Firebase] Order ${orderId} status changed to ${status}`);
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, path);
  }
}

// Delete an order from Firestore
export async function deleteOrderFromFirestore(orderId: string): Promise<void> {
  const path = `orders/${orderId}`;
  try {
    await deleteDoc(doc(db, 'orders', orderId));
    console.log(`[Firebase] Order ${orderId} deleted from Firestore`);
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, path);
  }
}

// Clear all orders from Firestore
export async function clearAllOrdersFromFirestore(): Promise<void> {
  const path = 'orders';
  try {
    const snap = await getDocs(collection(db, path));
    const deletePromises = snap.docs.map((docSnap) => deleteDoc(docSnap.ref));
    await Promise.all(deletePromises);
    console.log('[Firebase] All orders cleared from Firestore');
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, path);
  }
}

// ==========================================
// Visitor Statistics (starts at 200, next is 201...)
// ==========================================
export async function getOrIncrementVisitorCount(): Promise<number> {
  const docRef = doc(db, 'stats', 'visitors');
  try {
    const snap = await getDoc(docRef);
    let count = 200;
    if (snap.exists()) {
      const data = snap.data();
      if (typeof data.count === 'number' && data.count >= 200) {
        count = data.count;
      }
    } else {
      // Initialize with 200 if not exists
      await setDoc(docRef, { count: 200, createdAt: new Date().toISOString() });
    }

    // Check if user session has already incremented during this browser session
    const hasCounted = sessionStorage.getItem('eupatorus_visitor_counted');
    if (!hasCounted) {
      count = count + 1;
      await setDoc(docRef, { count, updatedAt: new Date().toISOString() }, { merge: true });
      sessionStorage.setItem('eupatorus_visitor_counted', 'true');
      // Sync to local server stats as well
      fetch('/api/visitor-count/increment', { method: 'POST' }).catch(() => {});
    }
    return count;
  } catch (err) {
    console.warn('[Firebase] Visitor count fallback to server API:', err);
    try {
      const hasCounted = sessionStorage.getItem('eupatorus_visitor_counted');
      const url = hasCounted ? '/api/visitor-count' : '/api/visitor-count/increment';
      const method = hasCounted ? 'GET' : 'POST';
      const res = await fetch(url, { method });
      const data = await res.json();
      if (!hasCounted) {
        sessionStorage.setItem('eupatorus_visitor_counted', 'true');
      }
      return typeof data.count === 'number' ? data.count : 201;
    } catch {
      return 201;
    }
  }
}

export function subscribeToVisitorCount(
  onUpdate: (count: number) => void,
  onError?: (err: Error) => void
) {
  const docRef = doc(db, 'stats', 'visitors');
  return onSnapshot(
    docRef,
    (snap) => {
      if (snap.exists()) {
        const data = snap.data();
        if (typeof data.count === 'number' && data.count >= 200) {
          onUpdate(data.count);
        }
      }
    },
    (err) => {
      console.warn('[Firebase] Visitor count subscription fallback:', err);
      if (onError) onError(err);
    }
  );
}
