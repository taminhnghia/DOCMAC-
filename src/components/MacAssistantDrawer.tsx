import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { MessageSquare, Send, X } from 'lucide-react';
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
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: 'model',
      text:
        lang === 'vi'
          ? 'Xin chào, tôi là MÁC — trợ lý sáng tạo của Độc Mác Design. Tôi có thể giới thiệu năng lực studio, giải thích quy trình thiết kế, gợi ý phong cách mỹ thuật Việt hoặc giúp bạn phác thảo Creative Brief.'
          : 'Welcome. I am MÁC — DOCMAC Creative Assistant. I can guide you through our disciplines, six-step process, Vietnamese heritage library, or help outline your Creative Brief.',
    },
  ]);

  const sendMessage = async (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed || loading) return;

    setErrorText('');
    const nextHistory = [...messages, { role: 'user' as const, text: trimmed }];
    setMessages(nextHistory);
    setInput('');
    setLoading(true);

    try {
      const cmsContext = `Published Projects: ${projects
        .map((p) => `${p.titleEn} (${p.category}, ${p.style})`)
        .join('; ')}. Art Library Topics: ${artLibrary.map((a) => a.titleEn).join('; ')}.`;

      const res = await fetch('/api/mac-assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: trimmed,
          history: messages.slice(-6),
          lang,
          cmsContext,
        }),
      });

      const data = (await res.json()) as { reply?: string; error?: string; message?: string };
      if (!res.ok || !data.reply) {
        setErrorText(
          data.message ||
            data.error ||
            t('Trợ lý MÁC tạm thời chưa kết nối được với máy chủ Gemini API.', 'MÁC could not reach the Gemini API backend.')
        );
        return;
      }

      setMessages((prev) => [...prev, { role: 'model', text: data.reply! }]);
    } catch {
      setErrorText(
        t('Mất kết nối tới máy chủ trợ lý MÁC. Vui lòng thử lại.', 'Network error contacting MÁC server.')
      );
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <>
      {!open && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open MÁC Creative Assistant"
          className="fixed bottom-6 right-6 z-40 inline-flex items-center gap-2.5 px-5 py-3.5 bg-[#111111] text-white border border-white/15 shadow-lg hover:bg-[#A00000] transition-colors cursor-pointer"
        >
          <MessageSquare className="w-4 h-4" />
          <span className="text-xs font-mono-tech uppercase tracking-[0.16em]">
            {t('Hỏi MÁC', 'Ask MÁC')}
          </span>
        </button>
      )}

      {open && (
        <aside
          aria-label="MÁC Creative Assistant"
          className="fixed bottom-5 right-5 z-50 w-[calc(100vw-2.5rem)] max-w-md h-[540px] max-h-[82vh] bg-[#F5F2EB] border border-[#111111]/20 shadow-2xl flex flex-col"
        >
          <div className="bg-[#111111] text-white px-5 py-4 flex items-center justify-between">
            <div>
              <p className="text-xs font-mono-tech uppercase tracking-[0.18em] text-[#E7DFD2]">
                MÁC · Creative Assistant
              </p>
              <p className="text-[11px] text-white/60">DOCMAC Design Concierge</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close assistant"
              className="p-1.5 text-white/75 hover:text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`p-3.5 text-sm leading-relaxed ${
                  msg.role === 'user'
                    ? 'ml-8 bg-[#111111] text-white'
                    : 'mr-6 bg-white border border-[#111111]/12 text-[#111111]'
                }`}
              >
                {msg.text}
              </div>
            ))}

            {loading && (
              <div className="mr-6 p-3.5 bg-white border border-[#111111]/12 text-xs font-mono-tech text-[#444444]">
                {t('MÁC đang tra cứu dữ liệu studio...', 'MÁC is consulting studio archives...')}
              </div>
            )}

            {errorText && (
              <div className="p-3 bg-[#A00000]/10 border border-[#A00000]/30 text-xs text-[#A00000]">
                {errorText}
              </div>
            )}
          </div>

          {/* Quick prompts */}
          <div className="px-4 py-2 border-t border-[#111111]/10 flex gap-2 overflow-x-auto bg-white/70">
            {[
              t('Tư vấn thiết kế bao bì di sản', 'Heritage packaging advice'),
              t('Quy trình 6 bước của Độc Mác?', 'Explain the 6-step process'),
              t('Gợi ý phong cách Wabi-Sabi', 'Suggest a Wabi-Sabi direction'),
            ].map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => sendMessage(q)}
                className="px-2.5 py-1.5 text-[11px] font-mono-tech bg-white border border-[#111111]/15 text-[#444444] hover:border-[#A00000] hover:text-[#111111] whitespace-nowrap cursor-pointer"
              >
                {q}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="p-3 bg-white border-t border-[#111111]/15 flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={t('Nhập câu hỏi cho MÁC...', 'Ask MÁC about services, art, or briefs...')}
              className="flex-1 px-3 py-2 text-sm border border-[#111111]/18 focus:outline-none focus:border-[#A00000] min-w-0"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              aria-label="Send message"
              className="px-3.5 py-2 text-white cursor-pointer disabled:opacity-40"
              style={{ backgroundColor: 'var(--docmac-crimson)' }}
            >
              <Send className="w-4 h-4" />
            </button>
          </form>

          <div className="px-4 py-2 bg-[#F5F2EB] border-t border-[#111111]/10 flex items-center justify-between text-[11px] font-mono-tech text-[#444444]">
            <span>{t('Cần báo giá chi tiết?', 'Need a formal proposal?')}</span>
            <Link to="/start-a-project" onClick={() => setOpen(false)} className="text-[#A00000] underline">
              {t('Gửi Brief cho Studio', 'Start Project Brief')}
            </Link>
          </div>
        </aside>
      )}
    </>
  );
}
