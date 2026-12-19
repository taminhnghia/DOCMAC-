import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, CheckCircle2, Clock, Sparkles, Video } from 'lucide-react';
import { useStudio } from '../context/StudioContext';

const TIME_SLOTS = ['09:30', '11:00', '14:00', '16:00'];

const AUDIT_TOPICS = [
  { id: 'brand', labelVi: 'Đánh giá Nhận diện Thương hiệu', labelEn: 'Brand Identity Review' },
  { id: 'packaging', labelVi: 'Tối ưu Bao bì & In ấn kệ hàng', labelEn: 'Packaging & Shelf Impact' },
  { id: 'space', labelVi: 'Định hướng Không gian F&B / Café', labelEn: 'F&B / Café Space Direction' },
  { id: 'digital', labelVi: 'UX & Chuyển đổi Website', labelEn: 'Website UX & Conversion' },
];

function getNextBusinessDays(count = 7) {
  const days: Array<{ iso: string; label: string; sub: string }> = [];
  const d = new Date();
  while (days.length < count) {
    d.setDate(d.getDate() + 1);
    const dayOfWeek = d.getDay();
    if (dayOfWeek === 0) continue; // skip Sunday
    const iso = d.toISOString().slice(0, 10);
    days.push({
      iso,
      label: `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}`,
      sub: ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'][dayOfWeek],
    });
  }
  return days;
}

export function DesignAuditPage() {
  const { t, lang, submitLead } = useStudio();
  const days = useMemo(() => getNextBusinessDays(7), []);

  const [selectedDate, setSelectedDate] = useState(days[0]?.iso || '');
  const [selectedSlot, setSelectedSlot] = useState(TIME_SLOTS[2]);
  const [topic, setTopic] = useState(AUDIT_TOPICS[0].id);
  const [format, setFormat] = useState<'online' | 'studio'>('online');

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [website, setWebsite] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [bookedId, setBookedId] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState('');

  const handleBook = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitting(true);
    setErrorMsg('');
    const activeTopic = AUDIT_TOPICS.find((item) => item.id === topic) || AUDIT_TOPICS[0];
    try {
      const refId = await submitLead({
        clientName: name.trim(),
        company: website.trim(),
        email: email.trim(),
        phone: phone.trim(),
        services: [activeTopic.labelEn],
        timeline: `${selectedDate} · ${selectedSlot}`,
        briefSummary: `Đặt lịch Design Audit 1-1 (${format === 'online' ? 'Google Meet / Online' : 'Tại Studio 35 Lê Văn Huân'})\nThời gian: ${selectedDate} lúc ${selectedSlot}\nChủ đề: ${activeTopic.labelVi}${website ? `\nWebsite/Fanpage: ${website}` : ''}`,
        source: 'Design Audit 1-1 Booking',
      });
      setBookedId(refId);
    } catch {
      setErrorMsg(t('Không thể lưu lịch hẹn lúc này. Vui lòng thử lại.', 'Could not save booking right now. Please try again.'));
    } finally {
      setSubmitting(false);
    }
  };

  if (bookedId) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center space-y-6">
        <div className="bg-white border border-[#111111]/15 p-10 space-y-5">
          <div className="w-12 h-12 mx-auto rounded-full bg-[#596B60]/12 text-[#596B60] flex items-center justify-center">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <p className="text-xs font-mono-tech uppercase tracking-[0.2em] text-[#A00000]">
            {t('Đã xác nhận giữ lịch', 'Session Requested')} · {bookedId.slice(0, 12)}
          </p>
          <h1 className="font-editorial text-3xl sm:text-4xl text-[#111111]">
            {t('Hẹn gặp bạn tại buổi Design Audit 1-1', 'See you at your 1-1 Design Audit')}
          </h1>
          <p className="text-sm text-[#444444] leading-relaxed">
            {selectedDate} · <strong>{selectedSlot}</strong> (GMT+7) ·{' '}
            {format === 'online' ? 'Online (Google Meet)' : 'Studio 35 Lê Văn Huân, Tân Bình'}
          </p>
          <p className="text-xs text-[#444444]">
            {t(
              'Độc Mác đã ghi nhận lịch hẹn vào hệ thống CRM và sẽ gửi link họp qua Email / Zalo của bạn trước giờ hẹn.',
              'Your booking is logged in our studio calendar. We will send the invite link via Email / Zalo prior to the session.'
            )}
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <Link to="/works" className="px-6 py-3 bg-[#111111] text-white text-xs font-mono-tech uppercase">
              {t('Xem Dự án trong lúc chờ', 'Explore Selected Works')}
            </Link>
            <Link to="/mockup-3d" className="px-6 py-3 border border-[#111111]/20 text-xs font-mono-tech uppercase hover:border-[#A00000]">
              {t('Thử Mockup 3D', 'Try 3D Mockup')}
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-10 lg:py-14 space-y-10">
      <div className="pb-6 border-b border-[#111111]/12 space-y-2 max-w-2xl">
        <p className="text-[11px] font-mono-tech uppercase tracking-[0.2em] text-[#A00000] inline-flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5" />
          {t('30 phút · Hoàn toàn miễn phí', '30 Minutes · Complimentary')}
        </p>
        <h1 className="font-editorial text-3xl sm:text-5xl text-[#111111] leading-[1.08]">
          {t('Đặt lịch Design Audit 1-1', 'Book a 1-1 Design Audit')}
        </h1>
        <p className="text-sm text-[#444444] leading-relaxed">
          {t(
            'Trao đổi trực tiếp cùng Creative Director của Độc Mác để rà soát bao bì, nhận diện hoặc website và nhận gợi ý cải thiện thực chiến.',
            'Meet directly with our Creative Director to review your packaging, identity, or website and leave with actionable recommendations.'
          )}
        </p>
      </div>

      <form onSubmit={handleBook} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 space-y-7">
          {/* Date */}
          <div className="space-y-3">
            <p className="text-xs font-mono-tech uppercase tracking-[0.16em] text-[#444444] flex items-center gap-2">
              <Calendar className="w-3.5 h-3.5 text-[#A00000]" />
              01. {t('Chọn ngày hẹn', 'Select a date')}
            </p>
            <div className="grid grid-cols-4 sm:grid-cols-7 gap-2">
              {days.map((d) => {
                const active = selectedDate === d.iso;
                return (
                  <button
                    key={d.iso}
                    type="button"
                    onClick={() => setSelectedDate(d.iso)}
                    className={`py-3 px-2 border text-center cursor-pointer transition-colors ${
                      active
                        ? 'bg-[#111111] text-white border-[#111111]'
                        : 'bg-white border-[#111111]/15 hover:border-[#A00000]'
                    }`}
                  >
                    <p className={`text-[10px] font-mono-tech uppercase ${active ? 'text-[#B49B70]' : 'text-[#444444]'}`}>
                      {d.sub}
                    </p>
                    <p className="text-sm font-mono-tech font-medium mt-0.5">{d.label}</p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Time Slot */}
          <div className="space-y-3">
            <p className="text-xs font-mono-tech uppercase tracking-[0.16em] text-[#444444] flex items-center gap-2">
              <Clock className="w-3.5 h-3.5 text-[#A00000]" />
              02. {t('Chọn khung giờ (GMT+7)', 'Choose a time slot (GMT+7)')}
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {TIME_SLOTS.map((slot) => (
                <button
                  key={slot}
                  type="button"
                  onClick={() => setSelectedSlot(slot)}
                  className={`py-3 border font-mono-tech text-sm cursor-pointer transition-colors ${
                    selectedSlot === slot
                      ? 'bg-[#A00000] text-white border-[#A00000]'
                      : 'bg-white border-[#111111]/15 hover:border-[#A00000]'
                  }`}
                >
                  {slot}
                </button>
              ))}
            </div>
          </div>

          {/* Topic & Format */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-2.5">
              <p className="text-xs font-mono-tech uppercase tracking-[0.16em] text-[#444444]">
                03. {t('Chủ đề cần rà soát', 'Audit focus')}
              </p>
              <div className="space-y-2">
                {AUDIT_TOPICS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setTopic(item.id)}
                    className={`w-full text-left px-4 py-2.5 border text-sm cursor-pointer transition-colors ${
                      topic === item.id
                        ? 'bg-[#111111] text-white border-[#111111]'
                        : 'bg-white border-[#111111]/15 hover:border-[#A00000]'
                    }`}
                  >
                    {lang === 'vi' ? item.labelVi : item.labelEn}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2.5">
              <p className="text-xs font-mono-tech uppercase tracking-[0.16em] text-[#444444] flex items-center gap-1.5">
                <Video className="w-3.5 h-3.5 text-[#A00000]" />
                04. {t('Hình thức gặp mặt', 'Meeting format')}
              </p>
              <div className="space-y-2">
                <button
                  type="button"
                  onClick={() => setFormat('online')}
                  className={`w-full text-left px-4 py-3 border cursor-pointer transition-colors ${
                    format === 'online'
                      ? 'bg-[#111111] text-white border-[#111111]'
                      : 'bg-white border-[#111111]/15 hover:border-[#A00000]'
                  }`}
                >
                  <p className="text-sm font-medium">{t('Trực tuyến (Google Meet)', 'Online (Google Meet)')}</p>
                  <p className={`text-[11px] mt-0.5 ${format === 'online' ? 'text-white/70' : 'text-[#444444]'}`}>
                    {t('Chia sẻ màn hình, linh hoạt toàn quốc', 'Screen-share review, worldwide')}
                  </p>
                </button>
                <button
                  type="button"
                  onClick={() => setFormat('studio')}
                  className={`w-full text-left px-4 py-3 border cursor-pointer transition-colors ${
                    format === 'studio'
                      ? 'bg-[#111111] text-white border-[#111111]'
                      : 'bg-white border-[#111111]/15 hover:border-[#A00000]'
                  }`}
                >
                  <p className="text-sm font-medium">{t('Tại Studio Độc Mác', 'In-Person at Studio')}</p>
                  <p className={`text-[11px] mt-0.5 ${format === 'studio' ? 'text-white/70' : 'text-[#444444]'}`}>
                    35 Lê Văn Huân, P. Tân Bình, TP.HCM
                  </p>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Details Panel */}
        <aside className="lg:col-span-5 bg-white border border-[#111111]/15 p-7 space-y-4">
          <div className="pb-4 border-b border-[#111111]/10 space-y-1">
            <p className="text-[11px] font-mono-tech uppercase text-[#A00000]">
              {t('Thông tin người đặt lịch', 'Your Details')}
            </p>
            <p className="font-editorial text-2xl text-[#111111]">
              {selectedDate} · {selectedSlot}
            </p>
          </div>

          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={t('Họ và tên *', 'Full name *')}
            className="w-full border border-[#111111]/18 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#A00000]"
          />
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email *"
            className="w-full border border-[#111111]/18 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#A00000]"
          />
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder={t('Số điện thoại / Zalo', 'Phone / Zalo')}
            className="w-full border border-[#111111]/18 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#A00000]"
          />
          <input
            type="text"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
            placeholder={t('Link Website / Fanpage / Sản phẩm (tùy chọn)', 'Website / Social / Brand link (optional)')}
            className="w-full border border-[#111111]/18 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#A00000]"
          />

          {errorMsg && <p className="text-xs text-[#A00000]">{errorMsg}</p>}

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-3.5 text-xs font-mono-tech uppercase tracking-[0.16em] text-white cursor-pointer"
            style={{ backgroundColor: 'var(--docmac-crimson)' }}
          >
            {submitting ? t('Đang đặt lịch...', 'Booking...') : t('Xác nhận Đặt lịch Audit 1-1', 'Confirm 1-1 Audit Booking')}
          </button>
          <p className="text-[11px] text-[#444444] leading-relaxed">
            {t(
              'Lịch hẹn được lưu bảo mật trực tiếp vào CRM của Độc Mác Design. Miễn phí hoàn toàn và không ràng buộc ký kết.',
              'Your request is stored securely in DOCMAC CRM. Complimentary with zero obligation.'
            )}
          </p>
        </aside>
      </form>
    </div>
  );
}
