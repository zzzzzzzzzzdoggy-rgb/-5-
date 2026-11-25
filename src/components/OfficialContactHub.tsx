import React, { useState } from 'react';
import { ContactInfo } from '../types';
import {
  Phone,
  ExternalLink,
  Copy,
  Check,
  QrCode,
  MessageSquare,
  Link2,
} from 'lucide-react';

interface OfficialContactHubProps {
  contactInfo: ContactInfo;
  onOpenShare?: () => void;
  onNotify?: (msg: string) => void;
}

export const OfficialContactHub: React.FC<OfficialContactHubProps> = ({
  contactInfo,
  onOpenShare,
  onNotify,
}) => {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleCopy = (key: string, value: string, label: string) => {
    navigator.clipboard.writeText(value);
    setCopiedKey(key);
    onNotify?.(`คัดลอก ${label} (${value}) เรียบร้อยแล้ว`);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const channels = [
    {
      id: 'tiktok',
      platform: 'TikTok',
      handle: contactInfo.tiktokHandle,
      subtitle: 'คลิปด้วงคัดเกรด & รีวิวสด',
      cta: 'เปิดช่อง TikTok',
      href: contactInfo.tiktokUrl,
      copyValue: contactInfo.tiktokHandle,
      accentBorder: 'hover:border-cyan-400/60',
      iconFrame: 'bg-zinc-950 border-zinc-700 text-white group-hover:border-cyan-400/70',
      ctaColor: 'text-cyan-300',
      nodeColor: 'bg-cyan-400',
      external: true,
      icon: (
        <svg className="w-7 h-7" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
        </svg>
      ),
    },
    {
      id: 'instagram',
      platform: 'Instagram',
      handle: contactInfo.instagramHandle,
      subtitle: 'ภาพด้วงสวย & สตอรี่อัปเดต',
      cta: 'เปิด Instagram',
      href: contactInfo.instagramUrl,
      copyValue: contactInfo.instagramHandle,
      accentBorder: 'hover:border-pink-400/60',
      iconFrame: 'bg-gradient-to-tr from-amber-500/20 via-pink-500/20 to-purple-500/20 border-pink-500/40 text-pink-300 group-hover:border-pink-400/80',
      ctaColor: 'text-pink-300',
      nodeColor: 'bg-pink-400',
      external: true,
      icon: (
        <svg className="w-7 h-7" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
        </svg>
      ),
    },
    {
      id: 'facebook',
      platform: 'Facebook เพจ',
      handle: contactInfo.beetlePageName,
      subtitle: 'เพจทางการ & ทักแชทเพจ',
      cta: 'ไปที่เพจ FB',
      href: contactInfo.beetlePageUrl,
      copyValue: contactInfo.beetlePageUrl,
      accentBorder: 'hover:border-blue-400/60',
      iconFrame: 'bg-blue-500/15 border-blue-500/40 text-blue-400 group-hover:border-blue-400/80',
      ctaColor: 'text-blue-300',
      nodeColor: 'bg-blue-400',
      external: true,
      icon: (
        <svg className="w-7 h-7" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.469h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.469h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
        </svg>
      ),
    },
    {
      id: 'line',
      platform: 'LINE แชทตรง',
      handle: `ID: ${contactInfo.lineId}`,
      subtitle: 'สั่งซื้อ & ปรึกษาสายพันธุ์ไว',
      cta: 'แอด LINE เลย',
      href: contactInfo.lineUrl,
      copyValue: contactInfo.lineId,
      accentBorder: 'hover:border-[#00B900]/70',
      iconFrame: 'bg-[#00B900]/15 border-[#00B900]/45 text-[#00B900] group-hover:border-[#00B900]',
      ctaColor: 'text-emerald-300',
      nodeColor: 'bg-[#00B900]',
      external: true,
      icon: (
        <svg className="w-7 h-7" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M24 10.304c0-5.369-5.383-9.738-12-9.738-6.616 0-12 4.369-12 9.738 0 4.814 4.269 8.846 10.036 9.608.391.084.922.258 1.057.592.101.254.033.649.015.82-.023.186-.113.681-.223 1.127-.146.593-.728 2.871.353 2.417 1.082-.455 5.834-3.424 7.994-5.918 1.839-2.122 2.768-4.392 2.768-8.646zm-16.14 3.195h-2.162c-.171 0-.311-.139-.311-.311V8.653c0-.171.14-.311.311-.311.172 0 .311.14.311.311v4.223h1.851c.172 0 .311.139.311.311 0 .172-.139.312-.311.312zm3.896-.312c0 .172-.14.312-.312.312-.172 0-.311-.14-.311-.312V8.653c0-.171.139-.311.311-.311.172 0 .312.14.312.311v4.535zm2.716 0c0 .172-.139.312-.311.312h-2.164c-.172 0-.311-.14-.311-.312V8.653c0-.171.139-.311.311-.311h2.164c.172 0 .311.14.311.311 0 .172-.139.311-.311.311h-1.853v1.365h1.853c.172 0 .311.14.311.311 0 .172-.139.312-.311.312h-1.853v1.365h1.853c.172 0 .311.139.311.311zm3.842-2.589l-2.023 2.764c-.066.091-.173.136-.279.136-.089 0-.179-.036-.25-.107-.123-.122-.143-.314-.047-.456l2.008-2.744h-1.742c-.172 0-.312-.14-.312-.311V8.653c0-.171.14-.311.312-.311h2.333c.172 0 .311.14.311.311v4.256z" />
        </svg>
      ),
    },
    {
      id: 'phone',
      platform: 'โทรติดต่อด่วน',
      handle: contactInfo.phone,
      subtitle: 'สอบถาม / นัดรับ / เคลมด่วน',
      cta: 'กดโทรออกทันที',
      href: `tel:${contactInfo.phoneClean}`,
      copyValue: contactInfo.phoneClean,
      accentBorder: 'hover:border-amber-400/60',
      iconFrame: 'bg-amber-500/15 border-amber-500/40 text-amber-300 group-hover:border-amber-400/80',
      ctaColor: 'text-amber-300',
      nodeColor: 'bg-amber-400',
      external: false,
      icon: <Phone className="w-7 h-7" />,
    },
  ];

  return (
    <div
      id="official-contact-hub"
      className="w-full max-w-6xl mx-auto mt-10 sm:mt-12 bg-zinc-950/90 backdrop-blur-xl border border-zinc-800/90 rounded-3xl p-5 sm:p-7 shadow-2xl text-left"
    >
      {/* Hub Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 border-b border-zinc-800/80">
        <div>
          <div className="flex flex-wrap items-center gap-2 text-xs text-amber-300 font-medium mb-1.5">
            <Link2 className="w-3.5 h-3.5 text-amber-400 shrink-0" />
            <span>ช่องทางติดต่อและโซเชียลอย่างเป็นทางการ</span>
            <span className="text-zinc-600" aria-hidden="true">·</span>
            <span className="text-zinc-400">เชื่อมโยงครบทุกแพลตฟอร์ม</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-serif text-white tracking-wide">
            ติดต่อ Wonder Beetle ได้ทันที
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <a
            href={contactInfo.lineUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2.5 rounded-xl bg-[#00B900] hover:bg-[#00a000] text-white text-xs font-bold whitespace-nowrap transition-colors flex items-center gap-2 cursor-pointer"
          >
            <MessageSquare className="w-4 h-4 shrink-0" />
            <span>ทักแชท LINE ด่วน</span>
          </a>

          {onOpenShare && (
            <button
              type="button"
              onClick={onOpenShare}
              className="px-4 py-2.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-zinc-200 hover:text-white text-xs font-medium whitespace-nowrap transition-colors flex items-center gap-2 cursor-pointer"
            >
              <QrCode className="w-4 h-4 text-amber-400 shrink-0" />
              <span>QR รวมช่องทางร้าน</span>
            </button>
          )}
        </div>
      </div>

      {/* Connected 5-Channel Grid with Desktop Network Rail */}
      <div className="relative pt-6">
        {/* Horizontal Connecting Rail on Desktop showing unified link network */}
        <div
          aria-hidden="true"
          className="hidden lg:block absolute top-[54px] left-12 right-12 h-px bg-gradient-to-r from-cyan-500/40 via-pink-500/40 via-blue-500/40 to-amber-500/40 pointer-events-none"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5 sm:gap-4 relative z-10">
          {channels.map((ch) => (
            <div
              key={ch.id}
              className={`group relative rounded-2xl bg-zinc-900/80 border border-zinc-800 ${ch.accentBorder} transition-all duration-200 hover:-translate-y-0.5 flex flex-col justify-between overflow-hidden`}
            >
              {/* Main Clickable Channel Area */}
              <a
                href={ch.href}
                target={ch.external ? '_blank' : undefined}
                rel={ch.external ? 'noopener noreferrer' : undefined}
                className="p-4 sm:p-5 flex-1 flex flex-col justify-between focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 rounded-t-2xl"
              >
                <div className="flex items-start justify-between gap-3 mb-4">
                  <div
                    className={`w-13 h-13 rounded-2xl border flex items-center justify-center transition-colors shrink-0 ${ch.iconFrame}`}
                  >
                    {ch.icon}
                  </div>
                  <ExternalLink className="w-4 h-4 text-zinc-500 group-hover:text-white transition-colors shrink-0 mt-1" />
                </div>

                <div>
                  <div className="flex items-center gap-1.5 mb-0.5">
                    <span className={`w-1.5 h-1.5 rounded-full ${ch.nodeColor} shrink-0`} aria-hidden="true" />
                    <h3 className="text-base sm:text-lg font-bold text-white leading-tight">
                      {ch.platform}
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm font-medium text-zinc-200 truncate tabular-nums">
                    {ch.handle}
                  </p>
                  <p className="text-xs text-zinc-400 mt-1 font-light line-clamp-1">
                    {ch.subtitle}
                  </p>
                </div>

                <div className={`mt-3 pt-3 border-t border-zinc-800/80 text-xs font-semibold flex items-center justify-between ${ch.ctaColor}`}>
                  <span className="whitespace-nowrap">{ch.cta}</span>
                  <span aria-hidden="true" className="group-hover:translate-x-0.5 transition-transform">→</span>
                </div>
              </a>

              {/* Sibling Quick Copy Strip (Never nested inside <a>) */}
              <button
                type="button"
                onClick={() => handleCopy(ch.id, ch.copyValue, ch.platform)}
                className="w-full px-4 py-2 bg-zinc-950/80 hover:bg-zinc-800/90 border-t border-zinc-800/80 text-[11px] text-zinc-400 hover:text-zinc-200 flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                title={`คัดลอกข้อมูล ${ch.platform}`}
              >
                {copiedKey === ch.id ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span className="text-emerald-400 font-medium">คัดลอกแล้ว</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3 h-3 shrink-0" />
                    <span>คัดลอก {ch.id === 'facebook' ? 'ลิงก์เพจ' : ch.id === 'phone' ? 'เบอร์โทร' : 'ไอดี'}</span>
                  </>
                )}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Connected Secondary Account Strip (Personal FB + Fast Actions) */}
      <div className="mt-5 pt-4 border-t border-zinc-800/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-zinc-400">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <span>บัญชีเจ้าของร้านโดยตรง:</span>
          <a
            href={contactInfo.facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-300 hover:text-blue-200 underline underline-offset-4 decoration-blue-500/40 font-medium inline-flex items-center gap-1.5"
          >
            <span>Facebook ส่วนตัว ({contactInfo.facebookName})</span>
            <ExternalLink className="w-3 h-3" />
          </a>
          <span className="text-zinc-700 hidden sm:inline" aria-hidden="true">·</span>
          <span className="text-zinc-400">เปิดบริการทุกวัน 09:00 – 22:00 น.</span>
        </div>

        <button
          type="button"
          onClick={() =>
            handleCopy(
              'all-links',
              `Wonder Beetle Official Channels\nTikTok: ${contactInfo.tiktokUrl}\nIG: ${contactInfo.instagramUrl}\nFacebook Page: ${contactInfo.beetlePageUrl}\nLINE: ${contactInfo.lineUrl} (ID: ${contactInfo.lineId})\nโทร: ${contactInfo.phone}`,
              'รวมช่องทางติดต่อทั้งหมด'
            )
          }
          className="text-zinc-300 hover:text-amber-300 transition-colors inline-flex items-center gap-1.5 font-medium cursor-pointer whitespace-nowrap"
        >
          {copiedKey === 'all-links' ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-400" />
              <span className="text-emerald-400">คัดลอกครบทุกช่องทางแล้ว</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" />
              <span>คัดลอกรวมทุกช่องทาง (ส่งให้เพื่อน)</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};
