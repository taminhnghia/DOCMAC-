import { lazy, Suspense } from 'react';
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import { StudioProvider, useStudio } from './context/StudioContext';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Preloader } from './components/Preloader';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';

const WorksPage = lazy(() => import('./pages/WorksPage').then((m) => ({ default: m.WorksPage })));
const CaseStudyPage = lazy(() => import('./pages/CaseStudyPage').then((m) => ({ default: m.CaseStudyPage })));
const StudioPage = lazy(() => import('./pages/StudioServicesProcessPages').then((m) => ({ default: m.StudioPage })));
const ServicesPage = lazy(() => import('./pages/StudioServicesProcessPages').then((m) => ({ default: m.ServicesPage })));
const ProcessPage = lazy(() => import('./pages/StudioServicesProcessPages').then((m) => ({ default: m.ProcessPage })));
const ArtLibraryPage = lazy(() => import('./pages/ArtLibraryPage').then((m) => ({ default: m.ArtLibraryPage })));
const ArtLibraryDetailPage = lazy(() => import('./pages/ArtLibraryPage').then((m) => ({ default: m.ArtLibraryDetailPage })));
const ExhibitionPage = lazy(() => import('./pages/ExhibitionJournalPages').then((m) => ({ default: m.ExhibitionPage })));
const JournalPage = lazy(() => import('./pages/ExhibitionJournalPages').then((m) => ({ default: m.JournalPage })));
const JournalDetailPage = lazy(() => import('./pages/ExhibitionJournalPages').then((m) => ({ default: m.JournalDetailPage })));
const ExperiencePage = lazy(() => import('./pages/ExperiencePage').then((m) => ({ default: m.ExperiencePage })));
const ContactPage = lazy(() => import('./pages/ContactProjectBuilderPages').then((m) => ({ default: m.ContactPage })));
const StartProjectPage = lazy(() => import('./pages/ContactProjectBuilderPages').then((m) => ({ default: m.StartProjectPage })));
const ClientPortalPage = lazy(() => import('./pages/ClientPortalPage').then((m) => ({ default: m.ClientPortalPage })));
const AdminCmsPage = lazy(() => import('./pages/AdminCmsPage').then((m) => ({ default: m.AdminCmsPage })));
const QuoteEstimatorPage = lazy(() => import('./pages/QuoteEstimatorPage').then((m) => ({ default: m.QuoteEstimatorPage })));
const DesignAuditPage = lazy(() => import('./pages/DesignAuditPage').then((m) => ({ default: m.DesignAuditPage })));
const MockupStudio3DPage = lazy(() => import('./pages/MockupStudio3DPage').then((m) => ({ default: m.MockupStudio3DPage })));
const PitchDeckPage = lazy(() => import('./pages/PitchDeckPage').then((m) => ({ default: m.PitchDeckPage })));
const BrandStoryPage = lazy(() => import('./pages/BrandStoryPage').then((m) => ({ default: m.BrandStoryPage })));
const MaterialsSwatchPage = lazy(() => import('./pages/MaterialsSwatchPage').then((m) => ({ default: m.MaterialsSwatchPage })));
const CompanyProfilePage = lazy(() => import('./pages/CompanyProfilePage').then((m) => ({ default: m.CompanyProfilePage })));

function RouteFallback() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center bg-[#F5F2EB]">
      <span className="text-xs font-mono-tech uppercase tracking-[0.2em] text-[#444444]">
        Loading...
      </span>
    </div>
  );
}

function NotFoundPage() {
  const { t } = useStudio();
  return (
    <div className="max-w-2xl mx-auto px-6 py-28 text-center space-y-6">
      <p className="text-xs font-mono-tech uppercase tracking-[0.22em] text-[#A00000]">404 · Page Not Found</p>
      <h1 className="font-editorial text-4xl sm:text-5xl text-[#111111]">
        {t('Trang bạn tìm không tồn tại trong lưu trữ Độc Mác.', 'This page is not in the DOCMAC archive.')}
      </h1>
      <Link
        to="/"
        className="inline-block px-7 py-3.5 bg-[#111111] text-white text-xs font-mono-tech uppercase tracking-[0.16em] hover:bg-[#A00000] transition-colors"
      >
        {t('Về Trang chủ', 'Return Home')}
      </Link>
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <StudioProvider>
        <BrowserRouter>
          <Preloader />
          <Layout>
            <Suspense fallback={<RouteFallback />}>
              <Routes>
                {/* Main Website */}
                <Route path="/" element={<HomePage />} />
                <Route path="/studio/*" element={<StudioPage />} />
                <Route path="/services/*" element={<ServicesPage />} />
                <Route path="/works" element={<WorksPage />} />
                <Route path="/works/:slug" element={<CaseStudyPage />} />
                <Route path="/collections" element={<WorksPage />} />
                <Route path="/exhibition" element={<ExhibitionPage />} />
                <Route path="/art-library" element={<ArtLibraryPage />} />
                <Route path="/art-library/:slug" element={<ArtLibraryDetailPage />} />
                <Route path="/journal" element={<JournalPage />} />
                <Route path="/journal/:slug" element={<JournalDetailPage />} />
                <Route path="/process" element={<ProcessPage />} />
                <Route path="/clients" element={<StudioPage />} />
                <Route path="/careers" element={<StudioPage />} />
                <Route path="/faq" element={<ProcessPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/start-a-project" element={<StartProjectPage />} />
                <Route path="/quote" element={<QuoteEstimatorPage />} />
                <Route path="/audit" element={<DesignAuditPage />} />
                <Route path="/mockup-3d" element={<MockupStudio3DPage />} />
                <Route path="/deck/:slug" element={<PitchDeckPage />} />
                <Route path="/story" element={<BrandStoryPage />} />
                <Route path="/materials" element={<MaterialsSwatchPage />} />
                <Route path="/profile" element={<CompanyProfilePage />} />
                <Route path="/download" element={<CompanyProfilePage />} />

                {/* Creative Experience Ecosystem */}
                <Route path="/experience/*" element={<ExperiencePage />} />

                {/* Customer Platform */}
                <Route path="/login" element={<ClientPortalPage />} />
                <Route path="/register" element={<ClientPortalPage />} />
                <Route path="/client-portal/*" element={<ClientPortalPage />} />

                {/* Administration */}
                <Route path="/admin/*" element={<AdminCmsPage />} />

                {/* Custom 404 */}
                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </Suspense>
          </Layout>
        </BrowserRouter>
      </StudioProvider>
    </ErrorBoundary>
  );
}
