import React from 'react';
import { ShoppingBag, Share2 } from 'lucide-react';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
  onOpenShare: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  cartCount,
  onOpenCart,
  onOpenShare,
}) => {
  return (
    <header
      id="main-navbar"
      className="fixed top-0 inset-x-0 z-40 bg-[#09090b]/90 backdrop-blur-xl border-b border-zinc-800/70 transition-colors duration-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 sm:h-[72px] flex items-center justify-between gap-4">
        {/* Zone 1: Clean Brand Wordmark */}
        <a
          href="#contact-hub"
          className="flex items-center gap-2.5 group cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 rounded-md px-1"
        >
          <span className="text-base sm:text-xl tracking-[0.2em] font-serif font-medium text-white group-hover:text-amber-300 transition-colors whitespace-nowrap">
            WONDER BEETLE
          </span>
        </a>

        {/* Zone 2: Single-Row Navigation Links */}
        <nav
          aria-label="เมนูหลัก"
          className="hidden md:flex items-center gap-7 lg:gap-9 text-xs tracking-wider text-zinc-400"
        >
          <a
            href="#contact-hub"
            className="hover:text-white transition-colors whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-amber-400"
          >
            ช่องทางติดต่อ
          </a>
          <a
            href="#shop"
            className="text-amber-300 hover:text-amber-200 font-semibold transition-colors whitespace-nowrap shrink-0 py-1 border-b border-amber-400/50 hover:border-amber-300"
          >
            สินค้า &amp; สต็อก
          </a>
          <a
            href="#story"
            className="hover:text-white transition-colors whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-zinc-500"
          >
            คู่มือเลี้ยงดู
          </a>
          <a
            href="#faq"
            className="hover:text-white transition-colors whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-zinc-500"
          >
            คำถามพบบ่อย
          </a>
          <a
            href="#lucky-wheel"
            className="hover:text-amber-300 transition-colors whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-amber-400"
          >
            วงล้อลุ้นด้วง
          </a>
        </nav>

        {/* Zone 3: Right Actions (Share + Primary Cart CTA) */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <button
            id="nav-share-btn"
            type="button"
            onClick={onOpenShare}
            className="p-2 sm:px-3 sm:py-2 rounded-xl border border-zinc-800 text-zinc-300 hover:text-white hover:border-zinc-600 bg-zinc-900/70 text-xs font-medium transition-colors flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
            title="แชร์ร้าน Wonder Beetle"
            aria-label="แชร์ร้าน"
          >
            <Share2 className="w-4 h-4 text-amber-400 shrink-0" />
            <span className="hidden sm:inline">แชร์ร้าน</span>
          </button>

          <button
            id="nav-cart-btn"
            type="button"
            onClick={onOpenCart}
            className="relative px-3.5 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-zinc-950 font-bold text-xs transition-colors flex items-center gap-2 cursor-pointer whitespace-nowrap"
            aria-label="เปิดตะกร้าสินค้า"
          >
            <ShoppingBag className="w-4 h-4 shrink-0" />
            <span className="hidden xs:inline sm:inline">ตะกร้า</span>
            {cartCount > 0 && (
              <span
                id="cart-badge-count"
                className="bg-zinc-950 text-amber-300 font-mono font-bold text-[11px] min-w-[20px] h-5 px-1.5 rounded-md flex items-center justify-center tabular-nums"
              >
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
