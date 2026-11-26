import React, { useState, useEffect } from 'react';
import { ContactInfo, Product } from '../types';
import { CONTACT_INFO } from '../data/products';
import { SmartImage } from './SmartImage';
import { getProductAvailability, buildReserveLineUrl } from '../utils/productAvailability';
import { X, ChevronLeft, ChevronRight, ShoppingBag, MessageSquare } from 'lucide-react';

interface GalleryModalProps {
  product: Product | null;
  contactInfo?: ContactInfo;
  isOpen: boolean;
  onClose: () => void;
  onAddToCart: (product: Product) => void;
}

function getSpeciesAngleLabels(product: Product): string[] {
  const family = (product.specs?.family || '').toLowerCase();
  const hornCount = product.specs?.hornCount;

  if (product.category === 'stag_beetle' || family.includes('lucanidae')) {
    return [
      'มุมมองด้านหน้า (Front View): ทรงคีมและกรามเด่นชัด',
      'มุมมองด้านบน (Dorsal View): เฉดสีและรูปทรงลำตัวสมส่วน',
      'มุมเอียง 45 องศา (Isometric View): มิติความเงาของเปลือกปีก',
      'โคลสอัพคีมหน้า (Mandible Detail): ซี่ฟันและความโค้งสมมาตร',
      'ข้อต่อขาและเล็บเกาะ (Tarsi & Legs): สมบูรณ์ แข็งแรง ไร้ตำหนิ',
      'ภาพเทียบสเกลขนาดจริง (Measurement): วัดไซส์ตรงปก 100%',
      'อุปกรณ์และกล่องเลี้ยงพร้อมส่ง (Display & Habitat Setup)',
    ];
  }

  if (product.category === 'flower_beetle' || family.includes('cetoniinae')) {
    return [
      'มุมมองด้านหน้า (Front View): สีสันเปลือกปีกเมทัลลิก',
      'มุมมองด้านบน (Dorsal View): ลวดลายและสมมาตรลำตัว',
      'มุมเอียง 45 องศา (Isometric View): แสงสะท้อนสีเหลือบธรรมชาติ',
      'ขาและแผ่นหลัง (Thorax & Legs Detail): แข็งแรง สมบูรณ์ 100%',
      'ภาพเทียบขนาดและบรรจุภัณฑ์ (Size & Packaging)',
    ];
  }

  if (hornCount === 0 || product.category === 'female') {
    return [
      'มุมมองด้านหน้า (Front View): ลำตัวแน่น สมบูรณ์พร้อมเพาะพันธุ์',
      'มุมมองด้านบน (Dorsal View): เปลือกปีกเรียบเงาไร้ตำหนิ',
      'ขาและเล็บเกาะ (Legs & Grips): เกาะแน่น แข็งแรง พร้อมวางไข่',
      'อุปกรณ์รองพื้นและชุดบำรุงแม่พันธุ์',
    ];
  }

  return [
    'มุมมองด้านหน้า (Front View): โครงสร้างเขาและสัดส่วนชัดเจน',
    'มุมมองด้านบน (Dorsal View): สีสันและสมมาตรลำตัวสวยงาม',
    'มุมมองเอียง 45 องศา (Isometric View): มิติความโค้งของเขา',
    'มุมโคลสอัพส่วนหัวและอก (Horn & Thorax Detail): คัดเกรดสมบูรณ์',
    'ข้อต่อขาและเล็บเกาะ (Ventral & Legs): แข็งแรง ไร้ตำหนิ',
    'วัดขนาดสเกลจริง (Measurement): ไซส์ตรงปก 100%',
    'กล่องจัดแสดงและอุปกรณ์พร้อมเลี้ยง (Display & Habitat)',
  ];
}

export const GalleryModal: React.FC<GalleryModalProps> = ({
  product,
  contactInfo = CONTACT_INFO,
  isOpen,
  onClose,
  onAddToCart,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    setActiveIndex(0);
  }, [product]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') prevImage();
      if (e.key === 'ArrowRight') nextImage();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, product, activeIndex]);

  if (!isOpen || !product) return null;

  const images =
    product.galleryImages && product.galleryImages.length > 0
      ? product.galleryImages
      : [product.image];

  const safeActiveIndex = Math.min(activeIndex, Math.max(0, images.length - 1));
  const currentImage = images[safeActiveIndex] || product.image;
  const labels = getSpeciesAngleLabels(product);
  const avail = getProductAvailability(product);

  const prevImage = () => {
    setActiveIndex((prev) => (prev <= 0 ? images.length - 1 : prev - 1));
  };

  const nextImage = () => {
    setActiveIndex((prev) => (prev >= images.length - 1 ? 0 : prev + 1));
  };

  return (
    <div
      id="gallery-modal"
      className="fixed inset-0 z-50 bg-black/95 backdrop-blur-2xl flex flex-col justify-between animate-in fade-in duration-200"
    >
      {/* Header */}
      <div className="flex justify-between items-center px-4 sm:px-6 py-4 border-b border-zinc-800/80 bg-zinc-950/80 gap-3">
        <div className="min-w-0">
          <h2 className="text-white font-serif text-base sm:text-lg tracking-wide truncate">
            {product.name}
          </h2>
          <p className="text-amber-300 text-xs font-mono mt-0.5 truncate">
            {labels[safeActiveIndex] || `มุมมองที่ ${safeActiveIndex + 1} จาก ${images.length} ภาพ`}
          </p>
        </div>

        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {avail.canPurchase ? (
            <button
              type="button"
              onClick={() => {
                onAddToCart(product);
                onClose();
              }}
              className="flex items-center gap-1.5 px-3.5 py-2 bg-amber-400 hover:bg-amber-300 text-zinc-950 text-xs font-bold rounded-xl transition-colors cursor-pointer whitespace-nowrap"
            >
              <ShoppingBag className="w-3.5 h-3.5 shrink-0" />
              <span>สั่งซื้อ ฿{product.price.toLocaleString()}</span>
            </button>
          ) : (
            <a
              href={buildReserveLineUrl(product, contactInfo, avail.status)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-3.5 py-2 bg-[#00B900] hover:bg-[#00a000] text-white text-xs font-bold rounded-xl transition-colors whitespace-nowrap"
            >
              <MessageSquare className="w-3.5 h-3.5 shrink-0" />
              <span>จองคิวทาง LINE</span>
            </a>
          )}

          <button
            type="button"
            onClick={onClose}
            className="text-zinc-400 hover:text-white p-2 rounded-xl bg-zinc-900 border border-zinc-800 hover:bg-zinc-800 transition-colors cursor-pointer"
            aria-label="ปิดแกลเลอรี"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Main Image Stage */}
      <div className="flex-1 relative flex items-center justify-center p-4 sm:p-8 overflow-hidden">
        <SmartImage
          id="gallery-main-img"
          src={currentImage}
          alt={`${product.name} มุมมองที่ ${safeActiveIndex + 1}`}
          fallbackSrc="/images/hero.jpg"
          className="max-w-full max-h-[68vh] object-contain rounded-xl shadow-2xl"
        />

        {images.length > 1 && (
          <>
            <button
              type="button"
              onClick={prevImage}
              className="absolute left-4 sm:left-8 text-white/80 hover:text-white p-3 bg-black/55 hover:bg-black/80 border border-white/15 rounded-full backdrop-blur-md transition-colors cursor-pointer"
              aria-label="รูปก่อนหน้า"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <button
              type="button"
              onClick={nextImage}
              className="absolute right-4 sm:right-8 text-white/80 hover:text-white p-3 bg-black/55 hover:bg-black/80 border border-white/15 rounded-full backdrop-blur-md transition-colors cursor-pointer"
              aria-label="รูปถัดไป"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </>
        )}

        <div className="absolute bottom-5 left-1/2 -translate-x-1/2 bg-black/75 backdrop-blur-md px-3.5 py-1 rounded-full border border-white/10 text-xs text-zinc-200 font-mono tabular-nums">
          {safeActiveIndex + 1} / {images.length}
        </div>
      </div>

      {/* Thumbnail Strip */}
      <div className="h-24 sm:h-28 border-t border-zinc-800/80 bg-zinc-950 flex items-center px-4 sm:px-6 overflow-x-auto">
        <div className="flex gap-2.5 sm:gap-3 mx-auto py-2">
          {images.map((img, idx) => {
            const isActive = idx === safeActiveIndex;
            return (
              <button
                key={idx}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`relative flex-shrink-0 w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden border-2 transition-all cursor-pointer ${
                  isActive
                    ? 'border-amber-400 opacity-100 scale-105'
                    : 'border-transparent opacity-45 hover:opacity-90'
                }`}
              >
                <SmartImage
                  src={img}
                  alt={`ภาพที่ ${idx + 1}`}
                  fallbackSrc="/images/hero.jpg"
                  className="w-full h-full object-cover bg-zinc-900"
                />
                <div className="absolute bottom-0 right-0 bg-black/75 px-1.5 py-0.5 text-[9px] text-white font-mono rounded-tl-md">
                  {idx + 1}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
