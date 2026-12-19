import { useMemo, useState } from 'react';
import { Check, Printer } from 'lucide-react';
import { useStudio } from '../context/StudioContext';
import { DocmacLogo } from '../components/DocmacLogo';
import { SERVICES_DATA } from '../data/docmacData';

export function CompanyProfilePage() {
  const { t, lang, setLang, projects, siteSettings } = useStudio();
  const [recipient, setRecipient] = useState('');
  const [industryFilter, setIndustryFilter] = useState('All');

  const published = useMemo(() => projects.filter((p) => p.status === 'published'), [projects]);
  const industries = useMemo(
    () => ['All', ...Array.from(new Set(published.map((p) => p.industry).filter(Boolean)))],
    [published]
  );

  const [selectedIds, setSelectedIds] = useState<string[]>(() =>
    published.slice(0, 6).map((p) => p.id)
  );

  const visibleCandidates = useMemo(() => {
    if (industryFilter === 'All') return published;
    return published.filter((p) => p.industry === industryFilter);
  }, [published, industryFilter]);

  const toggleProject = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const applyIndustryPreset = (ind: string) => {
    setIndustryFilter(ind);
    const matches = ind === 'All' ? published : published.filter((p) => p.industry === ind);
    setSelectedIds(matches.slice(0, 6).map((p) => p.id));
  };

  const includedProjects = useMemo(
    () => published.filter((p) => selectedIds.includes(p.id)),
    [published, selectedIds]
  );

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-10 lg:py-12 space-y-8">
      {/* Control Toolbar (Hidden when Printing PDF) */}
      <div className="print:hidden bg-white border border-[#111111]/15 p-6 space-y-5">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#111111]/10 pb-4">
          <div className="space-y-1">
            <p className="text-[11px] font-mono-tech uppercase tracking-[0.2em] text-[#A00000]">
              {t('Trình tạo Hồ sơ Năng lực Song ngữ', 'Interactive Company Profile Builder')}
            </p>
            <h1 className="font-editorial text-3xl sm:text-4xl text-[#111111]">
              {t('Xuất Hồ Sơ Năng Lực PDF (1-Click)', 'Tailored Credential Deck PDF')}
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => setLang(lang === 'vi' ? 'en' : 'vi')}
              className="px-4 py-2.5 border border-[#111111]/20 text-xs font-mono-tech uppercase cursor-pointer hover:border-[#A00000]"
            >
              {lang === 'vi' ? 'Switch → EN' : 'Chuyển → VI'}
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-mono-tech uppercase tracking-[0.12em] text-white cursor-pointer"
              style={{ backgroundColor: 'var(--docmac-crimson)' }}
            >
              <Printer className="w-4 h-4" />
              {t(`Xuất PDF (${includedProjects.length} dự án)`, `Export PDF (${includedProjects.length} works)`)}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
          <input
            type="text"
            value={recipient}
            onChange={(e) => setRecipient(e.target.value)}
            placeholder={t('Tên đối tác / công ty nhận hồ sơ (ví dụ: Tập đoàn ABC)...', 'Prepared for (e.g. ABC Holdings)...')}
            className="md:col-span-5 border border-[#111111]/18 px-3.5 py-2 text-sm focus:outline-none focus:border-[#A00000]"
          />
          <div className="md:col-span-7 flex items-center gap-1.5 overflow-x-auto no-scrollbar">
            {industries.map((ind) => (
              <button
                key={ind}
                type="button"
                onClick={() => applyIndustryPreset(ind)}
                className={`px-3 py-1.5 text-[11px] font-mono-tech whitespace-nowrap shrink-0 cursor-pointer border transition-colors ${
                  industryFilter === ind
                    ? 'bg-[#111111] text-white border-[#111111]'
                    : 'bg-[#F5F2EB]/60 border-[#111111]/12 text-[#444444] hover:border-[#111111]'
                }`}
              >
                {ind === 'All' ? t('Tất cả ngành', 'All Sectors') : ind}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap gap-2 pt-1 max-h-36 overflow-y-auto">
          {visibleCandidates.map((proj) => {
            const checked = selectedIds.includes(proj.id);
            return (
              <button
                key={proj.id}
                type="button"
                onClick={() => toggleProject(proj.id)}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] border cursor-pointer transition-colors ${
                  checked
                    ? 'bg-[#A00000]/10 border-[#A00000] text-[#A00000]'
                    : 'bg-white border-[#111111]/15 text-[#444444]'
                }`}
              >
                {checked && <Check className="w-3 h-3" />}
                <span>{lang === 'vi' ? proj.titleVi : proj.titleEn}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Printable Editorial Profile Document */}
      <div className="bg-white border border-[#111111]/15 print:border-0 shadow-sm print:shadow-none max-w-[1120px] mx-auto">
        {/* Cover Page */}
        <section className="bg-[#111111] text-white p-10 sm:p-16 space-y-10 print:break-after-page">
          <div className="flex items-center justify-between gap-4 border-b border-white/15 pb-6">
            <DocmacLogo surface="dark" size="md" showWordmark />
            <span className="text-[11px] font-mono-tech uppercase tracking-[0.18em] text-[#B49B70]">
              Company Profile · 2026
            </span>
          </div>

          <div className="py-10 space-y-4">
            <p className="text-xs font-mono-tech uppercase tracking-[0.2em] text-[#B49B70]">
              {recipient
                ? `${t('Gửi riêng đến', 'Prepared exclusively for')}: ${recipient}`
                : t('Hồ sơ Năng lực Sáng tạo', 'Independent Creative Design Studio')}
            </p>
            <h2 className="font-editorial text-4xl sm:text-6xl leading-[1.06]">
              {t('Gốc Rễ Văn Hóa.\nSáng Tạo Cho Tương Lai.', 'Rooted in Culture.\nDesigned for Tomorrow.')}
            </h2>
            <p className="text-sm sm:text-base text-white/75 max-w-2xl leading-relaxed pt-2">
              {t(
                'Công ty TNHH Thiết kế Độc Mác (DOCMAC Design) — Thành lập năm 2017 tại TP. Hồ Chí Minh. Chuyên sâu về Chiến lược Thương hiệu, Nhận diện, Bao bì di sản, Minh họa vẽ tay và Không gian Wabi-Sabi.',
                'Docmac Design Co., Ltd — Founded in 2017 in Ho Chi Minh City. Specializing in Brand Strategy, Identity Systems, Heritage Packaging, Hand-drawn Illustration, and Wabi-Sabi Brand Spaces.'
              )}
            </p>
          </div>

          <div className="pt-8 border-t border-white/15 flex flex-wrap justify-between gap-4 text-xs font-mono-tech text-white/60">
            <span>{siteSettings.contactEmail} · {siteSettings.contactPhone}</span>
            <span>{lang === 'vi' ? siteSettings.studioAddressVi : siteSettings.studioAddressEn}</span>
          </div>
        </section>

        {/* Core Services Summary */}
        <section className="p-10 sm:p-14 border-b border-[#111111]/12 space-y-6">
          <p className="text-xs font-mono-tech uppercase tracking-[0.2em] text-[#A00000]">
            01. {t('Lĩnh vực Chuyên môn', 'Core Disciplines')}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {SERVICES_DATA.map((svc, idx) => (
              <div key={svc.slug} className="border-t border-[#111111]/15 pt-3 space-y-1.5">
                <p className="text-[11px] font-mono-tech text-[#A00000]">0{idx + 1}</p>
                <h3 className="font-editorial text-xl text-[#111111]">
                  {lang === 'vi' ? svc.titleVi : svc.titleEn}
                </h3>
                <p className="text-xs text-[#444444] leading-relaxed line-clamp-3">
                  {lang === 'vi' ? svc.shortVi : svc.shortEn}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Selected Projects Showcase */}
        <section className="p-10 sm:p-14 space-y-6">
          <div className="flex items-baseline justify-between gap-4">
            <p className="text-xs font-mono-tech uppercase tracking-[0.2em] text-[#A00000]">
              02. {t('Dự án Tiêu biểu Đã Chọn', 'Curated Case Studies')}
            </p>
            <span className="text-xs font-mono-tech text-[#444444]">
              {includedProjects.length} {t('dự án', 'works')}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-7">
            {includedProjects.map((proj) => (
              <article key={proj.id} className="space-y-2.5 print:break-inside-avoid">
                <div className="aspect-[16/10] bg-[#E7DFD2] overflow-hidden border border-[#111111]/10">
                  <img
                    src={proj.coverImage}
                    alt={lang === 'vi' ? proj.titleVi : proj.titleEn}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex items-baseline justify-between gap-2 text-[11px] font-mono-tech text-[#444444]">
                  <span>{proj.category} · {proj.industry}</span>
                  <span>{proj.year}</span>
                </div>
                <h3 className="font-editorial text-2xl text-[#111111] leading-snug">
                  {lang === 'vi' ? proj.titleVi : proj.titleEn}
                </h3>
                <p className="text-xs text-[#444444] leading-relaxed line-clamp-2">
                  {lang === 'vi' ? proj.summaryVi : proj.summaryEn}
                </p>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
