import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Clock, Mail, MessageCircle, Printer } from 'lucide-react';
import { useStudio } from '../context/StudioContext';

interface ScopeOption {
  id: string;
  labelVi: string;
  labelEn: string;
  minVnd: number; // in millions VND
  maxVnd: number;
  weeks: number;
}

const SCOPE_OPTIONS: ScopeOption[] = [
  { id: 'strategy', labelVi: 'Chiến lược Thương hiệu', labelEn: 'Brand Strategy', minVnd: 25, maxVnd: 45, weeks: 2 },
  { id: 'identity', labelVi: 'Nhận diện Thương hiệu (Logo + CIP)', labelEn: 'Brand Identity System', minVnd: 35, maxVnd: 65, weeks: 3 },
  { id: 'packaging', labelVi: 'Thiết kế Bao bì & In ấn', labelEn: 'Packaging & Print Solutions', minVnd: 30, maxVnd: 55, weeks: 3 },
  { id: 'illustration', labelVi: 'Minh họa Mỹ thuật & Vẽ tay', labelEn: 'Hand-drawn Cultural Illustration', minVnd: 18, maxVnd: 40, weeks: 2 },
  { id: 'interior', labelVi: 'Không gian F&B / Nội thất', labelEn: 'Brand Space & Interior', minVnd: 70, maxVnd: 150, weeks: 5 },
  { id: 'digital', labelVi: 'Website & Trải nghiệm Số', labelEn: 'Digital & Web Experience', minVnd: 40, maxVnd: 85, weeks: 4 },
];

const SCALE_TIERS = [
  { id: 1, labelVi: 'Khởi đầu / Boutique', labelEn: 'Startup / Boutique', mult: 0.85, descVi: '1 dòng sản phẩm, phạm vi tinh gọn', descEn: 'Single line, focused deliverables' },
  { id: 2, labelVi: 'Tiêu chuẩn / SME', labelEn: 'Standard / SME', mult: 1.0, descVi: 'Bộ tiêu chuẩn đầy đủ, sẵn sàng mở rộng', descEn: 'Full brand system, launch-ready' },
  { id: 3, labelVi: 'Cao cấp / Enterprise', labelEn: 'Flagship / Enterprise', mult: 1.45, descVi: 'Đa SKU, giám sát sản xuất & bảo hộ toàn diện', descEn: 'Multi-SKU, production supervision' },
];

export function QuoteEstimatorPage() {
  const { t, lang, siteSettings, submitLead } = useStudio();

  const [selectedIds, setSelectedIds] = useState<string[]>(['identity', 'packaging']);
  const [scale, setScale] = useState<number>(2);
  const [rush, setRush] = useState<boolean>(false);

  const [clientName, setClientName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState('');

  const toggleScope = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? (prev.length > 1 ? prev.filter((item) => item !== id) : prev) : [...prev, id]
    );
  };

  const estimate = useMemo(() => {
    const active = SCOPE_OPTIONS.filter((s) => selectedIds.includes(s.id));
    const tier = SCALE_TIERS.find((item) => item.id === scale) || SCALE_TIERS[1];
    const rushMult = rush ? 1.25 : 1.0;

    const rawMin = active.reduce((sum, s) => sum + s.minVnd, 0) * tier.mult * rushMult;
    const rawMax = active.reduce((sum, s) => sum + s.maxVnd, 0) * tier.mult * rushMult;
    const totalWeeks = Math.max(
      2,
      Math.round(
        active.reduce((sum, s) => sum + s.weeks, 0) *
          (scale === 3 ? 1.25 : scale === 1 ? 0.85 : 1) *
          (rush ? 0.72 : 1)
      )
    );

    const minVnd = Math.round(rawMin / 5) * 5;
    const maxVnd = Math.round(rawMax / 5) * 5;
    const minUsd = Math.round((minVnd * 1000) / 25 / 100) * 100;
    const maxUsd = Math.round((maxVnd * 1000) / 25 / 100) * 100;

    return { active, tier, minVnd, maxVnd, minUsd, maxUsd, totalWeeks };
  }, [selectedIds, scale, rush]);

  const rawPhone = (siteSettings.contactPhone || '0908942208').split(/[–-]/)[0].replace(/\D/g, '') || '0908942208';
  const scopeNames = estimate.active.map((s) => (lang === 'vi' ? s.labelVi : s.labelEn));
  const summaryText = [
    `Báo giá tham khảo DOCMAC (${estimate.tier.labelVi}${rush ? ' · Tiến độ nhanh' : ''})`,
    `Hạng mục: ${scopeNames.join(', ')}`,
    `Ngân sách ước tính: ${estimate.minVnd}–${estimate.maxVnd} triệu VNĐ (~$${estimate.minUsd.toLocaleString()}–$${estimate.maxUsd.toLocaleString()})`,
    `Thời gian dự kiến: ~${estimate.totalWeeks} tuần`,
    company ? `Thương hiệu: ${company}` : '',
    notes ? `Ghi chú: ${notes}` : '',
  ]
    .filter(Boolean)
    .join('\n');

  const handleSaveBrief = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName.trim() || !email.trim()) return;
    setSubmitting(true);
    setErrorMsg('');
    try {
      const refId = await submitLead({
        clientName: clientName.trim(),
        company: company.trim(),
        email: email.trim(),
        phone: phone.trim(),
        services: estimate.active.map((s) => s.labelEn),
        budgetRange: `${estimate.minVnd}–${estimate.maxVnd}M VND ($${estimate.minUsd}–$${estimate.maxUsd})`,
        timeline: rush ? `Rush ~${estimate.totalWeeks} weeks` : `Standard ~${estimate.totalWeeks} weeks`,
        briefSummary: summaryText.slice(0, 2900),
        source: 'Quick Quote Estimator 30s',
      });
      setSubmittedRef(refId);
    } catch {
      setErrorMsg(t('Không thể gửi yêu cầu lúc này. Vui lòng thử Zalo hoặc Email.', 'Unable to submit right now. Please try Zalo or Email.'));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-10 lg:py-14 space-y-10">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#111111]/12 print:pb-4">
        <div className="space-y-2 max-w-2xl">
          <p className="text-[11px] font-mono-tech uppercase tracking-[0.2em] text-[#A00000]">
            {t('Ước tính nhanh 30 giây · Tham khảo', '30-Second Interactive Estimator')}
          </p>
          <h1 className="font-editorial text-3xl sm:text-5xl text-[#111111] leading-[1.08]">
            {t('Báo giá Nhanh & Brief Dự án', 'Quick Quote & Project Brief')}
          </h1>
          <p className="text-sm text-[#444444] leading-relaxed">
            {t(
              'Chọn hạng mục, quy mô và tiến độ để nhận khung ngân sách tham khảo tức thì, xuất PDF Brief hoặc gửi thẳng cho Giám đốc Sáng tạo.',
              'Select scope, scale, and timeline to receive an indicative investment range, print a clean PDF Brief, or send directly to our Creative Director.'
            )}
          </p>
        </div>
        <button
          type="button"
          onClick={() => window.print()}
          className="print:hidden inline-flex items-center gap-2 px-4 py-2.5 border border-[#111111]/20 bg-white text-xs font-mono-tech uppercase hover:border-[#A00000] hover:text-[#A00000] transition-colors cursor-pointer shrink-0 self-start md:self-auto"
        >
          <Printer className="w-4 h-4" />
          {t('In / Lưu PDF Brief', 'Print / Save PDF Brief')}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Controls */}
        <div className="lg:col-span-7 space-y-8">
          {/* 01. Disciplines */}
          <div className="space-y-3">
            <p className="text-xs font-mono-tech uppercase tracking-[0.16em] text-[#444444]">
              01. {t('Chọn hạng mục triển khai (có thể chọn nhiều)', 'Select project disciplines')}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {SCOPE_OPTIONS.map((item) => {
                const active = selectedIds.includes(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => toggleScope(item.id)}
                    className={`text-left p-4 border transition-colors cursor-pointer flex items-start justify-between gap-3 ${
                      active
                        ? 'bg-[#111111] text-white border-[#111111]'
                        : 'bg-white text-[#111111] border-[#111111]/15 hover:border-[#A00000]'
                    }`}
                  >
                    <div className="space-y-1">
                      <p className="font-medium text-sm leading-snug">
                        {lang === 'vi' ? item.labelVi : item.labelEn}
                      </p>
                      <p className={`text-[11px] font-mono-tech ${active ? 'text-white/70' : 'text-[#444444]'}`}>
                        {item.minVnd}–{item.maxVnd}tr · ~{item.weeks} {t('tuần', 'wk')}
                      </p>
                    </div>
                    <span
                      className={`w-4 h-4 mt-0.5 shrink-0 border flex items-center justify-center text-[10px] ${
                        active ? 'bg-[#A00000] border-[#A00000] text-white' : 'border-[#111111]/25'
                      }`}
                    >
                      {active ? '✓' : ''}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 02. Scale */}
          <div className="space-y-3">
            <p className="text-xs font-mono-tech uppercase tracking-[0.16em] text-[#444444]">
              02. {t('Quy mô thương hiệu & mức độ hoàn thiện', 'Brand scale & production depth')}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {SCALE_TIERS.map((tier) => {
                const active = scale === tier.id;
                return (
                  <button
                    key={tier.id}
                    type="button"
                    onClick={() => setScale(tier.id)}
                    className={`text-left p-4 border transition-colors cursor-pointer space-y-1 ${
                      active
                        ? 'bg-[#A00000] text-white border-[#A00000]'
                        : 'bg-white text-[#111111] border-[#111111]/15 hover:border-[#A00000]'
                    }`}
                  >
                    <p className="font-editorial text-lg leading-tight">
                      {lang === 'vi' ? tier.labelVi : tier.labelEn}
                    </p>
                    <p className={`text-[11px] leading-snug ${active ? 'text-white/85' : 'text-[#444444]'}`}>
                      {lang === 'vi' ? tier.descVi : tier.descEn}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 03. Timeline Speed */}
          <div className="space-y-3">
            <p className="text-xs font-mono-tech uppercase tracking-[0.16em] text-[#444444]">
              03. {t('Tốc độ triển khai', 'Timeline preference')}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setRush(false)}
                className={`p-4 border text-left cursor-pointer transition-colors ${
                  !rush ? 'bg-[#111111] text-white border-[#111111]' : 'bg-white border-[#111111]/15 hover:border-[#A00000]'
                }`}
              >
                <p className="text-sm font-medium">{t('Tiêu chuẩn Studio (Khuyên dùng)', 'Standard Studio Pace')}</p>
                <p className={`text-[11px] font-mono-tech mt-0.5 ${!rush ? 'text-white/70' : 'text-[#444444]'}`}>
                  {t('Nghiên cứu & tinh chỉnh kỹ lưỡng', 'Full research & refinement cycles')}
                </p>
              </button>
              <button
                type="button"
                onClick={() => setRush(true)}
                className={`p-4 border text-left cursor-pointer transition-colors ${
                  rush ? 'bg-[#111111] text-white border-[#111111]' : 'bg-white border-[#111111]/15 hover:border-[#A00000]'
                }`}
              >
                <p className="text-sm font-medium">{t('Ưu tiên gấp (+25%)', 'Priority Fast-Track (+25%)')}</p>
                <p className={`text-[11px] font-mono-tech mt-0.5 ${rush ? 'text-white/70' : 'text-[#444444]'}`}>
                  {t('Rút ngắn ~28% thời gian bàn giao', 'Compress delivery schedule by ~28%')}
                </p>
              </button>
            </div>
          </div>

          {/* 04. Save to CRM */}
          <div className="bg-white border border-[#111111]/12 p-6 space-y-4 print:hidden">
            <h2 className="font-editorial text-2xl text-[#111111]">
              {t('Nhận Báo giá Chính thức qua Email / Zalo', 'Receive Formal Proposal')}
            </h2>

            {submittedRef ? (
              <div className="p-5 bg-[#F5F2EB] border border-[#596B60]/40 space-y-2">
                <p className="inline-flex items-center gap-2 text-xs font-mono-tech uppercase text-[#596B60] font-semibold">
                  <CheckCircle2 className="w-4 h-4" />
                  {t('Đã gửi Brief thành công', 'Brief Submitted')} · {submittedRef.slice(0, 12)}
                </p>
                <p className="text-sm text-[#111111]">
                  {t(
                    'Độc Mác đã nhận bản tóm tắt ước tính của bạn và sẽ phản hồi trong vòng 24 giờ làm việc.',
                    'DOCMAC has received your estimated brief and will respond within 24 business hours.'
                  )}
                </p>
              </div>
            ) : (
              <form onSubmit={handleSaveBrief} className="space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    required
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    placeholder={t('Họ và tên *', 'Full name *')}
                    className="border border-[#111111]/18 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#A00000]"
                  />
                  <input
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder={t('Tên thương hiệu / công ty', 'Brand or company')}
                    className="border border-[#111111]/18 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#A00000]"
                  />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email *"
                    className="border border-[#111111]/18 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#A00000]"
                  />
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder={t('Số điện thoại / Zalo', 'Phone / Zalo')}
                    className="border border-[#111111]/18 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#A00000]"
                  />
                </div>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder={t('Ghi chú ngắn về mục tiêu dự án (tùy chọn)...', 'Short note on goals or launch date (optional)...')}
                  className="w-full border border-[#111111]/18 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#A00000]"
                />
                {errorMsg && <p className="text-xs text-[#A00000]">{errorMsg}</p>}
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 px-6 py-3 text-xs font-mono-tech uppercase tracking-[0.14em] text-white cursor-pointer"
                  style={{ backgroundColor: 'var(--docmac-crimson)' }}
                >
                  {submitting ? t('Đang gửi...', 'Sending...') : t('Gửi Brief & Nhận Báo giá', 'Send Brief & Get Proposal')}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Right: Sticky Estimate Summary Card */}
        <aside className="lg:col-span-5 lg:sticky lg:top-24 bg-[#111111] text-white p-7 sm:p-8 space-y-6">
          <div className="space-y-1.5 border-b border-white/15 pb-5">
            <p className="text-[11px] font-mono-tech uppercase tracking-[0.18em] text-[#B49B70]">
              {t('Ngân sách ước tính tham khảo', 'Indicative Investment Range')}
            </p>
            <p className="font-editorial text-4xl sm:text-5xl text-white">
              {estimate.minVnd}–{estimate.maxVnd}{' '}
              <span className="text-xl text-white/75">{t('triệu VNĐ', 'M VND')}</span>
            </p>
            <p className="text-xs font-mono-tech text-white/65">
              ≈ ${estimate.minUsd.toLocaleString()} – ${estimate.maxUsd.toLocaleString()} USD
            </p>
          </div>

          <div className="flex items-center gap-2.5 text-sm text-[#E7DFD2]">
            <Clock className="w-4 h-4 text-[#B49B70]" />
            <span>
              {t('Thời gian dự kiến:', 'Estimated schedule:')}{' '}
              <strong className="font-mono-tech text-white">~{estimate.totalWeeks} {t('tuần', 'weeks')}</strong>
            </span>
          </div>

          <ul className="space-y-2 text-xs text-white/80 border-t border-white/12 pt-4">
            {estimate.active.map((item) => (
              <li key={item.id} className="flex items-center justify-between gap-2">
                <span>{lang === 'vi' ? item.labelVi : item.labelEn}</span>
                <span className="font-mono-tech text-white/55 shrink-0">
                  {Math.round(item.minVnd * estimate.tier.mult * (rush ? 1.25 : 1))}–
                  {Math.round(item.maxVnd * estimate.tier.mult * (rush ? 1.25 : 1))}tr
                </span>
              </li>
            ))}
          </ul>

          <p className="text-[11px] text-white/55 leading-relaxed">
            {t(
              '* Đây là khung chi phí ước tính tham khảo. Báo giá chính thức sẽ được lập chi tiết sau buổi trao đổi chuyên sâu về yêu cầu và sản xuất.',
              '* Indicative range only. Formal pricing is tailored after a discovery session confirming exact deliverables and production specs.'
            )}
          </p>

          <div className="grid grid-cols-2 gap-3 pt-2 print:hidden">
            <a
              href={`https://zalo.me/${rawPhone}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-1.5 py-3 bg-[#A00000] text-white text-xs font-mono-tech uppercase hover:bg-white hover:text-[#111111] transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              Zalo Studio
            </a>
            <a
              href={`mailto:${siteSettings.contactEmail}?subject=${encodeURIComponent('DOCMAC Quote Brief')}&body=${encodeURIComponent(summaryText)}`}
              className="inline-flex items-center justify-center gap-1.5 py-3 border border-white/30 text-white text-xs font-mono-tech uppercase hover:bg-white hover:text-[#111111] transition-colors"
            >
              <Mail className="w-3.5 h-3.5" />
              Email Brief
            </a>
          </div>

          <Link
            to="/audit"
            className="block text-center text-xs font-mono-tech text-[#B49B70] hover:text-white underline underline-offset-4 print:hidden"
          >
            {t('Hoặc đặt lịch Design Audit 1-1 miễn phí →', 'Or book a complimentary 1-1 Design Audit →')}
          </Link>
        </aside>
      </div>
    </div>
  );
}
