import React from 'react';
import { ArrowDown, ShieldCheck } from 'lucide-react';
import { ContactInfo, Product } from '../types';
import { OfficialContactHub } from './OfficialContactHub';
import { getProductAvailability } from '../utils/productAvailability';

interface HeroSectionProps {
  products: Product[];
  contactInfo: ContactInfo;
  onScrollToShop: () => void;
  onOpenShare: () => void;
  onNotify: (msg: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  products,
  contactInfo,
  onScrollToShop,
  onOpenShare,
  onNotify,
}) => {
  const readyCount = products.filter((p) => {
    const st = getProductAvailability(p).status;
    return st === 'in_stock' || st === 'low_stock';
  }).length;

  return (
    <section
      id="hero-section"
      className="relative overflow-hidden pt-24 pb-12 sm:pt-28 sm:pb-16 border-b border-zinc-900"
    >
      {/* Subtle Background Image */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <img
          id="hero-img"
          src="/images/hero.jpg"
          alt="Wonder Beetle - อาณาจักรด้วงสะสมระดับโลก"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover opacity-30 contrast-115 saturate-110"
        />
      </div>

      {/* Obsidian Gradient Scrim */}
      <div className="absolute inset-0 z-10 bg-gradient-to-b from-[#09090b]/85 via-[#09090b]/75 to-[#09090b] pointer-events-none" />

      {/* Content Container: Contact Hub First, Direct Path to Catalog */}
      <div
        id="contact-hub"
        className="w-full max-w-7xl mx-auto px-4 sm:px-6 relative z-20 flex flex-col items-center text-center"
      >
        <p className="text-amber-400 tracking-[0.22em] uppercase text-[11px] sm:text-xs font-semibold mb-3">
          WONDER BEETLE · EXOTIC BEETLES GALLERY
        </p>

        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-serif font-medium tracking-tight text-white mb-3 leading-[1.15]">
          ติดต่อร้านและชมคลังด้วงสะสม
        </h1>

        <p className="text-zinc-300 text-sm sm:text-base max-w-2xl mb-6 leading-relaxed font-light">
          รวมช่องทางติดต่ออย่างเป็นทางการครบทุกแพลตฟอร์ม พร้อมอัปเดตสถานะสต็อกด้วงคีม ด้วงกว่างชน และด้วงดอกไม้แบบเรียลไทม์ ({readyCount} สายพันธุ์พร้อมจัดส่ง)
        </p>

        {/* Primary Action Bar */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-2">
          <button
            id="hero-explore-btn"
            type="button"
            onClick={onScrollToShop}
            className="px-7 py-3.5 bg-amber-400 hover:bg-amber-300 text-zinc-950 rounded-xl text-xs sm:text-sm font-bold tracking-wider transition-colors flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
          >
            <span>ดูสินค้าและสต็อกทั้งหมด ({products.length} สายพันธุ์)</span>
            <ArrowDown className="w-4 h-4 shrink-0" />
          </button>

          <span className="inline-flex items-center gap-1.5 text-xs text-zinc-400 px-3 py-2">
            <ShieldCheck className="w-4 h-4 text-[#00B900] shrink-0" />
            <span>รับประกันมีชีวิตรอดถึงมือ 100%</span>
          </span>
        </div>

        {/* Immediate Opening Contact & Connected Social Hub (TikTok, IG, FB, LINE, Phone) */}
        <OfficialContactHub
          contactInfo={contactInfo}
          onOpenShare={onOpenShare}
          onNotify={onNotify}
        />
      </div>
    </section>
  );
};
