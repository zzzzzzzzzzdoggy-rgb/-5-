import { AvailabilityStatus, ContactInfo, Product } from '../types';

export interface ResolvedAvailability {
  status: AvailabilityStatus;
  label: string;
  detailText: string;
  canPurchase: boolean;
  priority: number;
  textColor: string;
  dotColor: string;
  borderColor: string;
  surfaceTint: string;
}

export function getProductAvailability(product: Product): ResolvedAvailability {
  const explicit = product.availabilityStatus;
  const stock = Math.max(0, Number(product.stock) || 0);

  let status: AvailabilityStatus;
  if (explicit === 'coming_soon') {
    status = 'coming_soon';
  } else if (explicit === 'out_of_stock' || (stock <= 0 && !explicit)) {
    status = 'out_of_stock';
  } else if (explicit === 'low_stock' || (stock > 0 && stock <= 2 && explicit !== 'in_stock')) {
    status = stock <= 0 ? 'out_of_stock' : 'low_stock';
  } else if (stock <= 0) {
    status = 'out_of_stock';
  } else if (stock <= 2) {
    status = 'low_stock';
  } else {
    status = 'in_stock';
  }

  if (status === 'coming_soon') {
    return {
      status,
      label: 'เร็วๆ นี้',
      detailText: product.expectedArrival?.trim() || 'เปิดจองคิวล่วงหน้า',
      canPurchase: false,
      priority: 3,
      textColor: 'text-sky-300',
      dotColor: 'bg-sky-400',
      borderColor: 'border-sky-500/35',
      surfaceTint: 'bg-sky-950/60',
    };
  }

  if (status === 'out_of_stock') {
    return {
      status,
      label: 'หมดชั่วคราว',
      detailText: product.expectedArrival?.trim() || 'รอบใหม่กำลังอนุบาล · ทักจองคิวได้',
      canPurchase: false,
      priority: 4,
      textColor: 'text-zinc-300',
      dotColor: 'bg-zinc-500',
      borderColor: 'border-zinc-700/80',
      surfaceTint: 'bg-zinc-900/90',
    };
  }

  if (status === 'low_stock') {
    return {
      status,
      label: `ใกล้หมด · เหลือ ${stock} ตัว`,
      detailText: `เหลือเพียง ${stock} ตัวสุดท้าย`,
      canPurchase: true,
      priority: 2,
      textColor: 'text-amber-300',
      dotColor: 'bg-amber-400',
      borderColor: 'border-amber-500/40',
      surfaceTint: 'bg-amber-950/60',
    };
  }

  return {
    status: 'in_stock',
    label: `พร้อมส่ง (${stock} ตัว)`,
    detailText: `มีของพร้อมจัดส่ง ${stock} ตัว`,
    canPurchase: true,
    priority: 1,
    textColor: 'text-emerald-300',
    dotColor: 'bg-[#00B900]',
    borderColor: 'border-emerald-500/35',
    surfaceTint: 'bg-emerald-950/60',
  };
}

export interface ParsedSizeScale {
  minMm: number;
  maxMm: number;
  displayLabel: string;
  barPercent: number;
  sizeClassLabel: string;
}

export function parseBeetleSize(sizeText?: string): ParsedSizeScale {
  const fallback: ParsedSizeScale = {
    minMm: 55,
    maxMm: 65,
    displayLabel: '55–65 mm',
    barPercent: 65,
    sizeClassLabel: 'ขนาดกลาง',
  };

  if (!sizeText) return fallback;

  const matches = sizeText.match(/\d+(?:\.\d+)?/g);
  if (!matches || matches.length === 0) return fallback;

  const first = Number(matches[0]);
  const second = matches.length > 1 ? Number(matches[1]) : first;
  const minMm = Math.min(first, second);
  const maxMm = Math.max(first, second);
  const plusSign = sizeText.includes('+') ? '+' : '';
  const barPercent = Math.min(100, Math.max(25, Math.round((maxMm / 95) * 100)));

  let sizeClassLabel = 'ขนาดกลาง';
  if (maxMm >= 78) sizeClassLabel = 'ไซส์ใหญ่พิเศษ';
  else if (maxMm <= 54) sizeClassLabel = 'ขนาดกะทัดรัด';

  return {
    minMm,
    maxMm,
    displayLabel: minMm === maxMm ? `${maxMm}${plusSign} mm` : `${minMm}–${maxMm}${plusSign} mm`,
    barPercent,
    sizeClassLabel,
  };
}

export interface CareDifficultyInfo {
  level: 'beginner' | 'intermediate';
  label: string;
  shortLabel: string;
  textColor: string;
}

export function getCareDifficulty(product: Product): CareDifficultyInfo {
  const raw = (product.specs?.careLevel || '').toLowerCase();
  if (raw.includes('intermediate') || raw.includes('ปานกลาง') || raw.includes('ขั้นสูง')) {
    return {
      level: 'intermediate',
      label: 'เลี้ยงระดับกลาง',
      shortLabel: 'ระดับกลาง',
      textColor: 'text-amber-300',
    };
  }
  return {
    level: 'beginner',
    label: 'มือใหม่เลี้ยงง่าย',
    shortLabel: 'มือใหม่เลี้ยงง่าย',
    textColor: 'text-emerald-300',
  };
}

export function getCategoryLabel(category: Product['category']): string {
  switch (category) {
    case 'stag_beetle':
      return 'ด้วงคีม (Stag Beetle)';
    case 'horned_beetle':
    case 'male_short':
    case 'male_long':
      return 'ด้วงกว่าง & ด้วงเขา';
    case 'female':
      return 'เพศเมียเพาะพันธุ์';
    case 'flower_beetle':
      return 'ด้วงดอกไม้ (Flower)';
    case 'display_set':
      return 'เซ็ตพร้อมตู้โชว์';
    default:
      return 'ด้วงสะสม';
  }
}

export function buildReserveLineUrl(
  product: Product,
  contactInfo: ContactInfo,
  status: AvailabilityStatus
): string {
  const actionWord =
    status === 'coming_soon'
      ? 'จองคิวล่วงหน้า (เร็วๆ นี้)'
      : 'ขอรับการแจ้งเตือนเมื่อสินค้าเข้าใหม่';
  const arrivalNote = product.expectedArrival ? ` (${product.expectedArrival})` : '';
  const msg = `สวัสดีครับ ร้าน Wonder Beetle\nสนใจ${actionWord}สำหรับ:\n• ${product.name}${arrivalNote}\nรบกวนแจ้งคิวหรือทักกลับเมื่อมีตัวพร้อมส่งด้วยครับ`;
  const sep = contactInfo.lineUrl.includes('?') ? '&' : '?';
  return `${contactInfo.lineUrl}${sep}text=${encodeURIComponent(msg)}`;
}
