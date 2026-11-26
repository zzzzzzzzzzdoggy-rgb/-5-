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
import { X, ShoppingBag, MessageSquare, ExternalLink, Trash2, Scale } from 'lucide-react';

interface CompareBeetlesModalProps {
  isOpen: boolean;
  onClose: () => void;
  products: Product[];
  contactInfo: ContactInfo;
  onRemoveProduct: (productId: string) => void;
  onAddToCart: (product: Product) => void;
}

export const CompareBeetlesModal: React.FC<CompareBeetlesModalProps> = ({
  isOpen,
  onClose,
  products,
  contactInfo,
  onRemoveProduct,
  onAddToCart,
}) => {
  if (!isOpen) return null;

  return (
    <div
      id="compare-beetles-modal"
      className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="bg-zinc-950 border border-zinc-800 rounded-3xl max-w-5xl w-full p-5 sm:p-8 relative shadow-2xl my-6 max-h-[92vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-zinc-800 mb-6">
          <div>
            <div className="flex items-center gap-2 text-xs text-amber-400 font-semibold uppercase tracking-wider mb-1">
              <Scale className="w-4 h-4 shrink-0" />
              <span>ตัวช่วยเทียบสายพันธุ์ · SPECIMEN COMPARISON</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-serif text-white">
              เปรียบเทียบขนาดและระดับการเลี้ยงดู ({products.length}/3)
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="text-zinc-400 hover:text-white p-2 rounded-full bg-zinc-900 border border-zinc-800 hover:bg-zinc-800 transition-colors cursor-pointer"
            aria-label="ปิดหน้าต่างเปรียบเทียบ"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {products.length === 0 ? (
          <div className="py-16 text-center text-zinc-400 text-sm">
            ยังไม่มีสายพันธุ์ที่เลือกสำหรับเปรียบเทียบ
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
            {products.map((product) => {
              const avail = getProductAvailability(product);
              const size = parseBeetleSize(product.specs?.size);
              const care = getCareDifficulty(product);

              return (
                <div
                  key={product.id}
                  className="rounded-2xl bg-zinc-900/70 border border-zinc-800 p-4 flex flex-col justify-between"
                >
                  <div>
                    {/* Top Remove + Image */}
                    <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-zinc-950 mb-4">
                      <SmartImage
                        src={product.image}
                        alt={product.name}
                        fallbackSrc="/images/hero.jpg"
                        className="w-full h-full object-cover"
                      />
                      <button
                        type="button"
                        onClick={() => onRemoveProduct(product.id)}
                        className="absolute top-2.5 right-2.5 p-1.5 rounded-lg bg-black/75 hover:bg-red-950/90 text-zinc-300 hover:text-red-300 border border-zinc-700 transition-colors cursor-pointer"
                        title="นำออกจากรายการเทียบ"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                      <div
                        className={`absolute bottom-2.5 left-2.5 px-2.5 py-1 rounded-lg border text-[11px] font-semibold ${avail.surfaceTint} ${avail.borderColor} ${avail.textColor}`}
                      >
                        {avail.label}
                      </div>
                    </div>

                    <h3 className="text-base font-semibold text-white leading-snug">
                      {product.name}
                    </h3>
                    <p className="text-xs text-zinc-400 mt-0.5 truncate">
                      {product.specs?.scientificName || product.subname}
                    </p>

                    <div className="mt-3 flex items-baseline gap-2">
                      <span className="text-xl font-bold text-[#00B900] font-mono tabular-nums">
                        ฿{product.price.toLocaleString()}
                      </span>
                      {product.originalPrice > product.price && (
                        <span className="text-xs text-zinc-500 line-through font-mono tabular-nums">
                          ฿{product.originalPrice.toLocaleString()}
                        </span>
                      )}
                    </div>

                    {/* Visual Size Bar */}
                    <div className="mt-4 pt-3 border-t border-zinc-800/80 space-y-1.5">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-zinc-400">สเกลขนาดตัว</span>
                        <span className="font-mono text-amber-300 font-semibold tabular-nums">
                          {size.displayLabel} ({size.sizeClassLabel})
                        </span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-zinc-950 border border-zinc-800 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-amber-500 to-amber-300"
                          style={{ width: `${size.barPercent}%` }}
                        />
                      </div>
                    </div>

                    {/* Key Comparison Rows */}
                    <dl className="mt-4 space-y-2 text-xs">
                      <div className="flex justify-between gap-2 py-1.5 border-b border-zinc-800/60">
                        <dt className="text-zinc-500">กลุ่มสายพันธุ์</dt>
                        <dd className="text-zinc-200 font-medium text-right">
                          {getCategoryLabel(product.category)}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-2 py-1.5 border-b border-zinc-800/60">
                        <dt className="text-zinc-500">ระดับการเลี้ยงดู</dt>
                        <dd className={`font-semibold text-right ${care.textColor}`}>
                          {care.label}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-2 py-1.5 border-b border-zinc-800/60">
                        <dt className="text-zinc-500">เขา / คีม</dt>
                        <dd className="text-zinc-200 font-mono text-right tabular-nums">
                          {typeof product.specs?.hornCount === 'number'
                            ? product.specs.hornCount === 0
                              ? 'ไม่มีเขา (ตัวเมีย)'
                              : `${product.specs.hornCount} จุด`
                            : '-'}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-2 py-1.5 border-b border-zinc-800/60">
                        <dt className="text-zinc-500">อายุขัยตัวเต็มวัย</dt>
                        <dd className="text-zinc-200 text-right">
                          {product.specs?.lifespan || '-'}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-2 py-1.5">
                        <dt className="text-zinc-500">อุณหภูมิเลี้ยง</dt>
                        <dd className="text-emerald-300 font-mono text-right">
                          {product.specs?.temperature || '22°C - 26°C'}
                        </dd>
                      </div>
                    </dl>
                  </div>

                  {/* Direct Action */}
                  <div className="mt-5 pt-3 border-t border-zinc-800 space-y-2">
                    {avail.canPurchase ? (
                      <button
                        type="button"
                        onClick={() => {
                          onAddToCart(product);
                          onClose();
                        }}
                        className="w-full py-2.5 px-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-zinc-950 font-bold text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                      >
                        <ShoppingBag className="w-3.5 h-3.5 shrink-0" />
                        <span>ใส่ตะกร้า ฿{product.price.toLocaleString()}</span>
                      </button>
                    ) : (
                      <div className="space-y-1.5">
                        <a
                          href={buildReserveLineUrl(product, contactInfo, avail.status)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full py-2.5 px-3 rounded-xl bg-[#00B900] hover:bg-[#00a000] text-white font-bold text-xs flex items-center justify-center gap-1.5 transition-colors"
                        >
                          <MessageSquare className="w-3.5 h-3.5 shrink-0" />
                          <span>จองคิวทาง LINE</span>
                        </a>
                        <a
                          href={contactInfo.beetlePageUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full py-2 px-3 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-blue-300 font-medium text-xs flex items-center justify-center gap-1.5 transition-colors"
                        >
                          <span>ทักเพจ {contactInfo.beetlePageName}</span>
                          <ExternalLink className="w-3 h-3 shrink-0" />
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
