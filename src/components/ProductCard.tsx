import React from 'react';
import { ContactInfo, Product } from '../types';
import { SmartImage } from './SmartImage';
import {
  getProductAvailability,
  parseBeetleSize,
  getCareDifficulty,
  getCategoryLabel,
  buildReserveLineUrl,
} from '../utils/productAvailability';
import {
  Image as ImageIcon,
  Eye,
  Package,
  Settings,
  CheckCircle2,
  Flame,
  Clock,
  XCircle,
  ShoppingBag,
  MessageSquare,
  ExternalLink,
  Scale,
  Check,
} from 'lucide-react';

interface ProductCardProps {
  product: Product;
  contactInfo: ContactInfo;
  onAddToCart: (product: Product) => void;
  onOpenGallery: (product: Product) => void;
  onOpenDetails: (product: Product) => void;
  onToggleCompare: (product: Product) => void;
  isCompared: boolean;
  onEditProduct?: (product: Product) => void;
  isAdminAuthenticated?: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  contactInfo,
  onAddToCart,
  onOpenGallery,
  onOpenDetails,
  onToggleCompare,
  isCompared,
  onEditProduct,
  isAdminAuthenticated = false,
}) => {
  const avail = getProductAvailability(product);
  const sizeInfo = parseBeetleSize(product.specs?.size);
  const careInfo = getCareDifficulty(product);

  const StatusIcon =
    avail.status === 'coming_soon'
      ? Clock
      : avail.status === 'out_of_stock'
      ? XCircle
      : avail.status === 'low_stock'
      ? Flame
      : CheckCircle2;

  return (
    <article
      id={`product-card-${product.id}`}
      className="group rounded-2xl p-4 flex flex-col relative transition-colors duration-200 bg-zinc-900/80 border border-zinc-800 hover:border-amber-500/45"
    >
      {/* Image Container */}
      <div
        onClick={() => onOpenGallery(product)}
        className="w-full aspect-[4/5] bg-zinc-950 rounded-xl mb-4 overflow-hidden relative cursor-pointer group/img"
        title="คลิกเพื่อดูแกลเลอรีภาพทั้งหมด"
      >
        {/* Top Row inside image: Compare toggle (left) + Single Semantic Status Chip (right) */}
        <div className="absolute top-3 inset-x-3 z-30 flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleCompare(product);
            }}
            className={`px-2.5 py-1 rounded-lg text-[11px] font-medium border backdrop-blur-md transition-colors flex items-center gap-1 cursor-pointer ${
              isCompared
                ? 'bg-amber-400 text-zinc-950 border-amber-300 font-bold'
                : 'bg-black/65 hover:bg-black/85 text-zinc-200 border-white/15'
            }`}
            title={isCompared ? 'ยกเลิกการเปรียบเทียบ' : 'เลือกเพื่อเปรียบเทียบขนาดและระดับการเลี้ยง'}
          >
            {isCompared ? <Check className="w-3 h-3 shrink-0" /> : <Scale className="w-3 h-3 shrink-0" />}
            <span>{isCompared ? 'เลือกเทียบแล้ว' : 'เปรียบเทียบ'}</span>
          </button>

          <div
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg border backdrop-blur-md text-[11px] font-semibold tabular-nums ${avail.surfaceTint} ${avail.borderColor} ${avail.textColor}`}
          >
            <StatusIcon className="w-3.5 h-3.5 shrink-0" />
            <span>{avail.label}</span>
          </div>
        </div>

        {/* Hover overlay */}
        <div className="absolute inset-0 z-20 bg-black/45 opacity-0 group-hover/img:opacity-100 transition-opacity duration-200 flex items-center justify-center pointer-events-none">
          <span className="text-white text-xs tracking-wider border border-white/25 px-4 py-2 rounded-xl backdrop-blur-md bg-black/60 flex items-center gap-2">
            <ImageIcon className="w-4 h-4 text-amber-400" />
            <span>ดูแกลเลอรี ({product.galleryImages?.length || 1} ภาพ)</span>
          </span>
        </div>

        <SmartImage
          src={product.image}
          alt={product.name}
          fallbackSrc="/images/hero.jpg"
          className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03] relative z-10 ${
            avail.canPurchase ? 'opacity-95 group-hover:opacity-100' : 'opacity-75 grayscale-[20%]'
          }`}
        />

        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-black/30 opacity-85 pointer-events-none z-10" />

        {/* Photo count chip */}
        <div className="absolute bottom-3 left-3 z-20 bg-black/65 backdrop-blur-md px-2.5 py-1 rounded-lg text-[11px] text-zinc-200 font-mono flex items-center gap-1.5 border border-white/10">
          <Eye className="w-3 h-3 text-amber-400" />
          <span>{product.galleryImages?.length || 1} ภาพมุมมอง</span>
        </div>
      </div>

      {/* Card Body */}
      <div className="flex-1 flex flex-col px-1">
        {/* Title & Price */}
        <div className="flex justify-between items-start gap-3 mb-2">
          <div className="min-w-0">
            <h3 className="text-base sm:text-lg text-white font-semibold leading-snug group-hover:text-amber-200 transition-colors">
              {product.name}
            </h3>
            <p className="text-zinc-400 text-xs mt-0.5 truncate">
              {product.specs?.scientificName || product.subname}
            </p>
          </div>

          <div className="flex flex-col items-end shrink-0">
            {product.originalPrice > product.price && (
              <span className="text-[11px] text-zinc-500 line-through font-mono tabular-nums">
                ฿{product.originalPrice.toLocaleString()}
              </span>
            )}
            <span className="text-xl sm:text-2xl text-[#00B900] font-bold font-mono tabular-nums leading-tight">
              ฿{product.price.toLocaleString()}
            </span>
          </div>
        </div>

        {/* Unboxed Spec Strip + Visual Size Scale Helper */}
        <div className="mb-3 pb-3 border-b border-zinc-800/80 space-y-2">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-zinc-300">
            <span className="text-zinc-400">{getCategoryLabel(product.category)}</span>
            <span className="text-zinc-600" aria-hidden="true">·</span>
            <span className={`font-medium ${careInfo.textColor}`}>{careInfo.shortLabel}</span>
            <span className="text-zinc-600" aria-hidden="true">·</span>
            <span className="font-mono text-amber-300 tabular-nums">{sizeInfo.displayLabel}</span>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-[11px] text-zinc-500 shrink-0">{sizeInfo.sizeClassLabel}</span>
            <div className="flex-1 h-1.5 rounded-full bg-zinc-950 border border-zinc-800 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-amber-500 to-amber-300"
                style={{ width: `${sizeInfo.barPercent}%` }}
              />
            </div>
          </div>
        </div>

        {/* Description */}
        <p className="text-zinc-400 text-xs sm:text-sm mb-4 flex-1 leading-relaxed font-light line-clamp-2">
          {product.description}
        </p>

        {/* Expected arrival / Restock note for non-purchasable statuses */}
        {!avail.canPurchase && (
          <div className="mb-3 px-3 py-2 rounded-xl bg-zinc-950/90 border border-zinc-800 text-xs text-zinc-300 flex items-center gap-2">
            <Clock className="w-3.5 h-3.5 text-sky-400 shrink-0" />
            <span className="truncate">{avail.detailText}</span>
          </div>
        )}

        {/* Action Buttons */}
        <div className="space-y-2 mt-auto">
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => onOpenDetails(product)}
              className="flex-1 py-2 text-xs text-zinc-300 hover:text-white transition-colors flex items-center justify-center gap-1.5 border border-zinc-800 hover:border-zinc-600 rounded-xl cursor-pointer bg-zinc-950/50"
            >
              <Package className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span>อุปกรณ์ &amp; สเปก</span>
            </button>

            {isAdminAuthenticated && onEditProduct && (
              <button
                type="button"
                onClick={() => onEditProduct(product)}
                className="px-3 py-2 text-xs text-emerald-300 hover:text-white transition-colors flex items-center justify-center gap-1 border border-emerald-500/40 hover:border-emerald-400 rounded-xl cursor-pointer bg-emerald-950/30"
                title="แก้ไขรูปภาพและสต็อกสินค้านี้"
              >
                <Settings className="w-3.5 h-3.5 shrink-0" />
                <span>แก้ไข</span>
              </button>
            )}
          </div>

          {avail.canPurchase ? (
            <button
              id={`add-to-cart-${product.id}`}
              type="button"
              onClick={() => onAddToCart(product)}
              className="w-full py-3.5 px-4 rounded-xl text-xs font-bold tracking-wider transition-colors bg-amber-400 hover:bg-amber-300 text-zinc-950 flex items-center justify-center gap-2 cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4 shrink-0" />
              <span>ใส่ตะกร้าสั่งซื้อ</span>
            </button>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <a
                href={buildReserveLineUrl(product, contactInfo, avail.status)}
                target="_blank"
                rel="noopener noreferrer"
                className="py-3 px-3 rounded-xl bg-[#00B900] hover:bg-[#00a000] text-white text-xs font-bold flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
              >
                <MessageSquare className="w-3.5 h-3.5 shrink-0" />
                <span>จองคิวทาง LINE</span>
              </a>

              <a
                href={contactInfo.beetlePageUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="py-3 px-3 rounded-xl bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 text-blue-300 hover:text-blue-200 text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
              >
                <span>ทักเพจร้าน FB</span>
                <ExternalLink className="w-3.5 h-3.5 shrink-0" />
              </a>
            </div>
          )}
        </div>
      </div>
    </article>
  );
};
