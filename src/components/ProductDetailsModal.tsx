import React from 'react';
import { ContactInfo, Product } from '../types';
import { CONTACT_INFO } from '../data/products';
import { SmartImage } from './SmartImage';
import {
  getProductAvailability,
  parseBeetleSize,
  getCareDifficulty,
  buildReserveLineUrl,
} from '../utils/productAvailability';
import { X, Check, Sparkles, ShoppingBag, Eye, MessageSquare, ExternalLink, Clock } from 'lucide-react';

interface ProductDetailsModalProps {
  product: Product | null;
  contactInfo?: ContactInfo;
  isOpen: boolean;
  onClose: () => void;
  onAddToCart: (product: Product) => void;
  onOpenGallery: (product: Product) => void;
}

export const ProductDetailsModal: React.FC<ProductDetailsModalProps> = ({
  product,
  contactInfo = CONTACT_INFO,
  isOpen,
  onClose,
  onAddToCart,
  onOpenGallery,
}) => {
  if (!isOpen || !product) return null;

  const avail = getProductAvailability(product);
  const sizeInfo = parseBeetleSize(product.specs?.size);
  const careInfo = getCareDifficulty(product);

  return (
    <div
      id="product-details-modal"
      className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto animate-in fade-in"
      onClick={onClose}
    >
      <div
        className="bg-zinc-950 border border-zinc-800 rounded-3xl max-w-2xl w-full p-6 sm:p-8 relative shadow-2xl my-8 max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-5 right-5 text-zinc-400 hover:text-white p-2 rounded-full bg-zinc-900 border border-zinc-800 hover:bg-zinc-800 transition-colors cursor-pointer"
          aria-label="ปิดรายละเอียดสินค้า"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Top Product Header */}
        <div className="flex flex-col sm:flex-row gap-6 mb-6">
          <div className="w-full sm:w-40 aspect-square rounded-2xl overflow-hidden bg-zinc-900 flex-shrink-0 relative">
            <SmartImage
              src={product.image}
              alt={product.name}
              fallbackSrc="/images/hero.jpg"
              className="w-full h-full object-cover"
            />
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenGallery(product);
              }}
              className="absolute bottom-2 right-2 bg-black/75 hover:bg-black text-white text-[11px] px-2.5 py-1 rounded-lg flex items-center gap-1 border border-white/15 cursor-pointer"
            >
              <Eye className="w-3 h-3" />
              <span>{product.galleryImages?.length || 1} รูป</span>
            </button>
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2 mb-1.5">
              <span className="text-amber-300 text-xs font-mono tracking-wider">
                {product.specs?.scientificName || product.subname}
              </span>
              <span className={`px-2.5 py-0.5 rounded-lg border text-[11px] font-semibold ${avail.surfaceTint} ${avail.borderColor} ${avail.textColor}`}>
                {avail.label}
              </span>
            </div>

            <h2 className="text-2xl font-serif text-white mb-2">{product.name}</h2>
            <p className="text-zinc-400 text-xs sm:text-sm mb-4 leading-relaxed font-light">
              {product.longDescription || product.description}
            </p>

            <div className="flex flex-wrap items-baseline gap-3">
              <span className="text-2xl text-[#00B900] font-bold font-mono tabular-nums">
                ฿{product.price.toLocaleString()}
              </span>
              {product.originalPrice > product.price && (
                <span className="text-xs text-zinc-500 line-through font-mono tabular-nums">
                  ฿{product.originalPrice.toLocaleString()}
                </span>
              )}
              <span className={`text-xs font-semibold ml-auto ${careInfo.textColor}`}>
                {careInfo.label}
              </span>
            </div>
          </div>
        </div>

        {/* Non-purchasable arrival notice */}
        {!avail.canPurchase && (
          <div className="mb-6 p-4 rounded-2xl bg-zinc-900 border border-sky-500/30 text-xs text-zinc-200 flex items-center gap-2.5">
            <Clock className="w-4 h-4 text-sky-400 shrink-0" />
            <span>
              <strong>สถานะรอบจัดส่ง:</strong> {avail.detailText} — สามารถกดจองคิวหรือขอรับแจ้งเตือนผ่าน LINE และเพจร้านได้ทันที
            </span>
          </div>
        )}

        {/* Size Scale Helper */}
        <div className="mb-6 p-4 rounded-2xl bg-zinc-900/60 border border-zinc-800 space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="text-zinc-400">สเกลขนาดสายพันธุ์นี้</span>
            <span className="font-mono text-amber-300 font-semibold tabular-nums">
              {sizeInfo.displayLabel} · {sizeInfo.sizeClassLabel}
            </span>
          </div>
          <div className="w-full h-2 rounded-full bg-zinc-950 border border-zinc-800 overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-amber-500 to-amber-300"
              style={{ width: `${sizeInfo.barPercent}%` }}
            />
          </div>
        </div>

        {/* In-Box Items */}
        <div className="mb-6 p-5 rounded-2xl bg-zinc-900/60 border border-zinc-800">
          <h3 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>อุปกรณ์และสิ่งที่จะได้รับในเซ็ต:</span>
          </h3>
          <ul className="space-y-2 text-xs text-zinc-300">
            {(product.inBoxIncludes || []).map((item, i) => (
              <li key={i} className="flex items-start gap-2">
                <Check className="w-4 h-4 text-[#00B900] flex-shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Biological Specifications Table */}
        <div className="mb-6">
          <h3 className="text-sm font-semibold text-white mb-3">ข้อมูลสเปกทางชีววิทยา:</h3>
          <div className="grid grid-cols-2 gap-2.5 text-xs">
            <div className="p-3 bg-zinc-900/40 rounded-xl border border-zinc-800/80">
              <span className="text-zinc-500 block mb-0.5">ชื่อไทย</span>
              <span className="text-zinc-200 font-medium">{product.specs?.thaiName || product.name}</span>
            </div>
            <div className="p-3 bg-zinc-900/40 rounded-xl border border-zinc-800/80">
              <span className="text-zinc-500 block mb-0.5">ขนาดตัว</span>
              <span className="text-amber-200 font-medium">{product.specs?.size || sizeInfo.displayLabel}</span>
            </div>
            <div className="p-3 bg-zinc-900/40 rounded-xl border border-zinc-800/80">
              <span className="text-zinc-500 block mb-0.5">อายุขัยตัวเต็มวัย</span>
              <span className="text-zinc-200 font-medium">{product.specs?.lifespan || '3 - 6 เดือน'}</span>
            </div>
            <div className="p-3 bg-zinc-900/40 rounded-xl border border-zinc-800/80">
              <span className="text-zinc-500 block mb-0.5">อุณหภูมิที่เหมาะสม</span>
              <span className="text-emerald-300 font-medium">{product.specs?.temperature || '22°C - 26°C'}</span>
            </div>
            <div className="p-3 bg-zinc-900/40 rounded-xl border border-zinc-800/80">
              <span className="text-zinc-500 block mb-0.5">อาหารหลัก</span>
              <span className="text-zinc-200 font-medium">{product.specs?.diet || 'เยลลี่แมลงโปรตีนสูง'}</span>
            </div>
            <div className="p-3 bg-zinc-900/40 rounded-xl border border-zinc-800/80">
              <span className="text-zinc-500 block mb-0.5">ถิ่นกำเนิด</span>
              <span className="text-zinc-200 font-medium">{product.specs?.origin || 'แหล่งเพาะพันธุ์มาตรฐาน'}</span>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-3">
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenGallery(product);
            }}
            className="flex-1 py-3.5 bg-zinc-800 hover:bg-zinc-700 text-white rounded-xl text-xs font-semibold tracking-wider transition-colors cursor-pointer"
          >
            ดูภาพแกลเลอรี ({product.galleryImages?.length || 1} ภาพ)
          </button>

          {avail.canPurchase ? (
            <button
              type="button"
              onClick={() => {
                onAddToCart(product);
                onClose();
              }}
              className="flex-1 py-3.5 bg-amber-400 hover:bg-amber-300 text-zinc-950 rounded-xl text-xs font-bold tracking-wider transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4 shrink-0" />
              <span>ใส่ตะกร้าทันที</span>
            </button>
          ) : (
            <>
              <a
                href={buildReserveLineUrl(product, contactInfo, avail.status)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-3.5 px-4 bg-[#00B900] hover:bg-[#00a000] text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
              >
                <MessageSquare className="w-4 h-4 shrink-0" />
                <span>จองคิวทาง LINE</span>
              </a>
              <a
                href={contactInfo.beetlePageUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="py-3.5 px-4 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
              >
                <span>เพจ FB</span>
                <ExternalLink className="w-3.5 h-3.5 shrink-0" />
              </a>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
