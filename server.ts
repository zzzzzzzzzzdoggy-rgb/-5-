import express from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";

interface ProductData {
  id: string;
  name: string;
  subname: string;
  category: string;
  price: number;
  originalPrice: number;
  stock: number;
  availabilityStatus?: 'in_stock' | 'low_stock' | 'out_of_stock' | 'coming_soon';
  expectedArrival?: string;
  remainingAlert?: string;
  badge?: string;
  isBestSeller?: boolean;
  description: string;
  longDescription: string;
  image: string;
  galleryImages: string[];
  specs?: {
    scientificName?: string;
    thaiName?: string;
    origin?: string;
    size?: string;
    hornCount?: number;
    lifespan?: string;
    diet?: string;
    temperature?: string;
    humidity?: string;
  };
  inBoxIncludes?: string[];
}

interface OrderData {
  id: string;
  createdAt: string;
  customerName: string;
  customerPhone: string;
  customerAddress: string;
  notes?: string;
  paymentMethod: string;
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

// In-memory data store with file persistence
const DATA_DIR = path.join(process.cwd(), "data");
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

const UPLOADS_DIR = path.join(process.cwd(), "public", "uploads");
if (!fs.existsSync(UPLOADS_DIR)) {
  fs.mkdirSync(UPLOADS_DIR, { recursive: true });
}

const STOCK_FILE = path.join(DATA_DIR, "stock.json");
const ORDERS_FILE = path.join(DATA_DIR, "orders.json");
const STATS_FILE = path.join(DATA_DIR, "stats.json");
const CONTACT_FILE = path.join(DATA_DIR, "contact.json");

interface ContactInfoData {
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

const defaultContactInfo: ContactInfoData = {
  phone: '093-928-0599',
  phoneClean: '0939280599',
  lineId: 'Art0599',
  lineUrl: 'https://line.me/ti/p/42_8FMgHxD',
  facebookName: 'Wonder art',
  facebookUrl: 'https://www.facebook.com/share/1BtaGEdpLq/?mibextid=wwXIfr',
  beetlePageName: 'Wonder Beetle',
  beetlePageUrl: 'https://www.facebook.com/profile.php?id=61595574350805&mibextid=wwXIfr&mibextid=wwXIfr',
  instagramHandle: '@wonder_beetle_',
  instagramUrl: 'https://www.instagram.com/wonder_beetle_?dmpr=a25idzIwdWV5cTYx&utm_source=qr',
  tiktokHandle: '@wonder.beetle',
  tiktokUrl: 'https://www.tiktok.com/@wonder.beetle?_r=1&_t=ZS-9BhEZo5dezN'
};

function loadContact(): ContactInfoData {
  try {
    if (fs.existsSync(CONTACT_FILE)) {
      const data = JSON.parse(fs.readFileSync(CONTACT_FILE, "utf-8"));
      return { ...defaultContactInfo, ...data };
    }
  } catch (err) {
    console.error("Error reading contact.json:", err);
  }
  return { ...defaultContactInfo };
}

function saveContact(contact: ContactInfoData) {
  try {
    fs.writeFileSync(CONTACT_FILE, JSON.stringify(contact, null, 2), "utf-8");
  } catch (err) {
    console.error("Error saving contact.json:", err);
  }
}

let storeContactInfo = loadContact();

interface StatsData {
  visitorCount: number;
  lastUpdated?: string;
}

function loadStats(): StatsData {
  try {
    if (fs.existsSync(STATS_FILE)) {
      const data = JSON.parse(fs.readFileSync(STATS_FILE, "utf-8"));
      if (typeof data.visitorCount === "number" && data.visitorCount >= 200) {
        return data;
      }
    }
  } catch (err) {
    console.error("Error reading stats.json:", err);
  }
  const defaultStats: StatsData = { visitorCount: 200, lastUpdated: new Date().toISOString() };
  try {
    fs.writeFileSync(STATS_FILE, JSON.stringify(defaultStats, null, 2), "utf-8");
  } catch (e) {
    console.error("Error writing default stats:", e);
  }
  return defaultStats;
}

function saveStats(stats: StatsData) {
  try {
    stats.lastUpdated = new Date().toISOString();
    fs.writeFileSync(STATS_FILE, JSON.stringify(stats, null, 2), "utf-8");
  } catch (err) {
    console.error("Error saving stats.json:", err);
  }
}

let siteStats = loadStats();

const defaultProducts: ProductData[] = [
  {
    id: 'set-1',
    name: 'เซท 1: ด้วง 5 เขาเขาสั้น (เซ็ตพร้อมตั้งโชว์)',
    subname: 'Ready-to-Display Gift Set',
    category: 'display_set',
    price: 399,
    originalPrice: 499,
    stock: 7,
    remainingAlert: 'เหลือน้อย • พร้อมจัดส่ง',
    badge: 'Ready To Display',
    isBestSeller: false,
    description: 'เซ็ตของขวัญพร้อมตั้งโชว์ บรรจุในถุงกระดาษหน้าต่างใสผูกโบว์สีทองสุดหรู ภายในครบจบ: เปลือกไม้ ขี้เลื่อย อ้อย และเยลลี่',
    longDescription: 'กว่างซางเหนือเพศผู้ฟอร์มเขาสั้น (Minor Form) โครงสร้างบึกบึน แข็งแรง ว่องไว อายุยืนยาว',
    image: '/images/user_upload_set1_1.jpg',
    galleryImages: [
      '/images/user_upload_set1_1.jpg',
      '/images/user_upload_set1_2.jpg',
      '/images/user_upload_set1_3.jpg',
      '/images/set1_short_1.jpg',
      '/images/set1_short_2.jpg',
      '/images/set1_short_3.jpg'
    ]
  },
  {
    id: 'set-2',
    name: 'เซท 2: ด้วง 5 เขาเขายาว (ตัวท็อปประกวด)',
    subname: 'Premium Long Horn (Masterpiece)',
    category: 'horned_beetle',
    price: 499,
    originalPrice: 690,
    stock: 2,
    remainingAlert: 'Only 2 Left • โควต้าพิเศษ',
    badge: 'Masterpiece',
    isBestSeller: true,
    description: 'เกรดคัดพิเศษ เขายาวเรียวสวยงาม ครบ 5 แฉกสมบูรณ์แบบ ไซส์ใหญ่ ฟอร์มประกวด',
    longDescription: 'กว่างซางเหนือเพศผู้ฟอร์มเขายาวพิเศษ (Major Form) สุดยอดความภูมิใจของนักสะสมแมลงปีกแข็งระดับประเทศ',
    image: '/images/user_upload_set2_1.jpg',
    galleryImages: [
      '/images/user_upload_set2_1.jpg',
      '/images/user_upload_set2_2.jpg',
      '/images/user_upload_set2_3.jpg',
      '/images/user_upload_set2_4.jpg',
      '/images/สั้นยาว ใหญ่.jfif',
      '/images/Gemini_Generated_Image_9px4ih9px4ih9px4.jfif',
      '/images/ยาว3.jfif',
      '/images/ยาว4.jfif'
    ]
  },
  {
    id: 'stag-rainbow',
    name: 'ด้วงคีมสายรุ้ง (Rainbow Stag Beetle)',
    subname: 'Phalacrognathus muelleri • Gem of Queensland',
    category: 'stag_beetle',
    price: 890,
    originalPrice: 1200,
    stock: 4,
    remainingAlert: 'หายาก • อัญมณีแห่งวงการด้วง',
    badge: 'Rare Exotic Gem',
    isBestSeller: true,
    description: 'อัญมณีมีชีวิตที่งดงามที่สุดในโลก เปลือกปีกสะท้อนแสงเหลือบสีรุ้ง แดงทับทิม เขียวมรกต และทองแดง',
    longDescription: 'ด้วงคีมสายรุ้ง (Phalacrognathus muelleri) ถือเป็นสุดยอดด้วงคีมที่ผู้สะสมทั่วโลกต้องมีไว้ในครอบครอง',
    image: '/images/stag_rainbow.jpg',
    galleryImages: ['/images/stag_rainbow.jpg', '/images/stag_golden.jpg', '/images/beetle_atlas.jpg']
  },
  {
    id: 'stag-giraffa',
    name: 'ด้วงคีมฟันเลื่อย (Sawtooth Giraffe Stag)',
    subname: 'Prosopocoilus giraffa • Giant Sawtooth Jaws',
    category: 'stag_beetle',
    price: 590,
    originalPrice: 790,
    stock: 5,
    remainingAlert: 'คีมยาวฟันเลื่อยคมกริบ',
    badge: 'Monster Pincers',
    isBestSeller: true,
    description: 'ราชาด้วงคีมที่ยาวที่สุดในโลก คีมหน้ายาวใหญ่ดั่งคอยีราฟ เรียงรายด้วยซี่ฟันเลื่อยแหลมคม',
    longDescription: 'ด้วงคีมฟันเลื่อย (Prosopocoilus giraffa) มีจุดเด่นที่คีมขนาดมหึมาเรียงด้วยฟันเลื่อยละเอียด',
    image: '/images/stag_sawtooth.jpg',
    galleryImages: ['/images/stag_sawtooth.jpg', '/images/stag_rainbow.jpg', '/images/stag_golden.jpg']
  },
  {
    id: 'stag-golden',
    name: 'ด้วงคีมกวางเหลือง & ระมั่งเหลือง',
    subname: 'Cyclommatus metallifer / Odontolabis femoralis',
    category: 'stag_beetle',
    price: 650,
    originalPrice: 850,
    stock: 3,
    remainingAlert: 'ปีกสีทองแชมเปญ • ยอดนิยม',
    badge: 'Golden Champagne',
    isBestSeller: false,
    description: 'ความงดงามระดับพรีเมียมด้วยสีปีกและลำตัวสีทองแชมเปญเงางาม คีมยาวเรียวได้สัดส่วนทองคำ',
    longDescription: 'ด้วงคีมกวางเหลือง (Cyclommatus metallifer / Odontolabis) โดดเด่นด้วยเมทัลลิกสีทองสว่าง',
    image: '/images/stag_golden.jpg',
    galleryImages: ['/images/stag_golden.jpg', '/images/stag_sawtooth.jpg', '/images/stag_rainbow.jpg']
  },
  {
    id: 'beetle-atlas',
    name: 'ด้วง 3 เขาแอสลาส (Atlas Three-Horned)',
    subname: 'Chalcosoma atlas • Titan of Sumatra',
    category: 'horned_beetle',
    price: 690,
    originalPrice: 890,
    stock: 4,
    remainingAlert: 'เกราะเหล็ก 3 เขา • ทรงพลัง',
    badge: 'Heavyweight Titan',
    isBestSeller: true,
    description: 'ยักษ์ใหญ่แห่งพงไพร 3 เขาแหลมคมยาวดั่งหอกสามง่าม เปลือกเกราะสีดำอมเขียวเมทัลลิกหนาแน่น',
    longDescription: 'ด้วง 3 เขาแอสลาส (Chalcosoma atlas) เจ้าของฉายาเทพไททันแห่งป่าเมืองร้อน',
    image: '/images/beetle_atlas.jpg',
    galleryImages: ['/images/beetle_atlas.jpg', '/images/user_upload_set2_1.jpg', '/images/stag_sawtooth.jpg']
  },
  {
    id: 'flower-jumnos',
    name: 'ด้วงดอกไม้ขาแดงหิมาลัย (Jumnos Flower)',
    subname: 'Jumnos ruckeri • Himalayan Emerald Velvet',
    category: 'flower_beetle',
    price: 590,
    originalPrice: 750,
    stock: 3,
    remainingAlert: 'สีสดสะดุดตา • กำมะหยี่มรกต',
    badge: 'Vibrant Colors',
    isBestSeller: false,
    description: 'ศิลปะแห่งธรรมชาติ ปีกสีเขียวมรกตผิวกำมะหยี่เนียนนุ่ม ตัดกับส่วนหัว อก และขายาวสีแดงเพลิงสดใส',
    longDescription: 'ด้วงดอกไม้ขาแดงหิมาลัย (Jumnos ruckeri) เป็นด้วงดอกไม้ขนาดใหญ่ที่หายากและงดงาม',
    image: '/images/flower_jumnos.jpg',
    galleryImages: ['/images/flower_jumnos.jpg', '/images/stag_rainbow.jpg', '/images/user_upload_set1_1.jpg']
  },
  {
    id: 'beetle-mushiking',
    name: 'ด้วงญี่ปุ่นมูชิคิงแดง (Japanese Red Rhinoceros)',
    subname: 'Allomyrina dichotoma • Red Morph Legend',
    category: 'horned_beetle',
    price: 550,
    originalPrice: 720,
    stock: 5,
    remainingAlert: 'ตำนานมูชิคิง • เขาคู่แยกแฉก',
    badge: 'Japanese Legend',
    isBestSeller: true,
    description: 'ด้วงกว่างญี่ปุ่นพันธุ์แท้คัดสีแดงพิเศษ (Red Morph) เขาหน้าผากแยกสองง่ามปลายแฉกสง่างาม',
    longDescription: 'ด้วงกว่างญี่ปุ่นมูชิคิงแดง (Allomyrina dichotoma) ได้รับการขนานนามว่า "คาบูโตะมูชิ" ในประเทศญี่ปุ่น',
    image: '/images/hero.jpg',
    galleryImages: ['/images/hero.jpg', '/images/beetle_atlas.jpg', '/images/user_upload_set2_1.jpg']
  },
  {
    id: 'stag-astacoides',
    name: 'ด้วงคีมแดง (Red Stag Beetle)',
    subname: 'Prosopocoilus astacoides • Crimson Horns',
    category: 'stag_beetle',
    price: 450,
    originalPrice: 590,
    stock: 4,
    remainingAlert: 'สีแดงชาด • คีมโค้งมน',
    badge: 'Crimson Hunter',
    isBestSeller: false,
    description: 'สีสันร้อนแรงดั่งไฟ ลำตัวและคีมมีเฉดสีแดงส้มถึงแดงเข้มสะดุดตา คีมโค้งเรียวสวยงาม',
    longDescription: 'ด้วงคีมแดง (Prosopocoilus astacoides) มีจุดเด่นคือสีสันบนตัวที่ออกโทนสีแดงชาด',
    image: '/images/set1_short_1.jpg',
    galleryImages: ['/images/set1_short_1.jpg', '/images/stag_rainbow.jpg', '/images/stag_sawtooth.jpg']
  },
  {
    id: 'stag-neolucanus',
    name: 'ด้วงคีมนีโ (Neolucanus Stag Beetle)',
    subname: 'Neolucanus saundersi • Gold Winged Classic',
    category: 'stag_beetle',
    price: 420,
    originalPrice: 550,
    stock: 3,
    remainingAlert: 'ปีกสีทองขอบดำ • สุดคลาสสิก',
    badge: 'Classic Beauty',
    isBestSeller: false,
    description: 'ปีกสีเหลืองอำพันตัดขอบดำเข้ม คีมสั้นหนาบึกบึน ลำตัวแน่นทรงพลัง เดินสงบนิ่ง',
    longDescription: 'ด้วงคีมนีโ (Neolucanus saundersi) เป็นด้วงดินในตระกูลด้วงคีมที่มีเสน่ห์เฉพาะตัว',
    image: '/images/set1_short_2.jpg',
    galleryImages: ['/images/set1_short_2.jpg', '/images/stag_golden.jpg', '/images/set1_short_3.jpg']
  },
  {
    id: 'stag-siva',
    name: 'ด้วงคีมซิว่า (Siva Stag Beetle)',
    subname: 'Dorcus siva • Armored Tank of Asia',
    category: 'stag_beetle',
    price: 480,
    originalPrice: 620,
    stock: 4,
    remainingAlert: 'คีมหนาบึกบึน • แรงหนีบมหาศาล',
    badge: 'Armored Tank',
    isBestSeller: false,
    description: 'นักรบเกราะดำผู้ทรงพลังในสกุล Dorcus คีมหนาฟันในใหญ่ ลำตัวกว้างแบนแข็งแกร่งดั่งรถถัง',
    longDescription: 'ด้วงคีมซิว่า (Dorcus siva) อยู่ในตระกูลด้วงคีมเคียวใหญ่ที่มีอายุยืนที่สุดชนิดหนึ่ง',
    image: '/images/stag_sawtooth.jpg',
    galleryImages: ['/images/stag_sawtooth.jpg', '/images/set1_short_1.jpg']
  },
  {
    id: 'beetle-gideon-thai',
    name: 'ด้วงกว่างชนไทย (Siamese Rhinoceros Beetle)',
    subname: 'Xylotrupes gideon • Warrior of Northern Thailand',
    category: 'horned_beetle',
    price: 320,
    originalPrice: 420,
    stock: 6,
    remainingAlert: 'นักสู้ล้านนา • คึกคักแข็งแรง',
    badge: 'Siamese Warrior',
    isBestSeller: true,
    description: 'ตำนานกว่างชนแห่งล้านนา เขาบนเขาล่างโค้งสบกันดั่งคีมยักษ์ สีดำเงาอมน้ำตาลเข้ม',
    longDescription: 'กว่างชน (Xylotrupes gideon) แมลงนักสู้ประจำวัฒนธรรมภาคเหนือ ตัวผู้มีเขาคีบบนล่างที่แข็งแกร่ง',
    image: '/images/set1.jpg',
    galleryImages: ['/images/set1.jpg', '/images/hero.jpg', '/images/set2.jpg']
  },
  {
    id: 'beetle-gideon-indo',
    name: 'ด้วงกว่างชนอินโด (Indonesian Fighting Giant)',
    subname: 'Xylotrupes sumatrensis • Velvet Giant',
    category: 'horned_beetle',
    price: 490,
    originalPrice: 650,
    stock: 4,
    remainingAlert: 'ไซส์ยักษ์ • ขนกำมะหยี่สีทองแดง',
    badge: 'Jumbo Fighter',
    isBestSeller: false,
    description: 'กว่างชนไซส์ยักษ์จากอินโดนีเซีย ลำตัวใหญ่หนากว่ากว่างไทย ปกคลุมด้วยขนกำมะหยี่สีน้ำตาลทองแดงละเอียด',
    longDescription: 'กว่างชนอินโด (Xylotrupes sumatrensis) เป็นชนิดพันธุ์กว่างชนที่มีขนาดใหญ่เป็นอันดับต้นๆ',
    image: '/images/set2_long_1.jpg',
    galleryImages: ['/images/set2_long_1.jpg', '/images/beetle_atlas.jpg', '/images/set2.jpg']
  },
  {
    id: 'set-3',
    name: 'เซท 3: ตัวเมียกว่าง 5 เขา (สายพันธุ์เพาะขยาย)',
    subname: 'Eupatorus gracilicornis (Female Breeding)',
    category: 'female',
    price: 190,
    originalPrice: 290,
    stock: 5,
    remainingAlert: 'สายเลือดแท้ • พร้อมผสม',
    badge: 'Breeding Essential',
    isBestSeller: false,
    description: 'แข็งแรง ปราดเปรียว สายเลือดดีเยี่ยม เหมาะสำหรับนำไปเพาะพันธุ์เพื่อสร้างสายเลือดเกรดพรีเมียมในรุ่นต่อไป ผสมติดง่าย ไข่ดก',
    longDescription: 'เพศเมียกว่างซางเหนือคัดไซส์ใหญ่พิเศษ น้ำหนักตัวดี ลำตัวแน่น ผิวเปลือกปีกเรียบเงา ขาแข็งแรง เล็บเกาะเหนียวแน่น',
    image: '/images/set3.jpg',
    galleryImages: ['/images/set3.jpg', '/images/set1.jpg', '/images/set2.jpg']
  }
];

function loadProducts(): ProductData[] {
  try {
    if (fs.existsSync(STOCK_FILE)) {
      const data = fs.readFileSync(STOCK_FILE, "utf-8");
      return JSON.parse(data);
    }
  } catch (err) {
    console.error("Error reading stock file:", err);
  }
  return defaultProducts;
}

function saveProducts(products: ProductData[]) {
  try {
    fs.writeFileSync(STOCK_FILE, JSON.stringify(products, null, 2));
  } catch (err) {
    console.error("Error saving stock file:", err);
  }
}

function loadOrders(): OrderData[] {
  try {
    if (fs.existsSync(ORDERS_FILE)) {
      const data = fs.readFileSync(ORDERS_FILE, "utf-8");
      return JSON.parse(data);
    }
  } catch (err) {
    console.error("Error reading orders file:", err);
  }
  return [];
}

function saveOrders(orders: OrderData[]) {
  try {
    fs.writeFileSync(ORDERS_FILE, JSON.stringify(orders, null, 2));
  } catch (err) {
    console.error("Error saving orders file:", err);
  }
}

let products = loadProducts();
let orders = loadOrders();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: "50mb" }));
  app.use(express.urlencoded({ extended: true, limit: "50mb" }));

  // Static uploads directory with cache optimization
  if (!fs.existsSync(UPLOADS_DIR)) {
    fs.mkdirSync(UPLOADS_DIR, { recursive: true });
  }
  const staticUploadOptions = { maxAge: "30d", etag: true };
  app.use("/uploads", express.static(UPLOADS_DIR, staticUploadOptions));
  app.use("/public/uploads", express.static(UPLOADS_DIR, staticUploadOptions));

  // Static images directory supporting all image formats including .jfif, .webp, .jpg, .png
  const IMAGES_DIR = path.join(process.cwd(), "public", "images");
  if (fs.existsSync(IMAGES_DIR)) {
    app.use(
      "/images",
      express.static(IMAGES_DIR, {
        maxAge: "30d",
        etag: true,
        setHeaders: (res, filePath) => {
          if (filePath.endsWith(".jfif")) {
            res.setHeader("Content-Type", "image/jpeg");
          }
        },
      })
    );
  }

  const RESOLVED_UPLOADS_DIR = path.resolve(UPLOADS_DIR);
  const ALLOWED_IMAGE_EXTS = new Set(["jpg", "png", "webp", "gif"]);

  // Helper for saving an image buffer to disk asynchronously with strict path confinement
  async function saveBase64Image(
    image: string,
    name?: string,
    mediaId?: string
  ): Promise<{ url: string; filename: string; size: number; mediaId?: string }> {
    if (!image || typeof image !== "string") {
      throw new Error("กรุณาเลือกไฟล์ภาพ");
    }

    // Already public URL
    if (image.startsWith("http://") || image.startsWith("https://") || image.startsWith("/uploads/")) {
      return { url: image, filename: "", size: 0 };
    }

    const cleanMediaId =
      typeof mediaId === "string" && /^[a-zA-Z0-9_-]{1,128}$/.test(mediaId) ? mediaId : undefined;

    if (image.startsWith("data:image/")) {
      const commaIndex = image.indexOf(",");
      if (commaIndex !== -1) {
        const metaPart = image.substring(5, commaIndex);
        const rawMime = metaPart.split(";")[0] || "image/jpeg";
        const rawExt = rawMime.split("/")[1] || "jpg";
        let cleanExt = rawExt.toLowerCase().replace(/[^a-z0-9]/g, "");
        if (cleanExt === "jpeg") cleanExt = "jpg";
        if (!ALLOWED_IMAGE_EXTS.has(cleanExt)) cleanExt = "jpg";

        const base64Data = image.substring(commaIndex + 1);
        const buffer = Buffer.from(base64Data, "base64");
        if (buffer.length === 0) {
          throw new Error("ไฟล์รูปภาพว่างเปล่า");
        }
        if (buffer.length > 10 * 1024 * 1024) {
          throw new Error("ไฟล์รูปภาพมีขนาดใหญ่เกิน 10MB");
        }

        const safeName = (name || "beetle").replace(/[^a-zA-Z0-9_-]/g, "_").slice(0, 60);
        const filename = cleanMediaId
          ? `${cleanMediaId}.${cleanExt}`
          : `${safeName}-${Date.now()}-${Math.floor(1000 + Math.random() * 90000)}.${cleanExt}`;
        const filepath = path.resolve(RESOLVED_UPLOADS_DIR, filename);

        if (!filepath.startsWith(RESOLVED_UPLOADS_DIR + path.sep)) {
          throw new Error("Invalid file path");
        }

        await fs.promises.writeFile(filepath, buffer);
        console.log(`[Upload] Image saved: ${filename} (${buffer.length} bytes)`);

        const publicUrl = cleanMediaId
          ? `/uploads/${filename}?mid=${cleanMediaId}`
          : `/uploads/${filename}`;

        return {
          url: publicUrl,
          filename,
          size: buffer.length,
          mediaId: cleanMediaId,
        };
      }
    }

    // Raw base64 fallback
    const buffer = Buffer.from(image, "base64");
    if (buffer.length > 50 && buffer.length <= 10 * 1024 * 1024) {
      const safeName = (name || "beetle").replace(/[^a-zA-Z0-9_-]/g, "_").slice(0, 60);
      const filename = cleanMediaId
        ? `${cleanMediaId}.jpg`
        : `${safeName}-${Date.now()}-${Math.floor(1000 + Math.random() * 90000)}.jpg`;
      const filepath = path.resolve(RESOLVED_UPLOADS_DIR, filename);
      if (!filepath.startsWith(RESOLVED_UPLOADS_DIR + path.sep)) {
        throw new Error("Invalid file path");
      }
      await fs.promises.writeFile(filepath, buffer);
      const publicUrl = cleanMediaId
        ? `/uploads/${filename}?mid=${cleanMediaId}`
        : `/uploads/${filename}`;
      return { url: publicUrl, filename, size: buffer.length, mediaId: cleanMediaId };
    }

    throw new Error("รูปแบบข้อมูลรูปภาพไม่ถูกต้อง");
  }

  // API Routes
  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok", timestamp: new Date().toISOString() });
  });

  // Visitor Counter: starts at 200, increments to 201, 202...
  app.get("/api/visitor-count", (_req, res) => {
    res.json({ success: true, count: siteStats.visitorCount });
  });

  app.post("/api/visitor-count/increment", (_req, res) => {
    siteStats.visitorCount = Math.max(200, siteStats.visitorCount) + 1;
    saveStats(siteStats);
    res.json({ success: true, count: siteStats.visitorCount });
  });

  // Get & Update Store Contact / Social Media Channels
  app.get("/api/contact", (_req, res) => {
    res.json({ success: true, contact: storeContactInfo });
  });

  app.post("/api/contact", (req, res) => {
    try {
      const payload = req.body || {};
      const sanitizeStr = (val: unknown, fallback: string, maxLen = 300) =>
        typeof val === "string" ? val.trim().slice(0, maxLen) : fallback;

      const phone = sanitizeStr(payload.phone, storeContactInfo.phone, 40);
      const phoneClean = phone.replace(/[^0-9+]/g, "") || storeContactInfo.phoneClean;

      storeContactInfo = {
        phone,
        phoneClean,
        lineId: sanitizeStr(payload.lineId, storeContactInfo.lineId, 80),
        lineUrl: sanitizeStr(payload.lineUrl, storeContactInfo.lineUrl, 500),
        facebookName: sanitizeStr(payload.facebookName, storeContactInfo.facebookName, 120),
        facebookUrl: sanitizeStr(payload.facebookUrl, storeContactInfo.facebookUrl, 500),
        beetlePageName: sanitizeStr(payload.beetlePageName, storeContactInfo.beetlePageName, 120),
        beetlePageUrl: sanitizeStr(payload.beetlePageUrl, storeContactInfo.beetlePageUrl, 500),
        instagramHandle: sanitizeStr(payload.instagramHandle, storeContactInfo.instagramHandle, 120),
        instagramUrl: sanitizeStr(payload.instagramUrl, storeContactInfo.instagramUrl, 500),
        tiktokHandle: sanitizeStr(payload.tiktokHandle, storeContactInfo.tiktokHandle, 120),
        tiktokUrl: sanitizeStr(payload.tiktokUrl, storeContactInfo.tiktokUrl, 500),
      };

      saveContact(storeContactInfo);
      res.json({ success: true, contact: storeContactInfo });
    } catch (err: any) {
      res.status(500).json({ success: false, message: err?.message || "บันทึกช่องทางติดต่อไม่สำเร็จ" });
    }
  });

  // High-Speed Single Image Upload (Async non-blocking)
  app.post("/api/upload-image", async (req, res) => {
    try {
      const { image, name, mediaId } = req.body;
      const result = await saveBase64Image(image, name, mediaId);
      return res.json({
        success: true,
        url: result.url,
        filename: result.filename,
        size: result.size,
        mediaId: result.mediaId,
      });
    } catch (err: any) {
      console.error("Upload error:", err);
      res.status(500).json({ success: false, message: err.message || "อัปโหลดภาพไม่สำเร็จ" });
    }
  });

  // High-Speed Batch Image Upload (Parallel multi-file processing)
  app.post("/api/upload-images", async (req, res) => {
    try {
      const { images } = req.body; // Array of { image: string, name?: string, mediaId?: string }
      if (!Array.isArray(images) || images.length === 0) {
        return res.status(400).json({ success: false, message: "ไม่มีรูปภาพที่ส่งมา" });
      }

      const results = await Promise.all(
        images.map(async (item: { image: string; name?: string; mediaId?: string }, idx: number) => {
          try {
            return await saveBase64Image(item.image, item.name || `img-${idx}`, item.mediaId);
          } catch (err) {
            console.warn(`[BatchUpload] Item ${idx} failed:`, err);
            return {
              url: item.mediaId ? `media://${item.mediaId}` : item.image,
              filename: "",
              size: 0,
              mediaId: item.mediaId,
            };
          }
        })
      );

      return res.json({
        success: true,
        urls: results.map((r) => r.url),
        results,
      });
    } catch (err: any) {
      console.error("Batch upload error:", err);
      res.status(500).json({ success: false, message: err.message || "อัปโหลดรูปภาพไม่สำเร็จ" });
    }
  });

  // Get products with real-time stock
  app.get("/api/products", (_req, res) => {
    res.json({ success: true, products });
  });

  // Real-time stock counts only (lightweight polling)
  app.get("/api/stock", (_req, res) => {
    const stockMap: Record<string, number> = {};
    products.forEach((p) => {
      stockMap[p.id] = p.stock;
    });
    res.json({ success: true, stock: stockMap, lastUpdated: new Date().toISOString() });
  });

  // Admin update product stock, gallery images, details
  app.post("/api/products/update", async (req, res) => {
    const {
      id,
      stock,
      price,
      originalPrice,
      name,
      subname,
      badge,
      isBestSeller,
      description,
      longDescription,
      image,
      galleryImages,
      specs,
      inBoxIncludes,
      updatedAt,
      availabilityStatus,
      expectedArrival,
    } = req.body;

    const index = products.findIndex((p) => p.id === id);
    if (index === -1) {
      return res.status(404).json({ success: false, message: "Product not found" });
    }

    if (stock !== undefined) products[index].stock = Math.max(0, parseInt(stock, 10));
    if (price !== undefined) products[index].price = parseFloat(price);
    if (originalPrice !== undefined) products[index].originalPrice = parseFloat(originalPrice);
    if (name !== undefined) products[index].name = name;
    if (subname !== undefined) products[index].subname = subname;
    if (badge !== undefined) products[index].badge = badge;
    if (isBestSeller !== undefined) products[index].isBestSeller = Boolean(isBestSeller);
    if (description !== undefined) products[index].description = description;
    if (longDescription !== undefined) products[index].longDescription = longDescription;
    if (availabilityStatus !== undefined) {
      if (availabilityStatus === '' || availabilityStatus === null) {
        delete products[index].availabilityStatus;
      } else if (['in_stock', 'low_stock', 'out_of_stock', 'coming_soon'].includes(availabilityStatus)) {
        products[index].availabilityStatus = availabilityStatus;
      }
    }
    if (expectedArrival !== undefined) {
      products[index].expectedArrival = typeof expectedArrival === 'string' ? expectedArrival.slice(0, 120) : undefined;
    }
    
    // Auto-persist cover image to disk if sent as base64 (skip transient blob: URLs)
    if (image !== undefined && typeof image === "string" && !image.startsWith("blob:")) {
      if (image.startsWith("data:image/")) {
        try {
          const saved = await saveBase64Image(image, `${id}-cover`);
          products[index].image = saved.url;
        } catch (e) {
          products[index].image = image;
        }
      } else {
        products[index].image = image;
      }
    }

    // Auto-persist gallery images to disk if sent as base64 (strip transient blob: URLs)
    if (galleryImages !== undefined && Array.isArray(galleryImages)) {
      const persistedGallery: string[] = [];
      for (let i = 0; i < galleryImages.length; i++) {
        const gImg = galleryImages[i];
        if (typeof gImg !== "string" || !gImg || gImg.startsWith("blob:")) continue;
        if (gImg.startsWith("data:image/")) {
          try {
            const saved = await saveBase64Image(gImg, `${id}-gallery-${i}`);
            persistedGallery.push(saved.url);
          } catch (e) {
            persistedGallery.push(gImg);
          }
        } else {
          persistedGallery.push(gImg);
        }
      }
      products[index].galleryImages = persistedGallery;
    }

    if (specs !== undefined) products[index].specs = { ...products[index].specs, ...specs };
    if (inBoxIncludes !== undefined && Array.isArray(inBoxIncludes)) {
      products[index].inBoxIncludes = inBoxIncludes;
    }

    (products[index] as ProductData & { updatedAt?: string }).updatedAt =
      typeof updatedAt === "string" && updatedAt ? updatedAt : new Date().toISOString();

    if (products[index].availabilityStatus === 'coming_soon') {
      products[index].remainingAlert = products[index].expectedArrival || 'เร็วๆ นี้ · เปิดจองคิว';
    } else if (products[index].availabilityStatus === 'out_of_stock' || products[index].stock === 0) {
      products[index].remainingAlert = 'สินค้าหมดชั่วคราว';
    } else if (products[index].stock <= 2 && products[index].stock > 0) {
      products[index].remainingAlert = `Only ${products[index].stock} Left`;
    } else {
      products[index].remainingAlert = undefined;
    }

    saveProducts(products);
    res.json({ success: true, product: products[index] });
  });

  // Reset stock to default (Admin utility)
  app.post("/api/admin/reset-stock", (_req, res) => {
    products = defaultProducts.map((p) => ({ ...p }));
    saveProducts(products);
    res.json({ success: true, products });
  });

  // Place order & atomically decrement stock
  app.post("/api/orders", async (req, res) => {
    const {
      customerName,
      customerPhone,
      customerAddress,
      notes,
      paymentMethod,
      items,
      subtotal,
      discountAmount,
      shippingFee,
      totalAmount,
      couponCode,
      slipImage
    } = req.body;

    if (!customerName || !customerPhone || !items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ success: false, message: "ข้อมูลการสั่งซื้อไม่ครบถ้วน" });
    }

    // Check stock availability for all items first
    for (const item of items) {
      const prod = products.find((p) => p.id === item.productId);
      if (!prod) {
        return res.status(400).json({ success: false, message: `ไม่พบสินค้ารหัส ${item.productId}` });
      }
      if (prod.stock < item.quantity) {
        return res.status(400).json({
          success: false,
          message: `ขออภัย สินค้า "${prod.name}" เหลือเพียง ${prod.stock} ชิ้น ไม่เพียงพอต่อคำสั่งซื้อ (${item.quantity} ชิ้น)`
        });
      }
    }

    // Decrement stock atomically
    for (const item of items) {
      const prod = products.find((p) => p.id === item.productId)!;
      prod.stock -= item.quantity;
      if (prod.stock <= 2 && prod.stock > 0) {
        prod.remainingAlert = `Only ${prod.stock} Left`;
      } else if (prod.stock === 0) {
        prod.remainingAlert = 'สินค้าหมดชั่วคราว';
      }
    }
    saveProducts(products);

    // Auto-save slip to permanent disk if provided as base64
    let savedSlipUrl = slipImage;
    if (slipImage && typeof slipImage === "string" && slipImage.startsWith("data:image/")) {
      try {
        const saved = await saveBase64Image(slipImage, `slip-${Date.now()}`);
        savedSlipUrl = saved.url;
      } catch (slipErr) {
        console.warn("[Orders] Slip image save error, keeping data as-is:", slipErr);
      }
    }

    // Create order record
    const newOrder: OrderData = {
      id: `EUP-${Date.now().toString().slice(-6)}-${Math.floor(100 + Math.random() * 900)}`,
      createdAt: new Date().toISOString(),
      customerName,
      customerPhone,
      customerAddress: customerAddress || 'สั่งซื้อผ่าน LINE Official',
      notes,
      paymentMethod: paymentMethod || 'promptpay',
      items,
      subtotal: subtotal || 0,
      discountAmount: discountAmount || 0,
      shippingFee: shippingFee || 0,
      totalAmount: totalAmount || 0,
      couponCode,
      slipImage: savedSlipUrl,
      status: savedSlipUrl ? 'paid_verified' : (paymentMethod === 'line' ? 'pending_payment' : 'paid_verified')
    };

    orders.unshift(newOrder);
    saveOrders(orders);

    res.json({
      success: true,
      message: "สั่งซื้อสำเร็จ ระบบตัดสต็อกสินค้าเรียบร้อยแล้ว",
      order: newOrder,
      updatedStock: products.map((p) => ({ id: p.id, stock: p.stock }))
    });
  });

  // Get orders list (Admin)
  app.get("/api/orders", (_req, res) => {
    res.json({ success: true, orders });
  });

  // Update order status (Admin)
  app.post("/api/orders/:id/status", (req, res) => {
    const { id } = req.params;
    const { status, trackingNumber } = req.body;
    const order = orders.find((o) => o.id === id);
    if (!order) {
      return res.status(404).json({ success: false, message: "Order not found" });
    }

    if (status) order.status = status;
    if (trackingNumber) order.trackingNumber = trackingNumber;

    saveOrders(orders);
    res.json({ success: true, order });
  });

  // Delete single order (Admin)
  app.delete("/api/orders/:id", (req, res) => {
    const { id } = req.params;
    orders = orders.filter((o) => o.id !== id);
    saveOrders(orders);
    res.json({ success: true, message: `ลบออเดอร์ ${id} สำเร็จ`, remainingCount: orders.length });
  });

  // Clear all orders (Admin)
  app.post("/api/orders/clear", (_req, res) => {
    orders = [];
    saveOrders(orders);
    res.json({ success: true, message: "ล้างรายการคำสั่งซื้อทั้งหมดสำเร็จ", remainingCount: 0 });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
