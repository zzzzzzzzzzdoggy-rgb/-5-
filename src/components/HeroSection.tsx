import React from 'react';
import { ArrowDown, Flame, Sparkles } from 'lucide-react';
import { Product } from '../types';

interface HeroSectionProps {
  products: Product[];
  onScrollToShop: () => void;
  onScrollToStory: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  products,
  onScrollToShop,
  onScrollToStory,
}) => {
  const totalStock = products.reduce((acc, p) => acc + p.stock, 0);

  return (
    <section
      id="hero-section"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-20"
    >
      {/* Cinematic Full-Screen Background Image */}
      <div className="absolute inset-0 z-0 group w-full h-full overflow-hidden">
        <img
          id="hero-img"
          src="/images/hero.jpg"
          alt="Wonder Beetle - อาณาจักรด้วงสะสมระดับโลก"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover transition-transform duration-[18000ms] ease-out scale-105 group-hover:scale-110 contrast-115 saturate-110 brightness-105"
        />
      </div>

      {/* Cinematic Dark Gradients */}
      <div className="absolute inset-0 z-10 bg-gradient-to-b from-black/50 via-black/20 to-[#09090b] pointer-events-none"></div>
      <div className="absolute bottom-0 w-full h-2/3 z-10 bg-gradient-to-t from-[#09090b] via-[#09090b]/80 to-transparent pointer-events-none"></div>

      {/* Content Container */}
      <div className="w-full max-w-4xl mx-auto px-6 text-center relative z-20 flex flex-col items-center pt-24 pb-16">
        
        {/* Season & Live Stock Badge */}
        <div className="inline-flex items-center gap-2.5 px-5 py-2 border border-amber-500/40 rounded-full mb-8 backdrop-blur-md bg-black/60 shadow-[0_0_25px_rgba(245,158,11,0.2)]">
          <span className="w-2 h-2 rounded-full bg-amber-400 shadow-[0_0_10px_#fbbf24] animate-pulse"></span>
          <p className="text-amber-300 tracking-[0.2em] uppercase text-xs font-bold">
            WONDER BEETLE STORE • EXOTIC COLLECTION 2026
          </p>
          <span className="text-zinc-500 text-xs">|</span>
          <span className="text-zinc-200 text-xs font-medium flex items-center gap-1">
            <Flame className="w-3.5 h-3.5 text-amber-400" />
            พร้อมจัดส่ง {totalStock} ตัว ({products.length} สายพันธุ์)
          </span>
        </div>

        {/* Main Title */}
        <h1 className="text-5xl sm:text-6xl md:text-8xl font-light tracking-tight text-white mb-6 leading-[1.1] drop-shadow-2xl">
          อาณาจักรด้วงสะสม <br />
          <span className="font-serif italic text-amber-200 text-4xl sm:text-5xl md:text-7xl mt-3 block font-normal tracking-wide">
            WONDER BEETLE
          </span>
        </h1>

        {/* Story Intro Text */}
        <p className="text-zinc-200 text-base sm:text-lg max-w-2xl mb-10 leading-relaxed font-light mx-auto drop-shadow-lg bg-black/45 backdrop-blur-md p-5 rounded-2xl border border-white/10">
          คลังด้วงมีชีวิตระดับพรีเมียม รวบรวม<strong className="text-amber-200 font-normal">ด้วงคีมระดับโลก</strong> (สายรุ้ง, ยีราฟฟันเลื่อย, กวางเหลือง, แดง, นีโ, ซิว่า) <strong className="text-amber-200 font-normal">ด้วงกว่างชน & ด้วง 3 เขาแอสลาส</strong> และ<strong className="text-amber-200 font-normal">ด้วงดอกไม้</strong> คัดเกรดประกวดสมบูรณ์ 100% พร้อมประกัน Live Arrival ถึงมือคุณ
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
          <button
            id="hero-explore-btn"
            onClick={onScrollToShop}
            className="w-full sm:w-auto px-10 py-4.5 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-zinc-950 rounded-full text-xs sm:text-sm font-bold uppercase tracking-widest transition-all shadow-[0_0_30px_rgba(245,158,11,0.35)] hover:shadow-[0_0_45px_rgba(245,158,11,0.55)] hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>ชมคอลเลกชันด้วงทั้งหมด</span>
            <ArrowDown className="w-4 h-4" />
          </button>

          <button
            id="hero-story-btn"
            onClick={onScrollToStory}
            className="w-full sm:w-auto px-8 py-4.5 bg-zinc-900/80 hover:bg-zinc-800 text-zinc-300 hover:text-white border border-zinc-700/80 rounded-full text-xs sm:text-sm font-medium tracking-wider transition-all backdrop-blur-md cursor-pointer"
          >
            เกี่ยวกับ Wonder Beetle & สาระด้วง
          </button>
        </div>

        {/* Quick Highlights Strip */}
        <div className="mt-14 inline-flex flex-wrap items-center justify-center gap-3 sm:gap-5 text-xs text-zinc-300 bg-zinc-950/80 border border-zinc-800 px-6 py-3 rounded-full backdrop-blur-md shadow-xl">
          <span className="text-amber-400 font-semibold">หมวดหมู่พร้อมส่ง:</span>
          <span>ด้วงคีม 6 ชนิด</span>
          <span className="text-zinc-600">•</span>
          <span>ด้วงกว่าง 5 ชนิด</span>
          <span className="text-zinc-600">•</span>
          <span>ด้วงดอกไม้</span>
          <span className="text-zinc-600">•</span>
          <span>เซ็ตพร้อมโชว์</span>
        </div>
      </div>
    </section>
  );
};
