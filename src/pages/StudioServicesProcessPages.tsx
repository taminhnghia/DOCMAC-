import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useStudio } from '../context/StudioContext';
import { SERVICES_DATA, STUDIO_VISUALS, WORKING_PROCESS } from '../data/docmacData';
import { MediaFrame } from '../components/MediaFrame';
import { DocmacLogo } from '../components/DocmacLogo';

export function StudioPage() {
  const { lang, t, siteSettings } = useStudio();

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-8 sm:py-10 lg:py-12 space-y-10 lg:space-y-14">
      {/* Studio Intro */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end pb-8 border-b border-[#111111]/12">
        <div className="lg:col-span-7 space-y-3">
          <p className="text-[11px] font-mono-tech uppercase tracking-[0.2em] text-[#A00000]">
            {t('Về Độc Mác Design', 'About DOCMAC Design')}
          </p>
          <h1 className="font-editorial text-3xl sm:text-4xl lg:text-5xl text-[#111111] leading-[1.08]">
            {t('Mỹ Thuật Có Cội Nguồn. Thiết Kế Có Mục Đích.', 'Art With Roots. Design With Purpose.')}
          </h1>
          <p className="text-base text-[#444444] leading-[1.85] max-w-2xl">
            {t(
              'Thành lập năm 2017 tại Thành phố Hồ Chí Minh (Công ty TNHH Thiết kế Độc Mác), chúng tôi là một xưởng sáng tạo độc lập nơi mỹ thuật truyền thống Việt Nam, tinh thần Wabi-Sabi và tư duy chiến lược thương hiệu giao thoa để tạo nên các tác phẩm mang bản sắc riêng biệt.',
              'Founded in 2017 in Ho Chi Minh City (Docmac Design Co., Ltd), DOCMAC is an independent creative studio where Vietnamese fine art heritage, Wabi-Sabi stillness, and international brand strategy converge.'
            )}
          </p>
        </div>
        <div className="lg:col-span-5">
          <MediaFrame
            src={STUDIO_VISUALS.heroAtelier}
            alt="DOCMAC Atelier Ho Chi Minh City"
            aspectClass="aspect-[16/10]"
            caption={lang === 'vi' ? siteSettings.studioAddressVi : siteSettings.studioAddressEn}
          />
        </div>
      </section>

      {/* Philosophy & Brand Identity */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-4 space-y-5">
          <DocmacLogo surface="light" size="lg" showWordmark={false} />
          <p className="text-xs font-mono-tech uppercase tracking-[0.18em] text-[#444444]">
            {t('Tinh thần Biểu tượng DM', 'The DM Aperture Emblem')}
          </p>
          <p className="text-sm text-[#444444] leading-relaxed">
            {t(
              'Biểu tượng kết hợp cấu trúc hình học chữ D – M mạnh mẽ cùng khẩu độ máy ảnh ở trung tâm sắc đỏ son, đại diện cho góc nhìn sắc bén, sự tập trung và bản lĩnh sáng tạo không pha trộn.',
              'Uniting architectural D–M geometry with an aperture lens inside deep crimson, the emblem signifies sharpened vision, creative focus, and unmistakable originality.'
            )}
          </p>
        </div>

        <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-8">
          {[
            {
              num: '01',
              title: t('Đối thoại cùng Di sản Việt', 'Dialogue with Vietnamese Heritage'),
              body: t(
                'Nghiên cứu nghiêm túc tranh Đông Hồ, sơn mài, gốm mộc và nhịp điệu dấu tiếng Việt để chuyển hóa vào ngôn ngữ thiết kế đương đại.',
                'Researching Dong Ho prints, Son Mai lacquer, raw ceramics, and Vietnamese diacritic cadence to craft contemporary design language.'
              ),
            },
            {
              num: '02',
              title: t('Triết lý Wabi-Sabi', 'Wabi-Sabi Material Honesty'),
              body: t(
                'Tôn trọng vẻ đẹp mộc mạc của vật liệu thật, ánh sáng tự nhiên, khoảng thở thị giác và sự tinh giản có chiều sâu.',
                'Honoring tactile honesty, natural light, architectural breathing room, and disciplined restraint over loud trends.'
              ),
            },
            {
              num: '03',
              title: t('Thủ công & Vẽ tay Độc bản', 'Hand-Drawn Originality'),
              body: t(
                'Khởi nguồn từ nét cọ mực và giấy phác thảo thay vì thư viện đồ họa có sẵn, đảm bảo mỗi thương hiệu sở hữu tài sản độc quyền.',
                'Starting with ink brushes and sketch paper rather than stock shortcuts so every commission owns original artistic equity.'
              ),
            },
            {
              num: '04',
              title: t('Hiệu quả Thương mại Bền vững', 'Commercial Longevity'),
              body: t(
                'Cái đẹp tại Độc Mác luôn đi cùng mục tiêu kinh doanh: tăng khả năng nhận diện, định vị giá trị cao và tạo trải nghiệm đáng nhớ.',
                'Beauty at DOCMAC serves business purpose: elevating brand equity, market distinction, and lasting customer memory.'
              ),
            },
          ].map((item) => (
            <div key={item.num} className="bg-white border border-[#111111]/12 p-5 sm:p-6 space-y-2">
              <span className="text-xs font-mono-tech text-[#A00000]">{item.num}</span>
              <h2 className="font-editorial text-xl sm:text-2xl text-[#111111]">{item.title}</h2>
              <p className="text-xs sm:text-sm text-[#444444] leading-relaxed">{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Team & Careers Honest Note */}
      <section className="bg-white border border-[#111111]/12 p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
        <div className="lg:col-span-7 space-y-4">
          <p className="text-xs font-mono-tech uppercase tracking-[0.2em] text-[#A00000]">
            {t('Xưởng Sáng tạo & Tuyển dụng', 'The Atelier & Careers')}
          </p>
          <h2 className="font-editorial text-3xl sm:text-4xl text-[#111111]">
            {t('Gặp gỡ Đội ngũ tại 35 Lê Văn Huân', 'Visit Our Studio in Ho Chi Minh City')}
          </h2>
          <p className="text-sm text-[#444444] leading-relaxed">
            {t(
              'Hồ sơ chân dung từng thành viên chủ chốt sẽ được cập nhật trực tiếp từ hệ thống CMS chính thức của Độc Mác. Nếu bạn là Graphic Designer, Illustrator hoặc Interior Architect yêu mỹ thuật Việt Nam và sự tỉ mỉ, hãy gửi portfolio về email chính thức của studio.',
              'Verified portrait profiles of studio directors are managed directly inside DOCMAC CMS. If you are a Brand Designer, Illustrator, or Spatial Architect passionate about Vietnamese craft, send your portfolio to our studio desk.'
            )}
          </p>
        </div>
        <div className="lg:col-span-5 flex flex-wrap lg:justify-end gap-4">
          <Link
            to="/contact"
            className="px-6 py-3.5 bg-[#111111] text-white text-xs font-mono-tech uppercase tracking-[0.14em] hover:bg-[#A00000] transition-colors"
          >
            {t('Đặt lịch thăm Xưởng', 'Schedule Studio Visit')}
          </Link>
          <a
            href={`mailto:${siteSettings.contactEmail}?subject=Portfolio%20Application%20-%20DOCMAC`}
            className="px-6 py-3.5 border border-[#111111]/20 text-xs font-mono-tech uppercase tracking-[0.14em] text-[#111111] hover:border-[#A00000] transition-colors"
          >
            {t('Gửi Portfolio', 'Send Portfolio')}
          </a>
        </div>
      </section>
    </div>
  );
}

export function ServicesPage() {
  const { lang, t } = useStudio();

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-8 sm:py-10 lg:py-12">
      <div className="pb-6 border-b border-[#111111]/12 space-y-3 max-w-3xl">
        <p className="text-[11px] font-mono-tech uppercase tracking-[0.2em] text-[#A00000]">
          {t('Hệ thống Dịch vụ', 'Capabilities & Expertise')}
        </p>
        <h1 className="font-editorial text-3xl sm:text-4xl lg:text-5xl text-[#111111] leading-[1.08]">
          {t('Bảy Lĩnh Vực Chuyên Sâu', 'Seven Integrated Creative Disciplines')}
        </h1>
        <p className="text-xs sm:text-sm text-[#444444] leading-relaxed">
          {t(
            'Từ chiến lược nền tảng, nhận diện thị giác, bao bì in ấn, minh họa vẽ tay đến kiến trúc không gian Wabi-Sabi và trải nghiệm số.',
            'From foundational brand strategy, visual identity, tactile packaging, and hand-drawn art to Wabi-Sabi brand spaces and flagship digital platforms.'
          )}
        </p>
      </div>

      {/* Single-row scrollable quick-jump index */}
      <nav aria-label={t('Chọn nhanh dịch vụ', 'Quick jump to service')} className="py-3 border-b border-[#111111]/10 flex items-center gap-2 overflow-x-auto no-scrollbar">
        {SERVICES_DATA.map((service) => (
          <a
            key={service.slug}
            href={`#${service.slug}`}
            className="px-3 py-1.5 bg-white border border-[#111111]/12 hover:border-[#A00000] hover:text-[#A00000] text-[11px] font-mono-tech whitespace-nowrap shrink-0 transition-colors"
          >
            {service.number}. {lang === 'vi' ? service.titleVi : service.titleEn}
          </a>
        ))}
      </nav>

      <div className="divide-y divide-[#111111]/12">
        {SERVICES_DATA.map((service, idx) => {
          const isReversed = idx % 2 === 1;
          return (
            <section
              key={service.slug}
              id={service.slug}
              className="py-8 lg:py-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center scroll-mt-24"
            >
              <div className={`lg:col-span-5 space-y-4 ${isReversed ? 'lg:order-2' : ''}`}>
                <p className="text-xs font-mono-tech text-[#A00000] uppercase tracking-[0.2em]">
                  {service.number} / 07
                </p>
                <h2 className="font-editorial text-3xl sm:text-4xl text-[#111111] leading-tight">
                  {lang === 'vi' ? service.titleVi : service.titleEn}
                </h2>
                <p className="text-sm sm:text-base text-[#444444] leading-[1.75]">
                  {lang === 'vi' ? service.descriptionVi : service.descriptionEn}
                </p>
                <div className="pt-1">
                  <p className="text-[11px] font-mono-tech uppercase text-[#444444] mb-2.5 tracking-[0.12em]">
                    {t('Hạng mục bàn giao tiêu biểu', 'Core Deliverables')}
                  </p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm text-[#111111]">
                    {(lang === 'vi' ? service.deliverablesVi : service.deliverablesEn).map((del) => (
                      <li key={del} className="flex items-baseline gap-2">
                        <span className="text-[#A00000] font-mono-tech text-xs">—</span>
                        <span>{del}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="pt-3 flex flex-wrap items-center gap-4">
                  <Link
                    to={`/start-a-project?service=${encodeURIComponent(service.titleEn)}`}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-mono-tech uppercase tracking-[0.14em] text-white"
                    style={{ backgroundColor: 'var(--docmac-crimson)' }}
                  >
                    {t('Tư vấn dịch vụ này', 'Inquire About Service')}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <Link
                    to={`/works/${service.relatedProjectSlug}`}
                    className="text-xs font-mono-tech uppercase tracking-[0.12em] text-[#111111] hover:text-[#A00000] underline underline-offset-4"
                  >
                    {t('Xem Case Study tiêu biểu', 'View Case Study')}
                  </Link>
                </div>
              </div>

              <div className={`lg:col-span-7 ${isReversed ? 'lg:order-1' : ''}`}>
                <Link to={`/works/${service.relatedProjectSlug}`} data-cursor="view" className="block group">
                  <MediaFrame
                    src={service.image}
                    alt={`${lang === 'vi' ? service.titleVi : service.titleEn} — DOCMAC Design`}
                    aspectClass="aspect-[16/10]"
                    priority={idx < 2}
                    overlayKicker={`${service.number} · ${service.titleEn}`}
                    overlayMeta={t('Xem dự án thực tế', 'Open Featured Case Study')}
                    showHoverArrow
                    className="border border-[#111111]/10 bg-white p-2"
                  />
                </Link>
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}

export function ProcessPage() {
  const { lang, t } = useStudio();

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-8 sm:py-10 lg:py-12 space-y-8 lg:space-y-10">
      <div className="max-w-3xl space-y-3">
        <p className="text-[11px] font-mono-tech uppercase tracking-[0.2em] text-[#A00000]">
          {t('Phương pháp Làm việc', 'Studio Methodology')}
        </p>
        <h1 className="font-editorial text-3xl sm:text-4xl lg:text-5xl text-[#111111] leading-[1.08]">
          {t('Quy Trình Sáng Tạo Sáu Bước', 'Six-Step Collaborative Process')}
        </h1>
        <p className="text-xs sm:text-sm text-[#444444] leading-relaxed">
          {t(
            'Mỗi dự án tại Độc Mác được vận hành minh bạch theo từng cột mốc, kết hợp tương tác trực tiếp trên Client Portal để đảm bảo chất lượng mỹ thuật và tiến độ.',
            'Every commission unfolds through six transparent milestones synchronized with our Client Portal for direct feedback, proofing, and sign-off.'
          )}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
        {WORKING_PROCESS.map((step) => (
          <div key={step.number} className="bg-white border border-[#111111]/12 p-5 sm:p-6 flex flex-col justify-between gap-4">
            <div className="space-y-2">
              <span className="font-mono-tech text-xs text-[#A00000]">{step.number}</span>
              <h2 className="font-editorial text-2xl text-[#111111]">
                {lang === 'vi' ? step.titleVi : step.titleEn}
              </h2>
              <p className="text-xs font-mono-tech uppercase text-[#444444]">
                {lang === 'vi' ? step.titleEn : step.titleVi}
              </p>
              <p className="text-sm text-[#444444] leading-relaxed pt-2">
                {lang === 'vi' ? step.detailVi : step.detailEn}
              </p>
            </div>
            <div className="pt-4 border-t border-[#111111]/10 text-xs font-mono-tech text-[#111111]">
              <span className="text-[#444444] block mb-1 uppercase">{t('Đầu ra:', 'Deliverable:')}</span>
              {lang === 'vi' ? step.outputVi : step.outputEn}
            </div>
          </div>
        ))}
      </div>

      <div className="bg-[#111111] text-white p-6 sm:p-8 lg:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2 max-w-xl">
          <h2 className="font-editorial text-3xl">
            {t('Sẵn sàng khởi động giai đoạn 01 — Khám phá?', 'Ready to begin Phase 01 — Discover?')}
          </h2>
          <p className="text-sm text-white/70">
            {t(
              'Khởi tạo Creative Brief chỉ trong 3 phút hoặc đăng nhập Client Portal để theo dõi dự án hiện tại.',
              'Build your Creative Brief in minutes or sign into the Client Portal to track active studio milestones.'
            )}
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            to="/start-a-project"
            className="px-6 py-3.5 text-xs font-mono-tech uppercase tracking-[0.14em] text-white"
            style={{ backgroundColor: 'var(--docmac-crimson)' }}
          >
            {t('Tạo Creative Brief', 'Build Creative Brief')}
          </Link>
          <Link
            to="/client-portal"
            className="px-6 py-3.5 border border-white/30 text-xs font-mono-tech uppercase tracking-[0.14em] text-white hover:bg-white hover:text-[#111111] transition-colors"
          >
            Client Portal
          </Link>
        </div>
      </div>
    </div>
  );
}
