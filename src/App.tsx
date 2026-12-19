import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import { StudioProvider, useStudio } from './context/StudioContext';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Preloader } from './components/Preloader';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { WorksPage } from './pages/WorksPage';
import { CaseStudyPage } from './pages/CaseStudyPage';
import { ProcessPage, ServicesPage, StudioPage } from './pages/StudioServicesProcessPages';
import { ArtLibraryDetailPage, ArtLibraryPage } from './pages/ArtLibraryPage';
import { ExhibitionPage, JournalDetailPage, JournalPage } from './pages/ExhibitionJournalPages';
import { ExperiencePage } from './pages/ExperiencePage';
import { ContactPage, StartProjectPage } from './pages/ContactProjectBuilderPages';
import { ClientPortalPage } from './pages/ClientPortalPage';
import { AdminCmsPage } from './pages/AdminCmsPage';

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
              <Route path="/download" element={<ArtLibraryPage />} />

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
          </Layout>
        </BrowserRouter>
      </StudioProvider>
    </ErrorBoundary>
  );
}
