import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, LayoutGrid, List, Search } from 'lucide-react';
import { useStudio } from '../context/StudioContext';
import { MediaFrame } from '../components/MediaFrame';

export function WorksPage() {
  const { lang, t, projects } = useStudio();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedStyle, setSelectedStyle] = useState('All');
  const [viewMode, setViewMode] = useState<'gallery' | 'index'>('gallery');

  const publishedProjects = useMemo(
    () => projects.filter((p) => p.status === 'published'),
    [projects]
  );

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(publishedProjects.map((p) => p.category)))],
    [publishedProjects]
  );

  const styles = useMemo(
    () => ['All', ...Array.from(new Set(publishedProjects.map((p) => p.style)))],
    [publishedProjects]
  );

  const filtered = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return publishedProjects.filter((p) => {
      if (selectedCategory !== 'All' && p.category !== selectedCategory) return false;
      if (selectedStyle !== 'All' && p.style !== selectedStyle) return false;
      if (!q) return true;
      return (
        p.titleVi.toLowerCase().includes(q) ||
        p.titleEn.toLowerCase().includes(q) ||
        p.clientName.toLowerCase().includes(q) ||
        p.industry.toLowerCase().includes(q) ||
        p.summaryVi.toLowerCase().includes(q) ||
        p.summaryEn.toLowerCase().includes(q)
      );
    });
  }, [publishedProjects, searchTerm, selectedCategory, selectedStyle]);

  return (
    <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-16 lg:py-24">
      {/* Header */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-12 border-b border-[#111111]/12 items-end">
        <div className="lg:col-span-8 space-y-4">
          <p className="text-xs font-mono-tech uppercase tracking-[0.2em] text-[#A00000]">
            {t('Danh mục Tác phẩm', 'Selected Archive')}
          </p>
          <h1 className="font-editorial text-4xl sm:text-6xl text-[#111111] leading-[1.06]">
            {t('Dự án & Case Studies', 'Portfolio & Case Studies')}
          </h1>
          <p className="text-base text-[#444444] max-w-2xl leading-relaxed">
            {t(
              'Tổng hợp các dự án thương hiệu, bao bì, minh họa mỹ thuật và không gian tiêu biểu từ hành trình sáng tạo của Độc Mác Design.',
              'Curated commissions spanning brand identity, tactile packaging, Vietnamese folk illustration, and Wabi-Sabi hospitality architecture.'
            )}
          </p>
        </div>

        <div className="lg:col-span-4 flex items-center lg:justify-end gap-2">
          <button
            type="button"
            onClick={() => setViewMode('gallery')}
            className={`inline-flex items-center gap-2 px-4 py-2.5 text-xs font-mono-tech uppercase cursor-pointer border transition-colors ${
              viewMode === 'gallery'
                ? 'bg-[#111111] text-white border-[#111111]'
                : 'bg-white text-[#444444] border-[#111111]/15 hover:text-[#111111]'
            }`}
          >
            <LayoutGrid className="w-3.5 h-3.5" />
            {t('Triển lãm', 'Gallery')}
          </button>
          <button
            type="button"
            onClick={() => setViewMode('index')}
            className={`inline-flex items-center gap-2 px-4 py-2.5 text-xs font-mono-tech uppercase cursor-pointer border transition-colors ${
              viewMode === 'index'
                ? 'bg-[#111111] text-white border-[#111111]'
                : 'bg-white text-[#444444] border-[#111111]/15 hover:text-[#111111]'
            }`}
          >
            <List className="w-3.5 h-3.5" />
            {t('Mục lục', 'Index')}
          </button>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="py-8 border-b border-[#111111]/12 grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
        <div className="lg:col-span-4 relative">
          <Search className="w-4 h-4 text-[#444444] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder={t('Tìm dự án, ngành hàng, từ khóa...', 'Search works, industry, keyword...')}
            className="w-full bg-white border border-[#111111]/15 pl-10 pr-4 py-2.5 text-sm text-[#111111] focus:outline-none focus:border-[#A00000]"
          />
        </div>

        <div className="lg:col-span-5 flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-2 text-xs font-mono-tech transition-colors cursor-pointer whitespace-nowrap ${
                selectedCategory === cat
                  ? 'bg-[#A00000] text-white'
                  : 'bg-white border border-[#111111]/12 text-[#444444] hover:border-[#111111]'
              }`}
            >
              {cat === 'All' ? t('Tất cả dịch vụ', 'All Disciplines') : cat}
            </button>
          ))}
        </div>

        <div className="lg:col-span-3 flex items-center lg:justify-end gap-2">
          <label htmlFor="style-filter" className="text-xs font-mono-tech text-[#444444] uppercase">
            {t('Phong cách:', 'Style:')}
          </label>
          <select
            id="style-filter"
            value={selectedStyle}
            onChange={(e) => setSelectedStyle(e.target.value)}
            className="bg-white border border-[#111111]/15 px-3 py-2 text-xs font-mono-tech text-[#111111] focus:outline-none focus:border-[#A00000]"
          >
            {styles.map((s) => (
              <option key={s} value={s}>
                {s === 'All' ? t('Tất cả', 'All') : s}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Results */}
      {filtered.length === 0 ? (
        <div className="py-24 text-center space-y-4">
          <p className="font-editorial text-2xl text-[#111111]">
            {t('Không tìm thấy dự án phù hợp.', 'No matching projects found.')}
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchTerm('');
              setSelectedCategory('All');
              setSelectedStyle('All');
            }}
            className="px-5 py-2.5 bg-[#111111] text-white text-xs font-mono-tech uppercase cursor-pointer"
          >
            {t('Đặt lại bộ lọc', 'Reset Filters')}
          </button>
        </div>
      ) : viewMode === 'gallery' ? (
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-y-14 md:gap-x-10">
          {filtered.map((project, idx) => (
            <article
              key={project.id}
              className={idx % 3 === 0 ? 'lg:col-span-7' : 'lg:col-span-5'}
            >
              <Link to={`/works/${project.slug}`} className="block group">
                <MediaFrame
                  src={project.coverImage}
                  alt={lang === 'vi' ? project.titleVi : project.titleEn}
                  aspectClass={idx % 3 === 0 ? 'aspect-[16/10]' : 'aspect-[4/3]'}
                  sampleNotice={
                    project.isSampleVisual
                      ? t('Ảnh biên tập mẫu · Thay bằng ảnh gốc trong CMS', 'Sample editorial image · Replaceable in CMS')
                      : undefined
                  }
                />
                <div className="mt-4 space-y-2">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-mono-tech text-[#444444]">
                    <span>{project.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.industry}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.year}</span>
                  </div>
                  <h2 className="font-editorial text-2xl sm:text-3xl text-[#111111] group-hover:text-[#A00000] transition-colors">
                    {lang === 'vi' ? project.titleVi : project.titleEn}
                  </h2>
                  <p className="text-sm text-[#444444] leading-relaxed">
                    {lang === 'vi' ? project.summaryVi : project.summaryEn}
                  </p>
                </div>
              </Link>
            </article>
          ))}
        </div>
      ) : (
        <div className="mt-8 overflow-x-auto bg-white border border-[#111111]/12">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#111111]/15 text-xs font-mono-tech uppercase text-[#444444]">
                <th className="py-4 px-5">{t('Năm', 'Year')}</th>
                <th className="py-4 px-5">{t('Tên dự án', 'Project')}</th>
                <th className="py-4 px-5">{t('Lĩnh vực', 'Discipline')}</th>
                <th className="py-4 px-5">{t('Ngành hàng', 'Industry')}</th>
                <th className="py-4 px-5">{t('Phong cách', 'Style')}</th>
                <th className="py-4 px-5 text-right">{t('Chi tiết', 'Open')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#111111]/10 text-sm">
              {filtered.map((project) => (
                <tr key={project.id} className="hover:bg-[#F5F2EB]/60 transition-colors">
                  <td className="py-4 px-5 font-mono-tech text-xs text-[#444444]">{project.year}</td>
                  <td className="py-4 px-5 font-editorial text-lg text-[#111111]">
                    <Link to={`/works/${project.slug}`} className="hover:text-[#A00000]">
                      {lang === 'vi' ? project.titleVi : project.titleEn}
                    </Link>
                  </td>
                  <td className="py-4 px-5 text-[#444444]">{project.category}</td>
                  <td className="py-4 px-5 text-[#444444]">{project.industry}</td>
                  <td className="py-4 px-5 font-mono-tech text-xs text-[#444444]">{project.style}</td>
                  <td className="py-4 px-5 text-right">
                    <Link
                      to={`/works/${project.slug}`}
                      className="inline-flex items-center gap-1 text-xs font-mono-tech uppercase text-[#A00000]"
                    >
                      {t('Xem', 'View')} <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
