import React from 'react';
import { CONTACT_INFO } from '../data/products';
import { ContactInfo } from '../types';
import { Phone, ExternalLink, CheckCircle2, Lock } from 'lucide-react';

interface FooterProps {
  contactInfo?: ContactInfo;
  onOpenAdmin?: () => void;
  visitorCount?: number;
}

export const Footer: React.FC<FooterProps> = ({
  contactInfo = CONTACT_INFO,
  onOpenAdmin,
  visitorCount,
}) => {
  return (
    <footer className="bg-zinc-950 py-14 sm:py-16 border-t border-zinc-900 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
        {/* Brand */}
        <h2 className="text-2xl font-serif text-white tracking-[0.25em] mb-2">
          WONDER BEETLE.
        </h2>
        <p className="text-zinc-500 text-xs tracking-widest uppercase mb-10">
          Premier Exotic Beetles, Stag Beetles &amp; Rare Living Jewels
        </p>

        {/* Official Facebook Page Card: Wonder Beetle */}
        <div className="max-w-2xl mx-auto mb-10 p-6 sm:p-7 rounded-2xl bg-zinc-900/70 border border-zinc-800 hover:border-blue-600/50 transition-colors">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-5 text-left">
            <div className="flex items-center gap-4">
              <div className="w-13 h-13 rounded-2xl bg-blue-600/15 border border-blue-500/40 flex-shrink-0 flex items-center justify-center text-blue-400">
                <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.469h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.469h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </div>

              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs mb-1">
                  <span className="text-blue-400 font-semibold">ช่องเพจด้วง Facebook</span>
                  <span className="text-zinc-600" aria-hidden="true">·</span>
                  <span className="text-zinc-400 inline-flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#00B900]" /> เพจทางการ
                  </span>
                </div>
                <h3 className="text-xl font-bold text-white">
                  {contactInfo.beetlePageName}
                </h3>
                <p className="text-zinc-400 text-xs mt-1 font-light leading-relaxed max-w-md">
                  ติดตามสาระการเพาะเลี้ยง อัปเดตด้วงเกรดประกวด และแจ้งเตือนล็อตเข้าใหม่ได้ที่แฟนเพจ
                </p>
              </div>
            </div>

            <a
              href={contactInfo.beetlePageUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs flex items-center justify-center gap-2 transition-colors flex-shrink-0 cursor-pointer whitespace-nowrap"
            >
              <span>ไปที่เพจ {contactInfo.beetlePageName}</span>
              <ExternalLink className="w-4 h-4 shrink-0" />
            </a>
          </div>
        </div>

        {/* Connected All-Channel Contact Links */}
        <div className="flex justify-center flex-wrap gap-2.5 sm:gap-3 mb-10">
          <a
            href={contactInfo.tiktokUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-zinc-200 hover:text-cyan-300 transition-colors px-4 py-2 rounded-xl bg-zinc-900/70 border border-zinc-800 hover:border-cyan-500/40 text-xs font-medium whitespace-nowrap"
          >
            <span>TikTok: {contactInfo.tiktokHandle}</span>
          </a>

          <a
            href={contactInfo.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-zinc-200 hover:text-pink-300 transition-colors px-4 py-2 rounded-xl bg-zinc-900/70 border border-zinc-800 hover:border-pink-500/40 text-xs font-medium whitespace-nowrap"
          >
            <span>IG: {contactInfo.instagramHandle}</span>
          </a>

          <a
            href={contactInfo.beetlePageUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-zinc-200 hover:text-blue-300 transition-colors px-4 py-2 rounded-xl bg-zinc-900/70 border border-zinc-800 hover:border-blue-500/40 text-xs font-medium whitespace-nowrap"
          >
            <span>เพจด้วง: {contactInfo.beetlePageName}</span>
          </a>

          <a
            href={contactInfo.facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-zinc-200 hover:text-blue-300 transition-colors px-4 py-2 rounded-xl bg-zinc-900/70 border border-zinc-800 hover:border-blue-500/40 text-xs font-medium whitespace-nowrap"
          >
            <span>FB ส่วนตัว: {contactInfo.facebookName}</span>
          </a>

          <a
            href={contactInfo.lineUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-zinc-200 hover:text-emerald-300 transition-colors px-4 py-2 rounded-xl bg-zinc-900/70 border border-zinc-800 hover:border-[#00B900]/50 text-xs font-medium whitespace-nowrap"
          >
            <span>LINE: {contactInfo.lineId}</span>
          </a>

          <a
            href={`tel:${contactInfo.phoneClean}`}
            className="flex items-center gap-2 text-zinc-200 hover:text-amber-300 transition-colors px-4 py-2 rounded-xl bg-zinc-900/70 border border-zinc-800 hover:border-amber-500/40 text-xs font-medium whitespace-nowrap tabular-nums"
          >
            <Phone className="w-3.5 h-3.5 text-amber-400 shrink-0" />
            <span>โทร: {contactInfo.phone}</span>
          </a>
        </div>

        {/* Bottom Legal + Discreet Staff Portal Trigger */}
        <div className="pt-6 border-t border-zinc-900 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-zinc-500">
          <p className="font-light">
            &copy; 2026 Wonder Beetle Store · จัดส่งตรงจากแหล่งเพาะพันธุ์มาตรฐาน
          </p>

          <div className="flex items-center gap-4">
            {typeof visitorCount === 'number' && (
              <span className="font-mono text-[11px] text-zinc-500 tabular-nums">
                ผู้เข้าชม {visitorCount.toLocaleString()} ครั้ง
              </span>
            )}
            {onOpenAdmin && (
              <button
                id="footer-admin-btn"
                type="button"
                onClick={onOpenAdmin}
                className="inline-flex items-center gap-1.5 text-[11px] text-zinc-500 hover:text-zinc-200 transition-colors cursor-pointer"
                title="สำหรับเจ้าของร้าน (Staff Portal)"
              >
                <Lock className="w-3 h-3" />
                <span>Staff Portal</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
};
