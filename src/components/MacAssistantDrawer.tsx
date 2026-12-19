import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, RotateCcw, Send, X } from 'lucide-react';
import { useStudio } from '../context/StudioContext';

interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export function MacAssistantDrawer() {
  const { lang, t, projects, artLibrary } = useStudio();
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorText, setErrorText] = useState('');
  const endRef = useRef<HTMLDivElement>(null);

  const initialGreeting =
    lang === 'vi'
      ? 'Xin chào, tôi là MÁC — trợ lý sáng tạo của Độc Mác Design. Tôi có thể tư vấn dịch vụ, quy trình 6 bước, bao bì di sản, phong cách Wabi-Sabi hoặc ước tính nhanh dự án cho bạn.'
      : 'Welcome. I am MÁC — DOCMAC Creative Concierge. Ask about our services, 6-step process, heritage packaging, Wabi-Sabi direction, or quick project estimates.';

  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', text: initialGreeting },
  ]);

  useEffect(() => {
    if (open) {
      endRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, loading, open]);

  const resetChat = () => {
    setErrorText('');
    setInput('');
    setMessages([{ role: 'model', text: initialGreeting }]);
  };

  const sendMessage = async (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed || loading) return;

    setErrorText('');
    const priorHistory = messages.slice(-6);
    setMessages((prev) => [...prev, { role: 'user', text: trimmed }]);
    setInput('');
    setLoading(true);

    try {
      const cmsContext = `Published Projects: ${projects
        .slice(0, 12)
        .map((p) => `${p.titleEn} (${p.category}, ${p.style})`)
        .join('; ')}. Art Library Topics: ${artLibrary
        .slice(0, 8)
        .map((a) => a.titleEn)
        .join('; ')}.`;

      const res = await fetch('/api/mac-assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: trimmed,
          history: priorHistory,
          lang,
          cmsContext,
        }),
      });

      const data = (await res.json()) as { reply?: string; error?: string; message?: string };
      if (!res.ok || !data.reply) {
        setErrorText(
          data.message ||
            data.error ||
            t('MÁC tạm bận trong giây lát. Vui lòng thử lại.', 'MÁC is briefly busy. Please try again.')
        );
        return;
      }

      setMessages((prev) => [...prev, { role: 'model', text: data.reply! }]);
    } catch {
      setErrorText(
        t('Không thể kết nối tới máy chủ trợ lý MÁC. Vui lòng thử lại.', 'Network error contacting MÁC server.')
      );
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  const quickPrompts = [
    t('Báo giá bao bì & nhận diện', 'Packaging & branding cost'),
    t('Tư vấn bao bì di sản', 'Heritage packaging advice'),
    t('Quy trình 6 bước của Độc Mác?', '6-step design process?'),
    t('Gợi ý phong cách Wabi-Sabi', 'Wabi-Sabi direction'),
  ];

  return (
    <>
      {!open && (
        <button
          type="button"
          data-cursor="hide"
          onClick={() => setOpen(true)}
          aria-label="Open MÁC Creative Assistant"
          className="fixed bottom-[calc(4.5rem+env(safe-area-inset-bottom))] lg:bottom-6 right-4 lg:right-6 z-[45] group flex items-center gap-3 pl-2 pr-5 py-2 rounded-full bg-[#111111]/95 backdrop-blur-md text-white border border-white/15 shadow-[0_12px_32px_rgba(17,17,17,0.28)] hover:shadow-[0_14px_38px_rgba(160,0,0,0.3)] hover:border-[#B49B70]/60 hover:-translate-y-0.5 transition-all duration-300 cursor-pointer"
        >
          {/* Bespoke Seal Monogram Avatar */}
          <span className="relative w-9 h-9 rounded-full bg-[#A00000] flex items-center justify-center shrink-0 border border-white/20 shadow-inner">
            <span className="font-editorial text-lg leading-none text-white italic pr-0.5">M</span>
            <span
              aria-hidden="true"
              className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-[#4ADE80] ring-2 ring-[#111111]"
            />
          </span>

          {/* Crisp Editorial Typography */}
          <span className="text-left leading-tight">
            <span className="block text-xs font-medium tracking-[0.06em] text-white group-hover:text-[#E7DFD2] transition-colors">
              {t('Hỏi MÁC', 'Ask MÁC')}
            </span>
            <span className="block text-[10px] font-mono-tech tracking-[0.12em] uppercase text-[#B49B70]">
              {t('Tư vấn Studio', 'Concierge')}
            </span>
          </span>
        </button>
      )}

      {open && (
        <aside
          data-cursor="hide"
          aria-label="MÁC Creative Assistant"
          className="fixed bottom-[calc(4.5rem+env(safe-area-inset-bottom))] lg:bottom-6 right-3 sm:right-5 lg:right-6 z-50 w-[calc(100vw-1.5rem)] max-w-[390px] h-[540px] max-h-[75vh] rounded-2xl overflow-hidden bg-[#F5F2EB] border border-[#111111]/15 shadow-[0_24px_64px_rgba(17,17,17,0.32)] flex flex-col"
        >
          {/* Luxury Obsidian Header */}
          <div className="bg-[#111111] text-white px-4 py-3.5 flex items-center justify-between gap-3 border-b border-white/10">
            <div className="flex items-center gap-3 min-w-0">
              <span className="relative w-9 h-9 rounded-full bg-[#A00000] flex items-center justify-center shrink-0 border border-white/20">
                <span className="font-editorial text-lg leading-none text-white italic pr-0.5">M</span>
                <span
                  aria-hidden="true"
                  className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-[#4ADE80] ring-2 ring-[#111111]"
                />
              </span>
              <div className="min-w-0">
                <p className="text-xs font-medium tracking-[0.08em] uppercase text-white truncate">
                  MÁC · {t('Trợ lý Độc Mác', 'DOCMAC Concierge')}
                </p>
                <p className="text-[10px] font-mono-tech text-[#B49B70] truncate">
                  {t('Phản hồi tức thì · Song ngữ VI/EN', 'Instant guidance · Bilingual')}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={resetChat}
                title={t('Làm mới hội thoại', 'Reset conversation')}
                aria-label="Reset conversation"
                className="p-1.5 rounded-full text-white/65 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close assistant"
                className="p-1.5 rounded-full text-white/75 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Conversation Stream */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 no-scrollbar">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`p-3.5 text-[13px] leading-[1.6] whitespace-pre-line ${
                  msg.role === 'user'
                    ? 'ml-9 rounded-2xl rounded-br-sm bg-[#111111] text-white shadow-sm'
                    : 'mr-5 rounded-2xl rounded-bl-sm bg-white border border-[#111111]/10 text-[#111111] shadow-sm'
                }`}
              >
                {msg.text}
              </div>
            ))}

            {loading && (
              <div className="mr-12 px-4 py-3 rounded-2xl rounded-bl-sm bg-white border border-[#111111]/10 inline-flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#A00000] animate-bounce [animation-delay:-0.3s]" />
                <span className="w-1.5 h-1.5 rounded-full bg-[#A00000] animate-bounce [animation-delay:-0.15s]" />
                <span className="w-1.5 h-1.5 rounded-full bg-[#A00000] animate-bounce" />
                <span className="ml-1.5 text-[11px] font-mono-tech text-[#444444]">
                  {t('MÁC đang soạn...', 'Thinking...')}
                </span>
              </div>
            )}

            {errorText && (
              <div className="p-3 rounded-xl bg-[#A00000]/10 border border-[#A00000]/25 text-xs text-[#A00000]">
                {errorText}
              </div>
            )}
            <div ref={endRef} />
          </div>

          {/* Clean Wrapped Quick Prompts (Zero Ugly Scrollbar!) */}
          <div className="px-3.5 py-2.5 border-t border-[#111111]/10 flex flex-wrap gap-1.5 bg-white/65">
            {quickPrompts.map((q) => (
              <button
                key={q}
                type="button"
                disabled={loading}
                onClick={() => sendMessage(q)}
                className="px-2.5 py-1 rounded-full text-[11px] bg-white border border-[#111111]/12 text-[#333333] hover:border-[#A00000] hover:text-[#A00000] transition-colors cursor-pointer disabled:opacity-50"
              >
                {q}
              </button>
            ))}
          </div>

          {/* Message Input */}
          <form onSubmit={handleSubmit} className="p-3 bg-white border-t border-[#111111]/12 flex items-center gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={t('Nhập câu hỏi cho MÁC...', 'Ask MÁC about services or briefs...')}
              className="flex-1 px-3.5 py-2 rounded-full text-sm bg-[#F5F2EB]/70 border border-[#111111]/15 focus:outline-none focus:border-[#A00000] focus:bg-white min-w-0 transition-colors"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              aria-label="Send message"
              className="w-9 h-9 rounded-full flex items-center justify-center text-white cursor-pointer disabled:opacity-35 transition-opacity shrink-0"
              style={{ backgroundColor: 'var(--docmac-crimson)' }}
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>

          {/* Compact Action Footer Links */}
          <div className="px-3.5 py-2 bg-[#111111] text-white/80 flex items-center justify-between gap-2 text-[10px] font-mono-tech uppercase tracking-[0.06em]">
            <div className="flex items-center gap-3">
              <Link to="/quote" onClick={() => setOpen(false)} className="hover:text-[#B49B70] transition-colors">
                {t('Báo giá', 'Quote')}
              </Link>
              <span aria-hidden="true" className="text-white/25">·</span>
              <Link to="/mockup-3d" onClick={() => setOpen(false)} className="hover:text-[#B49B70] transition-colors">
                3D
              </Link>
              <span aria-hidden="true" className="text-white/25">·</span>
              <Link to="/audit" onClick={() => setOpen(false)} className="hover:text-[#B49B70] transition-colors">
                Audit 1-1
              </Link>
            </div>
            <Link
              to="/start-a-project"
              onClick={() => setOpen(false)}
              className="inline-flex items-center gap-0.5 text-[#E7DFD2] hover:text-white transition-colors"
            >
              {t('Gửi Brief', 'Brief')} <ArrowUpRight className="w-3 h-3" />
            </Link>
          </div>
        </aside>
      )}
    </>
  );
}
