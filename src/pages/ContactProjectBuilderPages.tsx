import React, { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Mail, MapPin, Phone } from 'lucide-react';
import { useStudio } from '../context/StudioContext';
import { SERVICES_DATA } from '../data/docmacData';

export function StartProjectPage() {
  const { lang, t, submitLead } = useStudio();
  const [searchParams] = useSearchParams();

  const initialService = searchParams.get('service');
  const initialBrief = searchParams.get('brief') || '';
  const initialRef = searchParams.get('ref') || '';

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [selectedServices, setSelectedServices] = useState<string[]>(
    initialService ? [initialService] : ['Brand Identity']
  );
  const [company, setCompany] = useState('');
  const [industry, setIndustry] = useState('');
  const [briefSummary, setBriefSummary] = useState(
    initialBrief || (initialRef ? `Reference inspiration: ${initialRef}\n` : '')
  );
  const [budgetRange, setBudgetRange] = useState('To be discussed after discovery');
  const [timeline, setTimeline] = useState('1 – 3 months');
  const [clientName, setClientName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [consent, setConsent] = useState(true);

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [createdLeadId, setCreatedLeadId] = useState<string | null>(null);

  const toggleService = (title: string) => {
    setSelectedServices((prev) =>
      prev.includes(title) ? prev.filter((x) => x !== title) : [...prev, title].slice(0, 8)
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!clientName.trim() || !email.trim() || briefSummary.trim().length < 5) {
      setErrorMsg(
        t(
          'Vui lòng điền họ tên, email và mô tả ngắn về dự án (tối thiểu 5 ký tự).',
          'Please provide your name, email, and a brief project description.'
        )
      );
      return;
    }
    if (!consent) {
      setErrorMsg(t('Vui lòng đồng ý chính sách xử lý thông tin liên hệ.', 'Please confirm data processing consent.'));
      return;
    }

    setSubmitting(true);
    try {
      const fullBrief = `${industry ? `[Industry: ${industry}] ` : ''}${briefSummary.trim()}`;
      const leadId = await submitLead({
        clientName,
        company,
        email,
        phone,
        services: selectedServices,
        budgetRange,
        timeline,
        briefSummary: fullBrief,
        source: 'Start a Project Builder',
      });
      setCreatedLeadId(leadId);
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : t('Không thể gửi yêu cầu lúc này. Vui lòng thử lại.', 'Unable to submit inquiry right now.')
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (createdLeadId) {
    return (
      <div className="max-w-2xl mx-auto px-6 py-24 text-center space-y-6">
        <CheckCircle2 className="w-12 h-12 text-[#596B60] mx-auto" />
        <p className="text-xs font-mono-tech uppercase tracking-[0.2em] text-[#A00000]">
          {t('Đã ghi nhận vào hệ thống CRM Độc Mác', 'Recorded in DOCMAC Studio CRM')}
        </p>
        <h1 className="font-editorial text-4xl text-[#111111]">
          {t('Cảm ơn bạn đã gửi Creative Brief.', 'Thank You for Sharing Your Brief.')}
        </h1>
        <p className="text-sm text-[#444444] leading-relaxed">
          {t(
            'Hồ sơ dự án của bạn đã được lưu bảo mật trên cơ sở dữ liệu Firestore của Độc Mác Design. Giám đốc dự án sẽ liên hệ trao đổi trực tiếp trong thời gian sớm nhất.',
            'Your project inquiry has been securely saved to DOCMAC Design’s live CRM. Our project director will reach out personally to schedule a discovery conversation.'
          )}
        </p>
        <p className="text-xs font-mono-tech bg-white border border-[#111111]/12 py-2.5 px-4 inline-block">
          Reference ID: {createdLeadId}
        </p>
        <div className="pt-4 flex flex-wrap justify-center gap-4">
          <Link to="/works" className="px-6 py-3 bg-[#111111] text-white text-xs font-mono-tech uppercase">
            {t('Xem thêm Dự án', 'Explore Portfolio')}
          </Link>
          <Link to="/client-portal" className="px-6 py-3 border border-[#111111]/20 text-xs font-mono-tech uppercase">
            {t('Mở Client Portal', 'Open Client Portal')}
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-10 lg:py-12 space-y-6">
      <div className="space-y-2.5">
        <p className="text-xs font-mono-tech uppercase tracking-[0.2em] text-[#A00000]">
          {t('Đăng ký Dự án & Creative Brief', 'Project Inquiry & Brief Builder')}
        </p>
        <h1 className="font-editorial text-4xl sm:text-5xl text-[#111111]">
          {t('Khởi Động Dự Án Cùng Độc Mác', 'Start a Project with DOCMAC')}
        </h1>
      </div>

      {/* Stepper */}
      <div className="grid grid-cols-3 border border-[#111111]/15 bg-white text-xs font-mono-tech uppercase">
        {[
          { num: 1 as const, label: t('01. Phạm vi Dịch vụ', '01. Scope') },
          { num: 2 as const, label: t('02. Bối cảnh & Ngân sách', '02. Brief & Timeline') },
          { num: 3 as const, label: t('03. Thông tin Liên hệ', '03. Contact & Submit') },
        ].map((item) => (
          <button
            key={item.num}
            type="button"
            onClick={() => setStep(item.num)}
            className={`py-4 px-3 text-center border-r last:border-r-0 border-[#111111]/12 cursor-pointer transition-colors ${
              step === item.num ? 'bg-[#111111] text-white' : 'text-[#444444] hover:bg-[#F5F2EB]'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="bg-white border border-[#111111]/12 p-8 sm:p-10 space-y-8">
        {step === 1 && (
          <div className="space-y-6">
            <h2 className="font-editorial text-2xl text-[#111111]">
              {t('Bạn quan tâm đến những dịch vụ nào?', 'Which creative disciplines do you need?')}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {SERVICES_DATA.map((service) => {
                const active = selectedServices.includes(service.titleEn);
                return (
                  <button
                    key={service.slug}
                    type="button"
                    onClick={() => toggleService(service.titleEn)}
                    className={`p-4 text-left border transition-colors cursor-pointer ${
                      active
                        ? 'border-[#A00000] bg-[#A00000]/5 text-[#111111]'
                        : 'border-[#111111]/15 text-[#444444] hover:border-[#111111]'
                    }`}
                  >
                    <p className="text-xs font-mono-tech text-[#A00000]">{service.number}</p>
                    <p className="font-medium text-sm mt-1">
                      {lang === 'vi' ? service.titleVi : service.titleEn}
                    </p>
                  </button>
                );
              })}
            </div>
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="inline-flex items-center gap-2 px-7 py-3 bg-[#111111] text-white text-xs font-mono-tech uppercase cursor-pointer"
              >
                {t('Tiếp tục', 'Next Step')} <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="space-y-2">
                <label className="block text-xs font-mono-tech uppercase text-[#444444]">
                  {t('Tên Thương hiệu / Doanh nghiệp', 'Brand / Company')}
                </label>
                <input
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  className="w-full border border-[#111111]/18 px-4 py-3 text-sm focus:outline-none focus:border-[#A00000]"
                />
              </div>
              <div className="space-y-2">
                <label className="block text-xs font-mono-tech uppercase text-[#444444]">
                  {t('Ngành hàng', 'Industry')}
                </label>
                <input
                  type="text"
                  value={industry}
                  onChange={(e) => setIndustry(e.target.value)}
                  placeholder={t('F&B, Nông sản, Thời trang, Quà tặng...', 'F&B, Hospitality, Fashion, Cultural Goods...')}
                  className="w-full border border-[#111111]/18 px-4 py-3 text-sm focus:outline-none focus:border-[#A00000]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="space-y-2">
                <label className="block text-xs font-mono-tech uppercase text-[#444444]">
                  {t('Ngân sách dự kiến', 'Estimated Budget Range')}
                </label>
                <select
                  value={budgetRange}
                  onChange={(e) => setBudgetRange(e.target.value)}
                  className="w-full border border-[#111111]/18 px-4 py-3 text-sm bg-white"
                >
                  <option value="To be discussed after discovery">{t('Trao đổi cụ thể sau buổi tư vấn', 'To be discussed after discovery')}</option>
                  <option value="50M – 150M VND">50M – 150M VND ($2k – $6k)</option>
                  <option value="150M – 350M VND">150M – 350M VND ($6k – $15k)</option>
                  <option value="350M+ VND">350M+ VND ($15k+)</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="block text-xs font-mono-tech uppercase text-[#444444]">
                  {t('Thời gian mong muốn', 'Desired Timeline')}
                </label>
                <select
                  value={timeline}
                  onChange={(e) => setTimeline(e.target.value)}
                  className="w-full border border-[#111111]/18 px-4 py-3 text-sm bg-white"
                >
                  <option value="Under 1 month">{t('Dưới 1 tháng', 'Under 1 month')}</option>
                  <option value="1 – 3 months">{t('1 – 3 tháng', '1 – 3 months')}</option>
                  <option value="3 – 6 months">{t('3 – 6 tháng', '3 – 6 months')}</option>
                  <option value="Flexible">{t('Linh hoạt theo tiến độ chất lượng', 'Flexible')}</option>
                </select>
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-mono-tech uppercase text-[#444444]">
                {t('Mô tả mục tiêu & Yêu cầu dự án *', 'Project Vision & Creative Brief *')}
              </label>
              <textarea
                rows={5}
                required
                value={briefSummary}
                onChange={(e) => setBriefSummary(e.target.value)}
                placeholder={t(
                  'Chia sẻ câu chuyện sản phẩm, mục tiêu thiết kế, phong cách mong muốn hoặc không gian cần thực hiện...',
                  'Share your brand story, design objectives, cultural inspiration, or spatial requirements...'
                )}
                className="w-full border border-[#111111]/18 px-4 py-3 text-sm focus:outline-none focus:border-[#A00000]"
              />
            </div>

            <div className="flex justify-between">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="px-6 py-3 border border-[#111111]/20 text-xs font-mono-tech uppercase cursor-pointer"
              >
                {t('Quay lại', 'Back')}
              </button>
              <button
                type="button"
                onClick={() => setStep(3)}
                className="inline-flex items-center gap-2 px-7 py-3 bg-[#111111] text-white text-xs font-mono-tech uppercase cursor-pointer"
              >
                {t('Tiếp tục', 'Next Step')} <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="space-y-2">
                <label className="block text-xs font-mono-tech uppercase text-[#444444]">
                  {t('Họ và tên *', 'Full Name *')}
                </label>
                <input
                  type="text"
                  required
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  className="w-full border border-[#111111]/18 px-4 py-3 text-sm focus:outline-none focus:border-[#A00000]"
                />
              </div>
              <div className="space-y-2">
                <label className="block text-xs font-mono-tech uppercase text-[#444444]">
                  {t('Email liên hệ *', 'Work Email *')}
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full border border-[#111111]/18 px-4 py-3 text-sm focus:outline-none focus:border-[#A00000]"
                />
              </div>
              <div className="space-y-2 sm:col-span-2">
                <label className="block text-xs font-mono-tech uppercase text-[#444444]">
                  {t('Số điện thoại / Zalo', 'Phone / Zalo / WhatsApp')}
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full border border-[#111111]/18 px-4 py-3 text-sm focus:outline-none focus:border-[#A00000]"
                />
              </div>
            </div>

            <label className="flex items-start gap-3 text-xs text-[#444444] cursor-pointer">
              <input
                type="checkbox"
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
                className="mt-0.5 accent-[#A00000]"
              />
              <span>
                {t(
                  'Tôi đồng ý cho Công ty TNHH Thiết kế Độc Mác lưu trữ thông tin trên hệ thống bảo mật để liên hệ tư vấn dự án.',
                  'I consent to Docmac Design Co., Ltd securely storing this inquiry to respond regarding my project.'
                )}
              </span>
            </label>

            {errorMsg && (
              <p className="text-xs text-[#A00000] border border-[#A00000]/30 bg-[#A00000]/5 px-4 py-3">
                {errorMsg}
              </p>
            )}

            <div className="flex justify-between items-center">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="px-6 py-3 border border-[#111111]/20 text-xs font-mono-tech uppercase cursor-pointer"
              >
                {t('Quay lại', 'Back')}
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="px-8 py-3.5 text-xs font-mono-tech uppercase tracking-[0.14em] text-white cursor-pointer disabled:opacity-50"
                style={{ backgroundColor: 'var(--docmac-crimson)' }}
              >
                {submitting ? t('Đang gửi hồ sơ...', 'Submitting Brief...') : t('Gửi Creative Brief', 'Submit Creative Brief')}
              </button>
            </div>
          </div>
        )}
      </form>
    </div>
  );
}

export function ContactPage() {
  const { lang, t, siteSettings, submitLead } = useStudio();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || message.trim().length < 5) return;
    setStatus('sending');
    try {
      await submitLead({
        clientName: name,
        email,
        phone,
        briefSummary: message,
        source: 'Direct Contact Form',
      });
      setStatus('sent');
      setName('');
      setEmail('');
      setPhone('');
      setMessage('');
    } catch {
      setStatus('error');
    }
  };

  return (
    <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-16 lg:py-24">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-14">
        <div className="lg:col-span-5 space-y-8">
          <div className="space-y-4">
            <p className="text-xs font-mono-tech uppercase tracking-[0.2em] text-[#A00000]">
              {t('Liên hệ Độc Mác Design', 'Contact Studio')}
            </p>
            <h1 className="font-editorial text-4xl sm:text-5xl text-[#111111] leading-[1.08]">
              {t('Gặp Gỡ Tại Xưởng Sáng Tạo', 'Direct Conversation')}
            </h1>
            <p className="text-sm text-[#444444] leading-relaxed">
              {t(
                'Thông tin liên hệ chính thức của Công ty TNHH Thiết kế Độc Mác tại TP. Hồ Chí Minh.',
                'Official studio contact details for Docmac Design Co., Ltd in Ho Chi Minh City, Vietnam.'
              )}
            </p>
          </div>

          <div className="space-y-5 border-t border-[#111111]/12 pt-6 text-sm">
            <div className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-[#A00000] mt-1 shrink-0" />
              <div>
                <p className="text-xs font-mono-tech uppercase text-[#444444]">{t('Xưởng Sáng tạo', 'Studio Address')}</p>
                <p className="font-medium text-[#111111] mt-0.5">
                  {lang === 'vi' ? siteSettings.studioAddressVi : siteSettings.studioAddressEn}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Mail className="w-4 h-4 text-[#A00000] mt-1 shrink-0" />
              <div>
                <p className="text-xs font-mono-tech uppercase text-[#444444]">Email</p>
                <a href={`mailto:${siteSettings.contactEmail}`} className="font-medium text-[#111111] hover:text-[#A00000]">
                  {siteSettings.contactEmail}
                </a>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Phone className="w-4 h-4 text-[#A00000] mt-1 shrink-0" />
              <div>
                <p className="text-xs font-mono-tech uppercase text-[#444444]">Hotline / Zalo</p>
                <p className="font-mono-tech text-[#111111] mt-0.5">{siteSettings.contactPhone}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 bg-white border border-[#111111]/12 p-8 sm:p-10">
          {status === 'sent' ? (
            <div className="py-12 text-center space-y-4">
              <CheckCircle2 className="w-10 h-10 text-[#596B60] mx-auto" />
              <h2 className="font-editorial text-3xl text-[#111111]">
                {t('Đã gửi lời nhắn thành công', 'Message Received')}
              </h2>
              <p className="text-sm text-[#444444]">
                {t('Đội ngũ tư vấn Độc Mác sẽ liên hệ lại với bạn sớm nhất.', 'Our studio team will respond shortly.')}
              </p>
              <button
                type="button"
                onClick={() => setStatus('idle')}
                className="px-5 py-2.5 bg-[#111111] text-white text-xs font-mono-tech uppercase cursor-pointer"
              >
                {t('Gửi tin nhắn khác', 'Send Another Note')}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <h2 className="font-editorial text-2xl text-[#111111]">
                {t('Gửi lời nhắn trực tiếp', 'Send a Studio Inquiry')}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={t('Họ và tên *', 'Full name *')}
                  className="border border-[#111111]/18 px-4 py-3 text-sm focus:outline-none focus:border-[#A00000]"
                />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t('Email *', 'Email *')}
                  className="border border-[#111111]/18 px-4 py-3 text-sm focus:outline-none focus:border-[#A00000]"
                />
              </div>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder={t('Số điện thoại / Zalo', 'Phone / Zalo')}
                className="w-full border border-[#111111]/18 px-4 py-3 text-sm focus:outline-none focus:border-[#A00000]"
              />
              <textarea
                rows={5}
                required
                minLength={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={t('Nội dung bạn muốn trao đổi cùng Độc Mác...', 'Tell us about your brand, timeline, or question...')}
                className="w-full border border-[#111111]/18 px-4 py-3 text-sm focus:outline-none focus:border-[#A00000]"
              />
              {status === 'error' && (
                <p className="text-xs text-[#A00000]">
                  {t('Không thể lưu lời nhắn lúc này. Vui lòng thử lại.', 'Unable to submit right now. Please try again.')}
                </p>
              )}
              <button
                type="submit"
                disabled={status === 'sending'}
                className="px-8 py-3.5 text-xs font-mono-tech uppercase tracking-[0.14em] text-white cursor-pointer disabled:opacity-50"
                style={{ backgroundColor: 'var(--docmac-crimson)' }}
              >
                {status === 'sending' ? t('Đang gửi...', 'Sending...') : t('Gửi thông tin', 'Send Inquiry')}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
