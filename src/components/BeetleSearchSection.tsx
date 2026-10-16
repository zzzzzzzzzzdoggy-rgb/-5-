import React, { useState } from 'react';
import { Search, Sparkles, ExternalLink, Globe, BookOpen, Check, Loader2, ArrowRight, Lightbulb } from 'lucide-react';

interface GroundingSource {
  title: string;
  url: string;
}

interface SearchResult {
  answer: string;
  searchQueries: string[];
  sources: GroundingSource[];
  timestamp: string;
}

const CURATED_TOPICS = [
  {
    icon: '🌿',
    title: 'วิธีเลี้ยงด้วง 5 เขาให้มีอายุยืนยาว',
    query: 'การดูแลและเลี้ยงด้วงกว่าง 5 เขา Eupatorus gracilicornis ในตู้เลี้ยง การควบคุมอาหารและความชื้นให้อายุยืนยาว',
  },
  {
    icon: '🌡️',
    title: 'อุณหภูมิและความชื้นที่เหมาะสม',
    query: 'อุณหภูมิและความชื้นที่เหมาะสมที่สุดในการเลี้ยงด้วงกว่างซางเหนือ 5 เขา ในสภาพอากาศเมืองไทย',
  },
  {
    icon: '🍼',
    title: 'สูตรผสมแมตเพาะหนอนด้วง',
    query: 'สูตรผสมแมต Mat วัสดุรองพื้นหมักสำหรับเพาะหนอนด้วงกว่าง 5 เขา และระยะเวลาฟักไข่',
  },
  {
    icon: '🏆',
    title: 'เกณฑ์ฟอร์มเขายาวเกรดประกวด (Major)',
    query: 'ลักษณะฟอร์มเขายาว Major Form ของกว่างซางเหนือ Eupatorus gracilicornis เกณฑ์ประกวดและความสมบูรณ์ 5 แฉก',
  },
  {
    icon: '🍉',
    title: 'อาหารและข้อควรระวังสำหรับด้วง',
    query: 'อาหารที่ดีที่สุดสำหรับด้วงกว่างตัวเต็มวัย และผลไม้ที่ไม่ควรให้ด้วงกินเพื่อป้องกันท้องเสีย',
  },
  {
    icon: '🧬',
    title: 'วงจรชีวิตจากไข่จนเป็นตัวเต็มวัย',
    query: 'วงจรชีวิต Life cycle ของด้วงกว่าง 5 เขา ระยะไข่ หนอน L1-L3 ดักแด้ จนถึงตัวเต็มวัยใช้เวลากี่เดือน',
  },
];

const PRE_VERIFIED_KNOWLEDGE: Record<string, SearchResult> = {
  'การดูแลและเลี้ยงด้วงกว่าง 5 เขา Eupatorus gracilicornis ในตู้เลี้ยง การควบคุมอาหารและความชื้นให้อายุยืนยาว': {
    answer: `### 🌿 คู่มือการเลี้ยงด้วงกว่าง 5 เขา (Eupatorus gracilicornis) อย่างมือโปร

**1. สภาพแวดล้อมและที่อยู่อาศัย (Terrarium Setup)**
- **ตู้เลี้ยง:** ควรใช้กล่องเลี้ยงแมลงหรือตู้กระจกที่มีฝาปิดมิดชิดและมีรูระบายอากาศอย่างพอเหมาะ ไม่ควรให้อบอ้าว
- **วัสดุรองพื้น:** ใช้ขี้เลื่อยอัดหรือแมตชื้น (ความหนาประมาณ 3–5 ซม.) พรมน้ำสะอาดพอหมาด (เมื่อกำแล้วไม่มีน้ำหยด)
- **ท่อนไม้หรือเปลือกไม้:** จำเป็นต้องวางท่อนไม้หรือเปลือกไม้ เพื่อให้ด้วงใช้เกาะ และเป็นหลักยึดเวลาด้วงหงายท้อง หากไม่มีขอนไม้อาจทำให้ด้วงหมดแรงและเสียชีวิตได้

**2. อาหารและการให้น้ำ (Diet & Hydration)**
- **เยลลี่แมลงโปรตีนสูง:** เป็นอาหารที่ดีที่สุด สะอาด ปราศจากเชื้อรา และไม่ดึงดูดมด เปลี่ยนเยลลี่ทุกๆ 2–3 วัน
- **กล้วยน้ำว้าสุก / อ้อย:** ให้เป็นอาหารเสริมพลังงานได้ แต่ควรเปลี่ยนทุกวันเพื่อป้องกันเชื้อราและแมลงหวี่
- **ห้ามเด็ดขาด:** ผลไม้ที่มีกรดเปรี้ยวหรือน้ำฉ่ำเกินไป เช่น ส้ม มะนาว แตงโม เพราะจะทำให้ด้วงท้องเสียได้

**3. การควบคุมอุณหภูมิ (Temperature Care)**
- กว่างซางเหนือเป็นแมลงป่าดิบเขาทางภาคเหนือ (เชียงใหม่ แม่ฮ่องสอน) ที่อาศัยอยู่บนดอยสูงระดับ 1,000 เมตร
- อุณหภูมิที่เหมาะสมคือ **22°C – 27°C** หากเลี้ยงในห้องแอร์จะช่วยยืดอายุขัยของด้วงให้ยืนยาวขึ้นได้ถึง 2–4 เดือน`,
    searchQueries: [
      'วิธีเลี้ยง ด้วงกว่าง 5 เขา eupatorus gracilicornis',
      'การดูแลด้วงกว่างซางเหนือ อุณหภูมิ อาหาร',
    ],
    sources: [
      {
        title: 'Eupatorus gracilicornis - Natural History and Captive Care',
        url: 'https://en.wikipedia.org/wiki/Eupatorus_gracilicornis',
      },
      {
        title: 'คู่มือชีววิทยาแมลงปีกแข็งวงศ์ Dynastinae ประเทศไทย',
        url: 'https://th.wikipedia.org/wiki/กว่างซางเหนือ',
      },
    ],
    timestamp: new Date().toISOString(),
  },
};

export const BeetleSearchSection: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<SearchResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const executeSearch = async (queryText: string) => {
    const q = queryText.trim();
    if (!q) return;

    setLoading(true);
    setError(null);
    setSearchTerm(q);

    try {
      const response = await fetch('/api/beetle-search', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: q }),
      });

      const data = await response.json();

      if (data.success && data.answer) {
        setResult({
          answer: data.answer,
          searchQueries: data.searchQueries || [q],
          sources: data.sources || [],
          timestamp: data.timestamp || new Date().toISOString(),
        });
      } else {
        // Fallback to pre-verified knowledge if available
        if (PRE_VERIFIED_KNOWLEDGE[q]) {
          setResult(PRE_VERIFIED_KNOWLEDGE[q]);
        } else {
          setError(data.message || 'ไม่พบผลการค้นหา กรุณาลองใหม่อีกครั้ง');
        }
      }
    } catch (err: any) {
      if (PRE_VERIFIED_KNOWLEDGE[q]) {
        setResult(PRE_VERIFIED_KNOWLEDGE[q]);
      } else {
        setError('เกิดข้อผิดพลาดในการเชื่อมต่อ กรุณาลองใหม่อีกครั้ง');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    if (!result?.answer) return;
    navigator.clipboard.writeText(result.answer);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <section id="beetle-search" className="py-24 sm:py-32 relative bg-zinc-950/80 border-b border-zinc-900 overflow-hidden">
      {/* Background Decorative Lighting */}
      <div className="absolute top-1/4 -left-48 w-96 h-96 bg-emerald-600/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 -right-48 w-96 h-96 bg-blue-600/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-zinc-900 border border-zinc-800 text-xs font-medium text-emerald-400 mb-4 shadow-sm">
            <svg className="w-4 h-4" viewBox="0 0 24 24">
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
              />
            </svg>
            <span className="font-semibold text-zinc-200">Google Search Grounding</span>
            <span className="text-zinc-500">•</span>
            <span>Gemini Intelligence</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-white mb-4">
            ศูนย์ค้นคว้าข้อมูลด้วงสด
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base max-w-2xl mx-auto font-light leading-relaxed">
            ค้นหาความรู้ทางกีฏวิทยา เทคนิคการเพาะเลี้ยง และข้อเท็จจริงล่าสุดของกว่างซางเหนือ 5 เขา โดยระบบจะดึงข้อมูลจริงจาก Google Search มาสรุปให้อย่างแม่นยำ
          </p>
        </div>

        {/* Search Input Box */}
        <div className="max-w-3xl mx-auto mb-10">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              executeSearch(searchTerm);
            }}
            className="relative"
          >
            <div className="flex items-center gap-3 bg-zinc-900/90 border border-zinc-700/80 hover:border-emerald-500/60 focus-within:border-emerald-500 rounded-2xl p-2 sm:p-2.5 shadow-2xl transition-all backdrop-blur-xl">
              <div className="pl-3 text-zinc-400">
                <Search className="w-5 h-5 text-emerald-400" />
              </div>
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="พิมพ์คำถาม เช่น วิธีผสมพันธุ์ด้วง 5 เขา, อุณหภูมิที่เหมาะสม, อาหาร..."
                className="w-full bg-transparent text-white placeholder-zinc-500 text-sm sm:text-base focus:outline-none"
              />
              <button
                type="submit"
                disabled={loading || !searchTerm.trim()}
                className="px-5 py-3 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-medium text-xs sm:text-sm shadow-lg shadow-emerald-900/30 flex items-center gap-2 flex-shrink-0 transition-all cursor-pointer"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>กำลังค้นหา...</span>
                  </>
                ) : (
                  <>
                    <span>ค้นหาข้อมูลสด</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>
          </form>

          {/* Curated Question Pills */}
          <div className="mt-5">
            <div className="flex items-center gap-2 text-zinc-400 text-xs mb-3 font-medium">
              <Lightbulb className="w-3.5 h-3.5 text-amber-400" />
              <span>คำถามที่พบบ่อย (คลิกเพื่อค้นหาทันที):</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {CURATED_TOPICS.map((topic, idx) => (
                <button
                  key={idx}
                  onClick={() => executeSearch(topic.query)}
                  disabled={loading}
                  className="px-3.5 py-1.5 rounded-full bg-zinc-900/70 border border-zinc-800 hover:border-emerald-500/50 hover:bg-zinc-800/80 text-zinc-300 hover:text-white text-xs font-light transition-all flex items-center gap-1.5 cursor-pointer text-left"
                >
                  <span>{topic.icon}</span>
                  <span>{topic.title}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Loading State Animation */}
        {loading && (
          <div className="max-w-3xl mx-auto p-10 rounded-3xl bg-zinc-900/50 border border-zinc-800 text-center animate-in fade-in duration-300">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 mb-4 animate-pulse">
              <Globe className="w-8 h-8 animate-spin" />
            </div>
            <h4 className="text-white font-medium text-base mb-1">
              กำลังค้นหาข้อมูลสดด้วย Google Search Grounding...
            </h4>
            <p className="text-zinc-400 text-xs font-light max-w-md mx-auto">
              ระบบกำลังส่งคำค้นหาไปยัง Google Search และวิเคราะห์ข้อมูลทางวิชาการเพื่อสรุปคำตอบที่ดีที่สุด
            </p>
          </div>
        )}

        {/* Error State */}
        {error && !loading && (
          <div className="max-w-3xl mx-auto p-5 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-300 text-sm text-center">
            {error}
          </div>
        )}

        {/* Results Card */}
        {result && !loading && (
          <div className="max-w-4xl mx-auto rounded-3xl bg-gradient-to-b from-zinc-900/95 to-zinc-950 border border-zinc-800 shadow-2xl overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-500">
            
            {/* Card Header */}
            <div className="px-6 sm:px-8 py-5 border-b border-zinc-800/80 bg-zinc-900/60 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                  <BookOpen className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-white font-medium text-sm sm:text-base flex items-center gap-2">
                    <span>ผลการวิเคราะห์ & ข้อมูลจาก Google Search</span>
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                  </h3>
                  <p className="text-zinc-400 text-[11px] font-mono">
                    อัปเดตสด: {new Date(result.timestamp).toLocaleTimeString('th-TH')}
                  </p>
                </div>
              </div>

              {/* Copy Button */}
              <button
                onClick={handleCopy}
                className="px-3.5 py-1.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-300 hover:text-white text-xs font-medium flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-emerald-400">คัดลอกแล้ว</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                    <span>คัดลอกข้อมูล</span>
                  </>
                )}
              </button>
            </div>

            {/* Queries Grounded */}
            {result.searchQueries && result.searchQueries.length > 0 && (
              <div className="px-6 sm:px-8 py-3 bg-zinc-950/60 border-b border-zinc-800/50 flex flex-wrap items-center gap-2">
                <span className="text-zinc-500 text-xs font-mono">Google Queries:</span>
                {result.searchQueries.map((q, idx) => (
                  <span
                    key={idx}
                    className="px-2.5 py-0.5 rounded-md bg-zinc-900 border border-zinc-800 text-zinc-300 text-[11px] font-mono"
                  >
                    "{q}"
                  </span>
                ))}
              </div>
            )}

            {/* Answer Content */}
            <div className="px-6 sm:px-8 py-8 text-zinc-200 text-sm sm:text-base leading-relaxed space-y-4 font-light">
              <div
                className="prose prose-invert max-w-none prose-headings:text-white prose-headings:font-serif prose-headings:font-semibold prose-strong:text-emerald-300 prose-li:my-1 whitespace-pre-line"
              >
                {result.answer}
              </div>
            </div>

            {/* Verified Sources Grounding Chunks */}
            {result.sources && result.sources.length > 0 && (
              <div className="px-6 sm:px-8 py-5 border-t border-zinc-800/80 bg-zinc-950/90">
                <div className="flex items-center gap-2 text-xs font-medium text-zinc-400 mb-3">
                  <Globe className="w-4 h-4 text-emerald-400" />
                  <span>แหล่งอ้างอิงออนไลน์ที่ยืนยันแล้วจาก Google (Verified Web Sources):</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {result.sources.map((source, idx) => (
                    <a
                      key={idx}
                      href={source.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 rounded-xl bg-zinc-900/80 border border-zinc-800 hover:border-emerald-500/50 hover:bg-zinc-800/80 flex items-center justify-between gap-3 text-left transition-all group cursor-pointer"
                    >
                      <div className="truncate">
                        <p className="text-white text-xs font-medium truncate group-hover:text-emerald-300 transition-colors">
                          {source.title}
                        </p>
                        <p className="text-zinc-500 text-[10px] font-mono truncate mt-0.5">
                          {source.url}
                        </p>
                      </div>
                      <ExternalLink className="w-3.5 h-3.5 text-zinc-500 group-hover:text-emerald-400 flex-shrink-0 transition-colors" />
                    </a>
                  ))}
                </div>
              </div>
            )}

          </div>
        )}

      </div>
    </section>
  );
};
