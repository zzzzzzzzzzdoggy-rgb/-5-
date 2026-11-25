import React, { useState } from 'react';
import { X, Copy, Check, Share2, MessageCircle, ExternalLink } from 'lucide-react';
import { CONTACT_INFO } from '../data/products';
import { ContactInfo } from '../types';

interface ShareModalProps {
  isOpen: boolean;
  onClose: () => void;
  contactInfo?: ContactInfo;
}

export const ShareModal: React.FC<ShareModalProps> = ({
  isOpen,
  onClose,
  contactInfo = CONTACT_INFO,
}) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const currentUrl = typeof window !== 'undefined' ? window.location.href : 'https://wonderbeetle.com';
  const shareQrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(
    currentUrl
  )}&bgcolor=ffffff&color=000000&margin=1`;

  const handleCopy = () => {
    navigator.clipboard.writeText(currentUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleNativeShare = () => {
    if (navigator.share) {
      navigator.share({
        title: 'Wonder Beetle | อาณาจักรด้วงสะสมระดับโลก',
        text: 'ชมคอลเลกชันด้วงคีม ด้วงกว่างชน ด้วง 3 เขาแอสลาส ด้วงดอกไม้ และติดต่อร้าน Wonder Beetle ได้ทุกช่องทาง',
        url: currentUrl,
      });
    } else {
      handleCopy();
    }
  };

  return (
    <div
      id="share-modal"
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in"
      onClick={onClose}
    >
      <div
        className="bg-zinc-950 border border-zinc-800 rounded-3xl max-w-md w-full p-6 sm:p-8 relative shadow-2xl text-center"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-zinc-400 hover:text-white p-2 rounded-full bg-zinc-900 border border-zinc-800 hover:bg-zinc-800 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="w-12 h-12 rounded-full bg-emerald-500/15 text-emerald-400 flex items-center justify-center mx-auto mb-4">
          <Share2 className="w-6 h-6" />
        </div>

        <h3 className="text-xl font-serif text-white mb-1">แชร์ร้าน Wonder Beetle ให้ลูกค้า</h3>
        <p className="text-zinc-400 text-xs mb-6">
          สแกน QR หรือส่งต่อลิงก์เพื่อเปิดเว็บและติดต่อ TikTok, IG, Facebook และ LINE ของร้าน
        </p>

        {/* QR Code for Mobile Scanning */}
        <div className="bg-white p-4 rounded-2xl shadow-xl inline-block mb-5">
          <img
            src={shareQrUrl}
            alt="Scan to open Wonder Beetle website"
            className="w-40 h-40 object-contain mx-auto"
          />
          <span className="text-[10px] text-zinc-500 block mt-1 font-mono">
            สแกนเพื่อเปิดบนมือถือ
          </span>
        </div>

        {/* Connected Social Quick Links */}
        <div className="grid grid-cols-3 gap-2 mb-4">
          <a
            href={contactInfo.tiktokUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="py-2 px-2 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 hover:border-cyan-500/50 rounded-xl text-[11px] font-medium text-cyan-300 flex items-center justify-center gap-1 transition-colors"
          >
            <span>TikTok</span>
            <ExternalLink className="w-3 h-3" />
          </a>
          <a
            href={contactInfo.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="py-2 px-2 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 hover:border-pink-500/50 rounded-xl text-[11px] font-medium text-pink-300 flex items-center justify-center gap-1 transition-colors"
          >
            <span>Instagram</span>
            <ExternalLink className="w-3 h-3" />
          </a>
          <a
            href={contactInfo.beetlePageUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="py-2 px-2 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 hover:border-blue-500/50 rounded-xl text-[11px] font-medium text-blue-300 flex items-center justify-center gap-1 transition-colors"
          >
            <span>Facebook</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>

        {/* Copy Link Field */}
        <div className="flex items-center gap-2 bg-zinc-900 border border-zinc-800 rounded-xl p-2 mb-4">
          <input
            type="text"
            readOnly
            value={currentUrl}
            className="bg-transparent text-xs text-zinc-300 px-2 flex-1 focus:outline-none truncate font-mono"
          />
          <button
            onClick={handleCopy}
            className="px-3 py-1.5 bg-emerald-500 hover:bg-emerald-400 text-black text-xs font-bold rounded-lg transition-colors flex items-center gap-1 cursor-pointer"
          >
            {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'คัดลอกแล้ว' : 'คัดลอก'}</span>
          </button>
        </div>

        {/* Quick Social Share Buttons */}
        <div className="grid grid-cols-2 gap-2.5">
          <a
            href={`https://social-plugins.line.me/lineit/share?url=${encodeURIComponent(currentUrl)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="py-2.5 px-3 bg-[#00B900] hover:bg-[#009900] text-white text-xs font-semibold rounded-xl flex items-center justify-center gap-1.5 transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            <span>แชร์ลง LINE</span>
          </a>

          <button
            onClick={handleNativeShare}
            className="py-2.5 px-3 bg-zinc-800 hover:bg-zinc-700 text-white text-xs font-semibold rounded-xl flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
          >
            <Share2 className="w-4 h-4" />
            <span>แชร์อื่นๆ</span>
          </button>
        </div>
      </div>
    </div>
  );
};
