import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Eye, Lock, Maximize2, Minimize2 } from 'lucide-react';
import { doc, getDoc, increment, serverTimestamp, updateDoc } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { useStudio } from '../context/StudioContext';
import { DocmacLogo } from '../components/DocmacLogo';
import { DOCMAC_REAL_PROJECTS } from '../data/docmacPortfolio';

export interface PitchSlide {
  title: string;
  subtitle?: string;
  body?: string;
  imageUrl?: string;
}

interface PitchDeckDoc {
  id: string;
  slug: string;
  title: string;
  clientName: string;
  passcodeHash: string;
  summary?: string;
  slides: PitchSlide[];
  viewCount: number;
  status: 'active' | 'archived';
}

export async function sha256Hex(input: string): Promise<string> {
  const data = new TextEncoder().encode(input.trim());
  const buf = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(buf))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

const DEMO_SLIDES: PitchSlide[] = [
  {
    title: '01. Creative Direction & Cultural Thesis',
    subtitle: 'DOCMAC Design Proposal',
    body: 'Kết nối chiều sâu di sản Việt Nam với ngôn ngữ thiết kế tối giản đương đại để tạo dấu ấn thương hiệu bền vững và dễ nhận diện trên kệ hàng quốc tế.',
    imageUrl: DOCMAC_REAL_PROJECTS[0]?.coverImage,
  },
  {
    title: '02. Visual System & Typography',
    subtitle: 'Brand Architecture',
    body: 'Hệ lưới biên tập chuẩn xác, phông chữ serif giàu bản sắc kết hợp khoảng thở Wabi-Sabi và sắc đỏ son ấn triện làm điểm nhấn.',
    imageUrl: DOCMAC_REAL_PROJECTS[1]?.coverImage,
  },
  {
    title: '03. Packaging & Material Finishing',
    subtitle: 'Tactile Execution',
    body: 'Đề xuất chất liệu giấy mỹ thuật có vân, ép kim vàng mờ và kỹ thuật dập chìm giúp gia tăng cảm nhận giá trị ngay từ lần chạm đầu tiên.',
    imageUrl: DOCMAC_REAL_PROJECTS[2]?.coverImage,
  },
];

export function PitchDeckPage() {
  const { slug = '' } = useParams();
  const { t } = useStudio();

  const [deck, setDeck] = useState<PitchDeckDoc | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  const [passcode, setPasscode] = useState('');
  const [unlocked, setUnlocked] = useState(false);
  const [unlockError, setUnlockError] = useState('');
  const [slideIdx, setSlideIdx] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    let active = true;
    async function fetchDeck() {
      setLoading(true);
      setNotFound(false);
      if (!slug) {
        setNotFound(true);
        setLoading(false);
        return;
      }

      // Built-in showcase preview deck for clients exploring the feature
      if (slug === 'docmac-vip-demo') {
        const hash = await sha256Hex('2026');
        if (!active) return;
        setDeck({
          id: 'docmac-vip-demo',
          slug: 'docmac-vip-demo',
          title: 'DOCMAC Executive Credential Deck',
          clientName: 'Partner Preview',
          passcodeHash: hash,
          summary: 'Bản trình bày mẫu minh họa trải nghiệm Pitch Deck bảo mật bằng mật khẩu dành cho khách hàng doanh nghiệp.',
          slides: DEMO_SLIDES,
          viewCount: 1,
          status: 'active',
        });
        setUnlocked(sessionStorage.getItem(`docmac_deck_${slug}`) === '1');
        setLoading(false);
        return;
      }

      try {
        const snap = await getDoc(doc(db, 'pitchDecks', slug));
        if (!active) return;
        if (!snap.exists()) {
          setNotFound(true);
        } else {
          const data = snap.data();
          setDeck({
            id: snap.id,
            slug: String(data.slug || snap.id),
            title: String(data.title || 'Client Proposal'),
            clientName: String(data.clientName || 'Client'),
            passcodeHash: String(data.passcodeHash || ''),
            summary: data.summary ? String(data.summary) : undefined,
            slides: Array.isArray(data.slides) ? (data.slides as PitchSlide[]) : [],
            viewCount: Number(data.viewCount || 0),
            status: data.status === 'archived' ? 'archived' : 'active',
          });
          setUnlocked(sessionStorage.getItem(`docmac_deck_${slug}`) === '1');
        }
      } catch {
        if (active) setNotFound(true);
      } finally {
        if (active) setLoading(false);
      }
    }
    fetchDeck();
    return () => {
      active = false;
    };
  }, [slug]);

  useEffect(() => {
    if (!unlocked || !deck) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') setSlideIdx((i) => Math.min(deck.slides.length - 1, i + 1));
      if (e.key === 'ArrowLeft') setSlideIdx((i) => Math.max(0, i - 1));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [unlocked, deck]);

  const handleUnlock = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!deck) return;
    setUnlockError('');
    const candidateHash = await sha256Hex(passcode);
    if (candidateHash !== deck.passcodeHash) {
      setUnlockError(t('Mã truy cập chưa đúng. Vui lòng kiểm tra lại.', 'Incorrect passcode. Please try again.'));
      return;
    }
    setUnlocked(true);
    try {
      sessionStorage.setItem(`docmac_deck_${slug}`, '1');
    } catch {
      // ignore storage errors
    }
    if (deck.id !== 'docmac-vip-demo') {
      try {
        await updateDoc(doc(db, 'pitchDecks', deck.id), {
          viewCount: increment(1),
          lastViewedAt: serverTimestamp(),
        });
        setDeck((prev) => (prev ? { ...prev, viewCount: prev.viewCount + 1 } : prev));
      } catch {
        // non-blocking telemetry
      }
    }
  };

  if (loading) {
    return (
      <div className="min-h-[65vh] flex items-center justify-center text-xs font-mono-tech uppercase text-[#444444]">
        {t('Đang tải hồ sơ trình bày...', 'Loading presentation deck...')}
      </div>
    );
  }

  if (notFound || !deck) {
    return (
      <div className="max-w-xl mx-auto px-6 py-28 text-center space-y-5">
        <p className="text-xs font-mono-tech uppercase tracking-[0.2em] text-[#A00000]">Private Deck</p>
        <h1 className="font-editorial text-3xl text-[#111111]">
          {t('Không tìm thấy Pitch Deck hoặc liên kết đã hết hạn.', 'Presentation deck not found or archived.')}
        </h1>
        <Link to="/" className="inline-block px-6 py-3 bg-[#111111] text-white text-xs font-mono-tech uppercase">
          {t('Về Trang chủ', 'Return Home')}
        </Link>
      </div>
    );
  }

  if (!unlocked) {
    return (
      <div className="min-h-[75vh] flex items-center justify-center px-4 py-16 bg-[#111111] text-white">
        <div className="max-w-md w-full bg-[#181818] border border-white/15 p-8 sm:p-10 space-y-6 text-center">
          <div className="flex justify-center">
            <DocmacLogo surface="dark" size="md" showWordmark />
          </div>
          <div className="space-y-2">
            <p className="text-[11px] font-mono-tech uppercase tracking-[0.2em] text-[#B49B70] inline-flex items-center gap-1.5">
              <Lock className="w-3.5 h-3.5" />
              {t('Tài liệu Bảo mật', 'Confidential Proposal')}
            </p>
            <h1 className="font-editorial text-2xl sm:text-3xl text-white">{deck.title}</h1>
            <p className="text-xs font-mono-tech text-white/60">
              {t('Dành riêng cho', 'Prepared for')}: {deck.clientName}
            </p>
          </div>

          <form onSubmit={handleUnlock} className="space-y-3 text-left">
            <input
              type="password"
              required
              autoFocus
              value={passcode}
              onChange={(e) => setPasscode(e.target.value)}
              placeholder={t('Nhập mật khẩu truy cập...', 'Enter access passcode...')}
              className="w-full bg-black/40 border border-white/25 px-4 py-3 text-sm text-white text-center font-mono-tech tracking-[0.18em] focus:outline-none focus:border-[#A00000]"
            />
            {unlockError && <p className="text-xs text-red-300 text-center">{unlockError}</p>}
            <button
              type="submit"
              className="w-full py-3.5 text-xs font-mono-tech uppercase tracking-[0.16em] text-white cursor-pointer"
              style={{ backgroundColor: 'var(--docmac-crimson)' }}
            >
              {t('Mở bản trình bày', 'Unlock Presentation')}
            </button>
          </form>

          {deck.id === 'docmac-vip-demo' && (
            <p className="text-[11px] font-mono-tech text-white/45">
              Demo passcode: 2026
            </p>
          )}
        </div>
      </div>
    );
  }

  const currentSlide = deck.slides[slideIdx] || { title: deck.title, body: deck.summary };

  return (
    <div className={isFullscreen ? 'fixed inset-0 z-50 bg-[#111111] text-white flex flex-col' : 'min-h-[82vh] bg-[#111111] text-white flex flex-col'}>
      {/* Top Bar */}
      <div className="px-4 sm:px-8 py-4 border-b border-white/12 flex items-center justify-between gap-4">
        <div className="min-w-0">
          <p className="text-[10px] font-mono-tech uppercase tracking-[0.18em] text-[#B49B70] truncate">
            {deck.clientName} · {deck.title}
          </p>
        </div>
        <div className="flex items-center gap-4 text-xs font-mono-tech text-white/70 shrink-0">
          <span className="inline-flex items-center gap-1">
            <Eye className="w-3.5 h-3.5" />
            {deck.viewCount}
          </span>
          <span>
            {String(slideIdx + 1).padStart(2, '0')} / {String(Math.max(1, deck.slides.length)).padStart(2, '0')}
          </span>
          <button
            type="button"
            onClick={() => setIsFullscreen((v) => !v)}
            aria-label="Toggle fullscreen"
            className="p-1.5 hover:text-white cursor-pointer"
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Slide Stage */}
      <div className="flex-1 max-w-[1320px] w-full mx-auto px-5 sm:px-10 py-8 sm:py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className={currentSlide.imageUrl ? 'lg:col-span-5 space-y-4' : 'lg:col-span-10 space-y-4'}>
          {currentSlide.subtitle && (
            <p className="text-xs font-mono-tech uppercase tracking-[0.2em] text-[#B49B70]">
              {currentSlide.subtitle}
            </p>
          )}
          <h2 className="font-editorial text-3xl sm:text-5xl text-white leading-[1.08]">
            {currentSlide.title}
          </h2>
          {currentSlide.body && (
            <p className="text-sm sm:text-base text-white/75 leading-[1.8]">
              {currentSlide.body}
            </p>
          )}
        </div>

        {currentSlide.imageUrl && (
          <div className="lg:col-span-7 bg-black/40 border border-white/12 overflow-hidden">
            <img
              src={currentSlide.imageUrl}
              alt={currentSlide.title}
              referrerPolicy="no-referrer"
              className="w-full max-h-[58vh] object-cover"
            />
          </div>
        )}
      </div>

      {/* Slide Controls */}
      <div className="px-4 sm:px-8 py-4 border-t border-white/12 flex items-center justify-between gap-4">
        <button
          type="button"
          disabled={slideIdx <= 0}
          onClick={() => setSlideIdx((i) => Math.max(0, i - 1))}
          className="inline-flex items-center gap-2 px-4 py-2 border border-white/20 text-xs font-mono-tech uppercase disabled:opacity-35 hover:border-white cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          {t('Trước', 'Prev')}
        </button>

        <div className="flex items-center gap-1.5">
          {deck.slides.map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Slide ${i + 1}`}
              onClick={() => setSlideIdx(i)}
              className={`h-1.5 transition-all cursor-pointer ${i === slideIdx ? 'w-7 bg-[#A00000]' : 'w-2 bg-white/30'}`}
            />
          ))}
        </div>

        <button
          type="button"
          disabled={slideIdx >= deck.slides.length - 1}
          onClick={() => setSlideIdx((i) => Math.min(deck.slides.length - 1, i + 1))}
          className="inline-flex items-center gap-2 px-4 py-2 bg-[#A00000] text-white text-xs font-mono-tech uppercase disabled:opacity-35 cursor-pointer"
        >
          {t('Tiếp', 'Next')}
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
