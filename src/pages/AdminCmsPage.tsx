import React, { useEffect, useState } from 'react';
import { Copy, Download, ExternalLink, Lock, Plus, Save, Trash2, UploadCloud } from 'lucide-react';
import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
} from 'firebase/firestore';
import { useStudio } from '../context/StudioContext';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import {
  INITIAL_ART_LIBRARY,
  INITIAL_CLIENT_LOGOS,
  INITIAL_JOURNAL,
  INITIAL_PROJECTS,
  MediaAssetItem,
  STUDIO_VISUALS,
} from '../data/docmacData';
import { SeoImageUploader } from '../components/SeoImageUploader';
import { sha256Hex } from './PitchDeckPage';

interface PitchDeckAdminItem {
  id: string;
  slug: string;
  title: string;
  clientName: string;
  viewCount: number;
  status: string;
  slideCount: number;
}

interface LeadRecord {
  id: string;
  clientName: string;
  company?: string;
  email: string;
  phone?: string;
  services?: string[];
  budgetRange?: string;
  timeline?: string;
  briefSummary: string;
  source?: string;
  status: string;
  internalNotes?: string;
}

const PIPELINE_STAGES = [
  'new',
  'contacted',
  'discovery',
  'qualified',
  'proposal',
  'negotiation',
  'won',
  'lost',
] as const;

type AdminTab = 'crm' | 'brand-cms' | 'portfolio' | 'editorial' | 'portal' | 'media-seo' | 'client-logos' | 'pitch-decks';

export function AdminCmsPage() {
  const {
    t,
    user,
    authReady,
    isAdmin,
    isSuperAdmin,
    signInWithGoogle,
    siteSettings,
    projects,
    clientLogos,
    refreshCmsData,
  } = useStudio();

  const [tab, setTab] = useState<AdminTab>('crm');
  const [leads, setLeads] = useState<LeadRecord[]>([]);
  const [loadingLeads, setLoadingLeads] = useState(false);
  const [statusBanner, setStatusBanner] = useState('');

  // Brand & Homepage CMS form state
  const [cmsForm, setCmsForm] = useState(siteSettings);

  // Add Project state
  const [newProjSlug, setNewProjSlug] = useState('');
  const [newProjTitleVi, setNewProjTitleVi] = useState('');
  const [newProjTitleEn, setNewProjTitleEn] = useState('');
  const [newProjCategory, setNewProjCategory] = useState('Branding & Packaging');
  const [newProjYear, setNewProjYear] = useState('2026');
  const [newProjSummaryVi, setNewProjSummaryVi] = useState('');
  const [newProjCover, setNewProjCover] = useState(STUDIO_VISUALS.packagingStudy);
  const [newProjAltVi, setNewProjAltVi] = useState('');
  const [newProjAltEn, setNewProjAltEn] = useState('');
  const [newProjCoverTitle, setNewProjCoverTitle] = useState('');
  const [newProjCoverWidth, setNewProjCoverWidth] = useState<number | undefined>(undefined);
  const [newProjCoverHeight, setNewProjCoverHeight] = useState<number | undefined>(undefined);

  // Add Journal post state
  const [postSlug, setPostSlug] = useState('');
  const [postTitleVi, setPostTitleVi] = useState('');
  const [postTitleEn, setPostTitleEn] = useState('');
  const [postCategory, setPostCategory] = useState('Cultural Research');
  const [postBodyVi, setPostBodyVi] = useState('');

  // Client Portal assignment state
  const [cpUid, setCpUid] = useState('');
  const [cpTitle, setCpTitle] = useState('');
  const [cpScope, setCpScope] = useState('Brand Identity & Packaging');
  const [cpPhase, setCpPhase] = useState('02. Research');
  const [cpProgress, setCpProgress] = useState(30);

  // Media library state
  const [mediaAssets, setMediaAssets] = useState<MediaAssetItem[]>([]);

  // Client logo form state
  const [logoName, setLogoName] = useState('');
  const [logoMonogram, setLogoMonogram] = useState('');
  const [logoSector, setLogoSector] = useState('Brand & Hospitality');
  const [logoUrl, setLogoUrl] = useState('');
  const [logoAlt, setLogoAlt] = useState('');

  // Pitch decks state
  const [pitchDecks, setPitchDecks] = useState<PitchDeckAdminItem[]>([]);
  const [deckSlug, setDeckSlug] = useState('');
  const [deckTitle, setDeckTitle] = useState('');
  const [deckClient, setDeckClient] = useState('');
  const [deckPasscode, setDeckPasscode] = useState('');
  const [deckSummary, setDeckSummary] = useState('');
  const [deckSlideImg, setDeckSlideImg] = useState('');

  useEffect(() => {
    setCmsForm(siteSettings);
  }, [siteSettings]);

  const notify = (msg: string) => {
    setStatusBanner(msg);
    window.setTimeout(() => setStatusBanner(''), 4000);
  };

  const loadLeads = async () => {
    setLoadingLeads(true);
    try {
      const snap = await getDocs(queryLimitLeads());
      setLeads(
        snap.docs.map((d) => {
          const data = d.data();
          return {
            id: d.id,
            clientName: String(data.clientName || ''),
            company: data.company ? String(data.company) : '',
            email: String(data.email || ''),
            phone: data.phone ? String(data.phone) : '',
            services: Array.isArray(data.services) ? data.services : [],
            budgetRange: data.budgetRange ? String(data.budgetRange) : '',
            timeline: data.timeline ? String(data.timeline) : '',
            briefSummary: String(data.briefSummary || ''),
            source: data.source ? String(data.source) : '',
            status: String(data.status || 'new'),
            internalNotes: data.internalNotes ? String(data.internalNotes) : '',
          };
        })
      );
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, 'leads');
    } finally {
      setLoadingLeads(false);
    }
  };

  function queryLimitLeads() {
    return query(collection(db, 'leads'), limit(50));
  }

  const loadMediaLibrary = async () => {
    try {
      const snap = await getDocs(query(collection(db, 'mediaLibrary'), limit(60)));
      setMediaAssets(
        snap.docs.map((d) => {
          const data = d.data();
          return {
            id: d.id,
            slug: String(data.slug || d.id),
            filename: String(data.filename || d.id),
            url: String(data.url || ''),
            altVi: String(data.altVi || ''),
            altEn: String(data.altEn || ''),
            title: String(data.title || ''),
            caption: data.caption ? String(data.caption) : undefined,
            width: Number(data.width || 0),
            height: Number(data.height || 0),
            sizeKb: Number(data.sizeKb || 0),
            format: String(data.format || 'webp'),
            category: (data.category as MediaAssetItem['category']) || 'portfolio',
          };
        })
      );
    } catch {
      // ignore if collection is empty
    }
  };

  const loadPitchDecks = async () => {
    try {
      const snap = await getDocs(query(collection(db, 'pitchDecks'), limit(40)));
      setPitchDecks(
        snap.docs.map((d) => {
          const data = d.data();
          return {
            id: d.id,
            slug: String(data.slug || d.id),
            title: String(data.title || 'Untitled Deck'),
            clientName: String(data.clientName || ''),
            viewCount: Number(data.viewCount || 0),
            status: String(data.status || 'active'),
            slideCount: Array.isArray(data.slides) ? data.slides.length : 0,
          };
        })
      );
    } catch {
      // ignore if empty
    }
  };

  const handleCreatePitchDeck = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanSlug = deckSlug
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9-]+/g, '-')
      .replace(/^-+|-+$/g, '');
    if (!cleanSlug || !deckTitle.trim() || !deckClient.trim() || deckPasscode.trim().length < 4) {
      notify(t('Vui lòng nhập đủ Slug, Tiêu đề, Khách hàng và mật khẩu ≥ 4 ký tự.', 'Provide slug, title, client, and passcode ≥ 4 chars.'));
      return;
    }
    try {
      const passcodeHash = await sha256Hex(deckPasscode);
      const slides = [
        {
          title: deckTitle.trim().slice(0, 120),
          subtitle: `Prepared for ${deckClient.trim().slice(0, 80)}`,
          body: (deckSummary.trim() || 'Đề xuất định hướng sáng tạo và hệ nhận diện thương hiệu bởi DOCMAC Design.').slice(0, 600),
          ...(deckSlideImg.trim() ? { imageUrl: deckSlideImg.trim().slice(0, 500) } : {}),
        },
        {
          title: '02. Strategic Execution & Roadmap',
          subtitle: 'DOCMAC 6-Step Process',
          body: 'Khám phá → Nghiên cứu → Định hướng → Sáng tạo → Tinh chỉnh → Bàn giao toàn diện.',
        },
      ];
      await setDoc(doc(db, 'pitchDecks', cleanSlug), {
        slug: cleanSlug,
        title: deckTitle.trim().slice(0, 160),
        clientName: deckClient.trim().slice(0, 120),
        passcodeHash,
        summary: deckSummary.trim().slice(0, 600),
        slides,
        viewCount: 0,
        status: 'active',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      setDeckSlug('');
      setDeckTitle('');
      setDeckClient('');
      setDeckPasscode('');
      setDeckSummary('');
      setDeckSlideImg('');
      await loadPitchDecks();
      notify(t(`Đã tạo Pitch Deck bảo mật: /deck/${cleanSlug}`, `Created protected Pitch Deck: /deck/${cleanSlug}`));
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, `pitchDecks/${cleanSlug}`);
    }
  };

  const handleDeletePitchDeck = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'pitchDecks', id));
      setPitchDecks((prev) => prev.filter((item) => item.id !== id));
      notify(t('Đã xóa Pitch Deck.', 'Deleted Pitch Deck.'));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `pitchDecks/${id}`);
    }
  };

  useEffect(() => {
    if (authReady && isAdmin) {
      loadLeads();
      loadMediaLibrary();
      loadPitchDecks();
    }
  }, [authReady, isAdmin]);

  const updateLeadStatus = async (leadId: string, nextStatus: string, notes: string) => {
    try {
      await updateDoc(doc(db, 'leads', leadId), {
        status: nextStatus,
        internalNotes: notes.slice(0, 2000),
        updatedAt: serverTimestamp(),
      });
      setLeads((prev) =>
        prev.map((l) => (l.id === leadId ? { ...l, status: nextStatus, internalNotes: notes } : l))
      );
      notify(t('Đã cập nhật trạng thái Lead trên Firestore.', 'Lead status updated in Firestore.'));
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `leads/${leadId}`);
    }
  };

  const exportLeadsCsv = () => {
    const header = ['Lead ID', 'Client Name', 'Company', 'Email', 'Phone', 'Services', 'Budget', 'Status', 'Brief'];
    const rows = leads.map((l) => [
      l.id,
      l.clientName,
      l.company || '',
      l.email,
      l.phone || '',
      (l.services || []).join(' | '),
      l.budgetRange || '',
      l.status,
      l.briefSummary.replace(/\n/g, ' '),
    ]);
    const csv = [header, ...rows]
      .map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(','))
      .join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `docmac-crm-leads-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleSaveSiteSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await setDoc(doc(db, 'siteSettings', 'main'), {
        heroHeadlineEn: cmsForm.heroHeadlineEn.slice(0, 160),
        heroHeadlineVi: cmsForm.heroHeadlineVi.slice(0, 160),
        heroSublineEn: cmsForm.heroSublineEn.slice(0, 240),
        heroSublineVi: cmsForm.heroSublineVi.slice(0, 240),
        manifestoTitleEn: cmsForm.manifestoTitleEn.slice(0, 160),
        manifestoTitleVi: cmsForm.manifestoTitleVi.slice(0, 160),
        accentCrimson: /^#[0-9A-Fa-f]{6}$/.test(cmsForm.accentCrimson) ? cmsForm.accentCrimson : '#A00000',
        contactEmail: cmsForm.contactEmail.slice(0, 120),
        contactPhone: cmsForm.contactPhone.slice(0, 80),
        studioAddressVi: cmsForm.studioAddressVi.slice(0, 240),
        studioAddressEn: cmsForm.studioAddressEn.slice(0, 240),
        showNumbersSection: Boolean(cmsForm.showNumbersSection),
        showVirtualGallery: Boolean(cmsForm.showVirtualGallery),
        showAiConcierge: Boolean(cmsForm.showAiConcierge),
        updatedAt: serverTimestamp(),
      });
      await refreshCmsData();
      notify(t('Đã xuất bản cấu hình thương hiệu & trang chủ.', 'Published site settings to Firestore.'));
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, 'siteSettings/main');
    }
  };

  const handleSeedCatalog = async () => {
    try {
      for (const proj of INITIAL_PROJECTS) {
        await setDoc(doc(db, 'projects', proj.id), {
          slug: proj.slug,
          titleVi: proj.titleVi,
          titleEn: proj.titleEn,
          clientName: proj.clientName,
          category: proj.category,
          industry: proj.industry,
          style: proj.style,
          year: proj.year,
          summaryVi: proj.summaryVi,
          summaryEn: proj.summaryEn,
          challengeVi: proj.challengeVi,
          challengeEn: proj.challengeEn,
          conceptVi: proj.conceptVi,
          conceptEn: proj.conceptEn,
          coverImage: proj.coverImage.slice(0, 500),
          ...(proj.coverAltVi ? { coverAltVi: proj.coverAltVi.slice(0, 200) } : {}),
          ...(proj.coverAltEn ? { coverAltEn: proj.coverAltEn.slice(0, 200) } : {}),
          ...(proj.coverTitle ? { coverTitle: proj.coverTitle.slice(0, 160) } : {}),
          isSampleVisual: proj.isSampleVisual,
          status: proj.status,
          featured: proj.featured,
          orderIndex: proj.orderIndex,
          updatedAt: serverTimestamp(),
        });
      }
      for (const art of INITIAL_ART_LIBRARY) {
        await setDoc(doc(db, 'artLibrary', art.id), {
          slug: art.slug,
          titleVi: art.titleVi,
          titleEn: art.titleEn,
          category: art.category,
          period: art.period,
          region: art.region,
          medium: art.medium,
          descriptionVi: art.descriptionVi,
          descriptionEn: art.descriptionEn,
          symbolismVi: art.symbolismVi,
          symbolismEn: art.symbolismEn,
          contemporaryAppVi: art.contemporaryAppVi,
          contemporaryAppEn: art.contemporaryAppEn,
          imageUrl: art.imageUrl,
          copyrightNote: art.copyrightNote,
          updatedAt: serverTimestamp(),
        });
      }
      for (const post of INITIAL_JOURNAL) {
        await setDoc(doc(db, 'journalPosts', post.id), {
          slug: post.slug,
          titleVi: post.titleVi,
          titleEn: post.titleEn,
          category: post.category,
          excerptVi: post.excerptVi,
          excerptEn: post.excerptEn,
          bodyVi: post.bodyVi,
          bodyEn: post.bodyEn,
          author: post.author,
          readTimeMinutes: post.readTimeMinutes,
          coverImage: post.coverImage,
          status: post.status,
          publishedAt: serverTimestamp(),
        });
      }
      await refreshCmsData();
      notify(t('Đã đồng bộ toàn bộ dữ liệu mẫu Độc Mác lên Firestore.', 'Synchronized initial DOCMAC catalog to Firestore.'));
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, 'projects');
    }
  };

  const handleAddProject = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanSlug = newProjSlug
      .toLowerCase()
      .replace(/[^a-z0-9-]+/g, '-')
      .replace(/^-|-$/g, '');
    if (!cleanSlug || !newProjTitleVi.trim() || !newProjTitleEn.trim()) return;
    try {
      await setDoc(doc(db, 'projects', cleanSlug), {
        slug: cleanSlug,
        titleVi: newProjTitleVi.trim().slice(0, 160),
        titleEn: newProjTitleEn.trim().slice(0, 160),
        clientName: newProjTitleEn.trim().slice(0, 120),
        category: newProjCategory,
        industry: 'Creative Commission',
        style: 'Heritage',
        year: newProjYear.slice(0, 16),
        summaryVi: newProjSummaryVi.trim().slice(0, 600),
        summaryEn: newProjSummaryVi.trim().slice(0, 600),
        challengeVi: newProjSummaryVi.trim().slice(0, 1200),
        challengeEn: newProjSummaryVi.trim().slice(0, 1200),
        conceptVi: newProjSummaryVi.trim().slice(0, 1200),
        conceptEn: newProjSummaryVi.trim().slice(0, 1200),
        coverImage: newProjCover.trim().slice(0, 500),
        coverAltVi: (newProjAltVi || newProjTitleVi).trim().slice(0, 200),
        coverAltEn: (newProjAltEn || newProjTitleEn).trim().slice(0, 200),
        coverTitle: (newProjCoverTitle || newProjTitleVi).trim().slice(0, 160),
        coverWidth: newProjCoverWidth,
        coverHeight: newProjCoverHeight,
        isSampleVisual: false,
        status: 'published',
        featured: true,
        orderIndex: projects.length + 1,
        updatedAt: serverTimestamp(),
      });
      setNewProjSlug('');
      setNewProjTitleVi('');
      setNewProjTitleEn('');
      setNewProjSummaryVi('');
      setNewProjAltVi('');
      setNewProjAltEn('');
      setNewProjCoverTitle('');
      setNewProjCoverWidth(undefined);
      setNewProjCoverHeight(undefined);
      await refreshCmsData();
      notify(t('Đã xuất bản dự án mới lên Portfolio.', 'New project published to Portfolio.'));
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, `projects/${cleanSlug}`);
    }
  };

  const handleSeedClientLogos = async () => {
    try {
      for (const logo of INITIAL_CLIENT_LOGOS) {
        await setDoc(doc(db, 'clientLogos', logo.id), {
          name: logo.name,
          monogram: logo.monogram,
          sector: logo.sector,
          altText: logo.altText,
          orderIndex: logo.orderIndex,
          active: logo.active,
          updatedAt: serverTimestamp(),
        });
      }
      await refreshCmsData();
      notify(t('Đã đồng bộ danh sách logo khách hàng mẫu lên Firestore.', 'Seeded verified client logos to Firestore.'));
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, 'clientLogos');
    }
  };

  const handleAddClientLogo = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!logoName.trim()) return;
    const id = logoName
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '')
      .slice(0, 60) || `client-${Date.now()}`;
    const mono = (logoMonogram.trim() || logoName.trim().slice(0, 2)).toUpperCase().slice(0, 6);
    try {
      await setDoc(doc(db, 'clientLogos', id), {
        name: logoName.trim().slice(0, 120),
        monogram: mono,
        sector: logoSector.trim().slice(0, 80),
        logoUrl: logoUrl.trim().slice(0, 500) || undefined,
        altText: (logoAlt.trim() || `Logo ${logoName.trim()}`).slice(0, 200),
        orderIndex: clientLogos.length + 1,
        active: true,
        updatedAt: serverTimestamp(),
      });
      setLogoName('');
      setLogoMonogram('');
      setLogoUrl('');
      setLogoAlt('');
      await refreshCmsData();
      notify(t('Đã thêm logo khách hàng vào marquee trang chủ.', 'Added client logo to homepage marquee.'));
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, `clientLogos/${id}`);
    }
  };

  const handleDeleteClientLogo = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'clientLogos', id));
      await refreshCmsData();
      notify(t('Đã xóa logo khách hàng.', 'Deleted client logo.'));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `clientLogos/${id}`);
    }
  };

  const handleDeleteProject = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'projects', id));
      await refreshCmsData();
      notify(t('Đã xóa dự án khỏi Firestore.', 'Project deleted from Firestore.'));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `projects/${id}`);
    }
  };

  const handlePublishJournal = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanSlug = postSlug
      .toLowerCase()
      .replace(/[^a-z0-9-]+/g, '-')
      .replace(/^-|-$/g, '');
    if (!cleanSlug || !postTitleVi.trim() || !postTitleEn.trim()) return;
    try {
      await setDoc(doc(db, 'journalPosts', cleanSlug), {
        slug: cleanSlug,
        titleVi: postTitleVi.trim().slice(0, 180),
        titleEn: postTitleEn.trim().slice(0, 180),
        category: postCategory,
        excerptVi: postBodyVi.trim().slice(0, 220),
        excerptEn: postBodyVi.trim().slice(0, 220),
        bodyVi: postBodyVi.trim().slice(0, 6000),
        bodyEn: postBodyVi.trim().slice(0, 6000),
        author: user?.displayName || 'DOCMAC Editorial Desk',
        readTimeMinutes: 4,
        coverImage: STUDIO_VISUALS.heroAtelier,
        status: 'published',
        publishedAt: serverTimestamp(),
      });
      setPostSlug('');
      setPostTitleVi('');
      setPostTitleEn('');
      setPostBodyVi('');
      await refreshCmsData();
      notify(t('Đã xuất bản bài viết mới lên Tạp chí.', 'Published new Journal article.'));
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, `journalPosts/${cleanSlug}`);
    }
  };

  const handleAssignClientProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!cpUid.trim() || !cpTitle.trim()) return;
    const id = `cp-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    try {
      await setDoc(doc(db, 'clientProjects', id), {
        clientUid: cpUid.trim().slice(0, 128),
        clientName: 'DOCMAC Client',
        projectTitle: cpTitle.trim().slice(0, 160),
        serviceScope: cpScope.trim().slice(0, 240),
        currentPhase: cpPhase,
        progressPercent: Number(cpProgress),
        status: 'in-progress',
        milestones: [
          { title: '01. Discover', state: 'completed' },
          { title: '02. Research', state: 'active' },
          { title: '03. Define', state: 'pending' },
          { title: '04. Create', state: 'pending' },
          { title: '05. Refine', state: 'pending' },
          { title: '06. Deliver', state: 'pending' },
        ],
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      setCpTitle('');
      notify(t('Đã cấp quyền dự án trên Client Portal.', 'Assigned new project to Client Portal.'));
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, `clientProjects/${id}`);
    }
  };

  if (!authReady) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-28 text-center text-xs font-mono-tech uppercase text-[#444444]">
        {t('Đang kiểm tra phân quyền quản trị...', 'Checking studio admin credentials...')}
      </div>
    );
  }

  if (!user) {
    return (
      <div className="max-w-xl mx-auto px-6 py-24">
        <div className="bg-white border border-[#111111]/15 p-10 text-center space-y-6">
          <p className="text-xs font-mono-tech uppercase tracking-[0.2em] text-[#A00000]">
            DOCMAC Administration
          </p>
          <h1 className="font-editorial text-3xl text-[#111111]">
            {t('Đăng nhập Quản trị CMS & CRM', 'Sign In to Admin CMS & CRM')}
          </h1>
          <p className="text-sm text-[#444444]">
            {t(
              'Khu vực dành riêng cho quản trị viên Độc Mác Design được xác thực qua Google Firebase Auth.',
              'Restricted to verified DOCMAC Design administrators via Firebase Auth.'
            )}
          </p>
          <button
            type="button"
            onClick={signInWithGoogle}
            className="w-full py-3.5 text-xs font-mono-tech uppercase tracking-[0.16em] text-white cursor-pointer"
            style={{ backgroundColor: 'var(--docmac-crimson)' }}
          >
            {t('Đăng nhập Quản trị (Google)', 'Admin Sign In with Google')}
          </button>
        </div>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="max-w-xl mx-auto px-6 py-24">
        <div className="bg-white border border-[#A00000]/30 p-10 text-center space-y-4">
          <p className="text-xs font-mono-tech uppercase tracking-[0.2em] text-[#A00000]">
            Access Restricted · RBAC Enforced
          </p>
          <h1 className="font-editorial text-3xl text-[#111111]">
            {t('Tài khoản chưa có quyền Admin CMS', 'Admin Role Required')}
          </h1>
          <p className="text-sm text-[#444444]">
            {t(
              `Tài khoản ${user.email} hiện thuộc nhóm Client. Vui lòng sử dụng Client Portal hoặc đăng nhập bằng tài khoản chủ sở hữu studio đã cấp quyền.`,
              `Account ${user.email} has standard client permissions. Use the Client Portal or sign in with the verified studio administrator account.`
            )}
          </p>
        </div>
      </div>
    );
  }

  const wonLeads = leads.filter((l) => l.status === 'won').length;
  const conversionRate = leads.length > 0 ? Math.round((wonLeads / leads.length) * 100) : 0;

  return (
    <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-12 lg:py-16 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#111111]/12">
        <div>
          <p className="text-xs font-mono-tech uppercase tracking-[0.2em] text-[#A00000]">
            DOCMAC Digital Studio · {isSuperAdmin ? 'Super Admin' : 'Admin'} CMS & CRM
          </p>
          <h1 className="font-editorial text-3xl sm:text-4xl text-[#111111] mt-1">
            {t('Trung tâm Quản trị Nội dung & Khách hàng', 'Studio Content & CRM Operations')}
          </h1>
        </div>
        <button
          type="button"
          onClick={handleSeedCatalog}
          className="inline-flex items-center gap-2 px-4 py-2.5 border border-[#111111]/20 bg-white text-xs font-mono-tech uppercase hover:border-[#A00000] cursor-pointer"
        >
          <UploadCloud className="w-4 h-4 text-[#A00000]" />
          {t('Đồng bộ Danh mục gốc lên Firestore', 'Sync Base Catalog to Firestore')}
        </button>
      </div>

      {statusBanner && (
        <div className="bg-[#111111] text-white px-5 py-3 text-xs font-mono-tech">
          {statusBanner}
        </div>
      )}

      {/* Navigation Tabs */}
      <div className="flex flex-wrap border border-[#111111]/15 bg-white text-xs font-mono-tech uppercase">
        {(
          [
            { id: 'crm', label: t(`01. CRM & Leads (${leads.length})`, `01. CRM & Leads (${leads.length})`) },
            { id: 'brand-cms', label: t('02. Thương hiệu & Trang chủ', '02. Brand & Homepage CMS') },
            { id: 'portfolio', label: t(`03. Portfolio (${projects.length})`, `03. Portfolio (${projects.length})`) },
            { id: 'editorial', label: t('04. Tạp chí', '04. Journal') },
            { id: 'portal', label: t('05. Client Portal', '05. Portal') },
            { id: 'media-seo', label: t(`06. Ảnh SEO (${mediaAssets.length})`, `06. SEO Media (${mediaAssets.length})`) },
            { id: 'client-logos', label: t(`07. Logo Khách hàng (${clientLogos.length})`, `07. Client Logos (${clientLogos.length})`) },
            { id: 'pitch-decks', label: t(`08. Pitch Decks (${pitchDecks.length})`, `08. Pitch Decks (${pitchDecks.length})`) },
          ] as Array<{ id: AdminTab; label: string }>
        ).map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setTab(item.id)}
            className={`px-5 py-3.5 border-r last:border-r-0 border-[#111111]/12 cursor-pointer transition-colors ${
              tab === item.id ? 'bg-[#111111] text-white' : 'text-[#444444] hover:bg-[#F5F2EB]'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* TAB 1: CRM & LEADS */}
      {tab === 'crm' && (
        <div className="space-y-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white border border-[#111111]/12 p-5">
              <p className="text-xs font-mono-tech uppercase text-[#444444]">{t('Tổng số Lead', 'Total Leads')}</p>
              <p className="font-mono-tech text-3xl mt-1">{leads.length}</p>
            </div>
            <div className="bg-white border border-[#111111]/12 p-5">
              <p className="text-xs font-mono-tech uppercase text-[#444444]">{t('Lead mới', 'New Inquiries')}</p>
              <p className="font-mono-tech text-3xl mt-1 text-[#A00000]">
                {leads.filter((l) => l.status === 'new').length}
              </p>
            </div>
            <div className="bg-white border border-[#111111]/12 p-5">
              <p className="text-xs font-mono-tech uppercase text-[#444444]">{t('Đã chốt (Won)', 'Won Projects')}</p>
              <p className="font-mono-tech text-3xl mt-1 text-[#596B60]">{wonLeads}</p>
            </div>
            <div className="bg-white border border-[#111111]/12 p-5">
              <p className="text-xs font-mono-tech uppercase text-[#444444]">{t('Tỷ lệ chuyển đổi', 'Conversion Rate')}</p>
              <p className="font-mono-tech text-3xl mt-1">{conversionRate}%</p>
            </div>
          </div>

          <div className="flex justify-end">
            <button
              type="button"
              onClick={exportLeadsCsv}
              disabled={leads.length === 0}
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#111111] text-white text-xs font-mono-tech uppercase cursor-pointer disabled:opacity-40"
            >
              <Download className="w-3.5 h-3.5" />
              {t('Xuất Danh sách CSV', 'Export CSV')}
            </button>
          </div>

          <div className="bg-white border border-[#111111]/12 overflow-x-auto">
            {loadingLeads ? (
              <p className="p-8 text-xs font-mono-tech text-[#444444]">Loading CRM records...</p>
            ) : leads.length === 0 ? (
              <p className="p-10 text-center text-sm text-[#444444]">
                {t('Chưa có hồ sơ khách hàng tiềm năng nào. Các biểu mẫu từ /start-a-project và /contact sẽ tự động đổ về đây.', 'No leads recorded yet. Submissions from /start-a-project and /contact appear here automatically.')}
              </p>
            ) : (
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-[#111111]/12 text-xs font-mono-tech uppercase text-[#444444]">
                    <th className="py-3.5 px-4">{t('Khách hàng', 'Client')}</th>
                    <th className="py-3.5 px-4">{t('Dịch vụ & Ngân sách', 'Scope & Budget')}</th>
                    <th className="py-3.5 px-4">{t('Tóm tắt Brief', 'Brief Summary')}</th>
                    <th className="py-3.5 px-4">{t('Pipeline', 'Stage')}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#111111]/10">
                  {leads.map((lead) => (
                    <tr key={lead.id} className="align-top">
                      <td className="py-4 px-4">
                        <p className="font-medium text-[#111111]">{lead.clientName}</p>
                        {lead.company && <p className="text-xs text-[#444444]">{lead.company}</p>}
                        <p className="text-xs font-mono-tech text-[#444444] mt-1">{lead.email}</p>
                        {lead.phone && <p className="text-xs font-mono-tech text-[#444444]">{lead.phone}</p>}
                      </td>
                      <td className="py-4 px-4 text-xs space-y-1">
                        <p className="font-medium">{(lead.services || []).join(', ') || 'General Inquiry'}</p>
                        <p className="text-[#444444]">{lead.budgetRange || '—'}</p>
                        <p className="font-mono-tech text-[#444444]">{lead.source}</p>
                      </td>
                      <td className="py-4 px-4 max-w-md text-xs text-[#444444] leading-relaxed">
                        {lead.briefSummary}
                      </td>
                      <td className="py-4 px-4">
                        <select
                          value={lead.status}
                          onChange={(e) => updateLeadStatus(lead.id, e.target.value, lead.internalNotes || '')}
                          className="border border-[#111111]/20 px-2.5 py-1.5 text-xs font-mono-tech bg-white"
                        >
                          {PIPELINE_STAGES.map((stage) => (
                            <option key={stage} value={stage}>
                              {stage}
                            </option>
                          ))}
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      )}

      {/* TAB 2: BRAND & HOMEPAGE CMS */}
      {tab === 'brand-cms' && (
        <form onSubmit={handleSaveSiteSettings} className="bg-white border border-[#111111]/12 p-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="space-y-2">
              <label className="block text-xs font-mono-tech uppercase text-[#444444]">Hero Headline (Tiếng Việt)</label>
              <input
                type="text"
                value={cmsForm.heroHeadlineVi}
                onChange={(e) => setCmsForm({ ...cmsForm, heroHeadlineVi: e.target.value })}
                className="w-full border border-[#111111]/18 px-3.5 py-2.5 text-sm"
              />
            </div>
            <div className="space-y-2">
              <label className="block text-xs font-mono-tech uppercase text-[#444444]">Hero Headline (English)</label>
              <input
                type="text"
                value={cmsForm.heroHeadlineEn}
                onChange={(e) => setCmsForm({ ...cmsForm, heroHeadlineEn: e.target.value })}
                className="w-full border border-[#111111]/18 px-3.5 py-2.5 text-sm"
              />
            </div>
            <div className="space-y-2">
              <label className="block text-xs font-mono-tech uppercase text-[#444444]">Manifesto Title (VI)</label>
              <input
                type="text"
                value={cmsForm.manifestoTitleVi}
                onChange={(e) => setCmsForm({ ...cmsForm, manifestoTitleVi: e.target.value })}
                className="w-full border border-[#111111]/18 px-3.5 py-2.5 text-sm"
              />
            </div>
            <div className="space-y-2">
              <label className="block text-xs font-mono-tech uppercase text-[#444444]">Manifesto Title (EN)</label>
              <input
                type="text"
                value={cmsForm.manifestoTitleEn}
                onChange={(e) => setCmsForm({ ...cmsForm, manifestoTitleEn: e.target.value })}
                className="w-full border border-[#111111]/18 px-3.5 py-2.5 text-sm"
              />
            </div>
            <div className="space-y-2">
              <label className="block text-xs font-mono-tech uppercase text-[#444444]">DOCMAC Accent Color (HEX)</label>
              <div className="flex items-center gap-3">
                <input
                  type="color"
                  value={cmsForm.accentCrimson}
                  onChange={(e) => setCmsForm({ ...cmsForm, accentCrimson: e.target.value })}
                  className="w-12 h-10 border border-[#111111]/20 cursor-pointer"
                />
                <input
                  type="text"
                  value={cmsForm.accentCrimson}
                  onChange={(e) => setCmsForm({ ...cmsForm, accentCrimson: e.target.value })}
                  className="border border-[#111111]/18 px-3 py-2 text-sm font-mono-tech"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="block text-xs font-mono-tech uppercase text-[#444444]">Official Contact Email</label>
              <input
                type="email"
                value={cmsForm.contactEmail}
                onChange={(e) => setCmsForm({ ...cmsForm, contactEmail: e.target.value })}
                className="w-full border border-[#111111]/18 px-3.5 py-2.5 text-sm"
              />
            </div>
          </div>

          <div className="pt-4 border-t border-[#111111]/10 flex flex-wrap gap-6 text-sm">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={cmsForm.showNumbersSection}
                onChange={(e) => setCmsForm({ ...cmsForm, showNumbersSection: e.target.checked })}
                className="accent-[#A00000]"
              />
              <span>{t('Hiển thị Section Studio Facts (2017 / HCMC)', 'Show Studio Facts Strip')}</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={cmsForm.showVirtualGallery}
                onChange={(e) => setCmsForm({ ...cmsForm, showVirtualGallery: e.target.checked })}
                className="accent-[#A00000]"
              />
              <span>{t('Bật Triển lãm Kỹ thuật số', 'Enable Virtual Gallery')}</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={cmsForm.showAiConcierge}
                onChange={(e) => setCmsForm({ ...cmsForm, showAiConcierge: e.target.checked })}
                className="accent-[#A00000]"
              />
              <span>{t('Bật Trợ lý AI MÁC', 'Enable MÁC AI Concierge')}</span>
            </label>
          </div>

          <button
            type="submit"
            className="inline-flex items-center gap-2 px-7 py-3 text-xs font-mono-tech uppercase text-white cursor-pointer"
            style={{ backgroundColor: 'var(--docmac-crimson)' }}
          >
            <Save className="w-4 h-4" />
            {t('Lưu & Xuất bản Cấu hình', 'Save & Publish Settings')}
          </button>
        </form>
      )}

      {/* TAB 3: PORTFOLIO MANAGER */}
      {tab === 'portfolio' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <form onSubmit={handleAddProject} className="lg:col-span-5 bg-white border border-[#111111]/12 p-7 space-y-4">
            <h2 className="font-editorial text-2xl text-[#111111] flex items-center gap-2">
              <Plus className="w-4 h-4 text-[#A00000]" />
              {t('Thêm Dự án Portfolio mới', 'Publish New Project')}
            </h2>
            <input
              type="text"
              required
              value={newProjSlug}
              onChange={(e) => setNewProjSlug(e.target.value)}
              placeholder="URL Slug (e.g. tra-sen-hue-2026)"
              className="w-full border border-[#111111]/18 px-3.5 py-2.5 text-sm font-mono-tech"
            />
            <input
              type="text"
              required
              value={newProjTitleVi}
              onChange={(e) => setNewProjTitleVi(e.target.value)}
              placeholder={t('Tên dự án (Tiếng Việt)', 'Project Title (Vietnamese)')}
              className="w-full border border-[#111111]/18 px-3.5 py-2.5 text-sm"
            />
            <input
              type="text"
              required
              value={newProjTitleEn}
              onChange={(e) => setNewProjTitleEn(e.target.value)}
              placeholder="Project Title (English)"
              className="w-full border border-[#111111]/18 px-3.5 py-2.5 text-sm"
            />
            <div className="grid grid-cols-2 gap-3">
              <input
                type="text"
                value={newProjCategory}
                onChange={(e) => setNewProjCategory(e.target.value)}
                className="border border-[#111111]/18 px-3.5 py-2.5 text-sm"
              />
              <input
                type="text"
                value={newProjYear}
                onChange={(e) => setNewProjYear(e.target.value)}
                className="border border-[#111111]/18 px-3.5 py-2.5 text-sm font-mono-tech"
              />
            </div>
            <div className="border border-[#111111]/12 p-4 bg-[#F5F2EB]/40 space-y-3">
              <p className="text-[11px] font-mono-tech uppercase tracking-[0.14em] text-[#A00000]">
                {t('Kéo thả ảnh bìa chuẩn SEO', 'Drag-and-Drop SEO Cover')}
              </p>
              <SeoImageUploader
                compact
                defaultCategory="portfolio"
                showGuide={false}
                onAssetReady={(asset) => {
                  setNewProjCover(asset.url);
                  setNewProjAltVi(asset.altVi);
                  setNewProjAltEn(asset.altEn);
                  setNewProjCoverTitle(asset.title);
                  setNewProjCoverWidth(asset.width);
                  setNewProjCoverHeight(asset.height);
                  loadMediaLibrary();
                  notify(t('Đã áp dụng ảnh & thông tin SEO vào dự án.', 'Applied image & SEO metadata to project form.'));
                }}
              />
            </div>
            <input
              type="text"
              value={newProjCover}
              onChange={(e) => setNewProjCover(e.target.value)}
              placeholder="Cover Image URL"
              className="w-full border border-[#111111]/18 px-3.5 py-2.5 text-xs font-mono-tech"
            />
            <input
              type="text"
              value={newProjAltVi}
              onChange={(e) => setNewProjAltVi(e.target.value)}
              placeholder={t('Alt Text SEO (Tiếng Việt)', 'SEO Alt Text (Vietnamese)')}
              className="w-full border border-[#111111]/18 px-3.5 py-2 text-xs"
            />
            <textarea
              rows={3}
              value={newProjSummaryVi}
              onChange={(e) => setNewProjSummaryVi(e.target.value)}
              placeholder={t('Tóm tắt dự án...', 'Project summary...')}
              className="w-full border border-[#111111]/18 px-3.5 py-2.5 text-sm"
            />
            <button
              type="submit"
              className="w-full py-3 text-xs font-mono-tech uppercase text-white cursor-pointer"
              style={{ backgroundColor: 'var(--docmac-crimson)' }}
            >
              {t('Xuất bản Dự án', 'Publish Project')}
            </button>
          </form>

          <div className="lg:col-span-7 bg-white border border-[#111111]/12 divide-y divide-[#111111]/10">
            {projects.map((p) => (
              <div key={p.id} className="p-5 flex items-center justify-between gap-4">
                <div>
                  <p className="font-editorial text-xl text-[#111111]">{p.titleVi}</p>
                  <p className="text-xs font-mono-tech text-[#444444]">
                    /{p.slug} · {p.category} · {p.year} · {p.status}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleDeleteProject(p.id)}
                  aria-label="Delete project"
                  className="p-2 text-[#444444] hover:text-[#A00000] cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: EDITORIAL JOURNAL */}
      {tab === 'editorial' && (
        <form onSubmit={handlePublishJournal} className="max-w-2xl bg-white border border-[#111111]/12 p-8 space-y-4">
          <h2 className="font-editorial text-2xl text-[#111111]">
            {t('Xuất bản Bài viết Tạp chí Mới', 'Publish New Journal Essay')}
          </h2>
          <input
            type="text"
            required
            value={postSlug}
            onChange={(e) => setPostSlug(e.target.value)}
            placeholder="article-slug"
            className="w-full border border-[#111111]/18 px-3.5 py-2.5 text-sm font-mono-tech"
          />
          <input
            type="text"
            required
            value={postTitleVi}
            onChange={(e) => setPostTitleVi(e.target.value)}
            placeholder={t('Tiêu đề bài viết (VI)', 'Title (Vietnamese)')}
            className="w-full border border-[#111111]/18 px-3.5 py-2.5 text-sm"
          />
          <input
            type="text"
            required
            value={postTitleEn}
            onChange={(e) => setPostTitleEn(e.target.value)}
            placeholder="Title (English)"
            className="w-full border border-[#111111]/18 px-3.5 py-2.5 text-sm"
          />
          <input
            type="text"
            value={postCategory}
            onChange={(e) => setPostCategory(e.target.value)}
            className="w-full border border-[#111111]/18 px-3.5 py-2.5 text-sm"
          />
          <textarea
            rows={6}
            required
            value={postBodyVi}
            onChange={(e) => setPostBodyVi(e.target.value)}
            placeholder={t('Nội dung bài viết...', 'Essay body...')}
            className="w-full border border-[#111111]/18 px-3.5 py-2.5 text-sm"
          />
          <button
            type="submit"
            className="px-7 py-3 text-xs font-mono-tech uppercase text-white cursor-pointer"
            style={{ backgroundColor: 'var(--docmac-crimson)' }}
          >
            {t('Xuất bản lên Tạp chí', 'Publish Article')}
          </button>
        </form>
      )}

      {/* TAB 5: CLIENT PORTAL ASSIGNMENT */}
      {tab === 'portal' && (
        <form onSubmit={handleAssignClientProject} className="max-w-2xl bg-white border border-[#111111]/12 p-8 space-y-4">
          <h2 className="font-editorial text-2xl text-[#111111]">
            {t('Khởi tạo Dự án cho Khách hàng trên Client Portal', 'Assign Client Portal Engagement')}
          </h2>
          <p className="text-xs text-[#444444]">
            {t('Nhập Firebase UID của khách hàng để phân quyền truy cập riêng tư dự án.', 'Provide the client Firebase UID to grant isolated portal access.')}
          </p>
          <input
            type="text"
            required
            value={cpUid}
            onChange={(e) => setCpUid(e.target.value)}
            placeholder={`Client UID (Your UID: ${user.uid})`}
            className="w-full border border-[#111111]/18 px-3.5 py-2.5 text-xs font-mono-tech"
          />
          <input
            type="text"
            required
            value={cpTitle}
            onChange={(e) => setCpTitle(e.target.value)}
            placeholder={t('Tên dự án khách hàng', 'Client Project Title')}
            className="w-full border border-[#111111]/18 px-3.5 py-2.5 text-sm"
          />
          <div className="grid grid-cols-2 gap-4">
            <input
              type="text"
              value={cpScope}
              onChange={(e) => setCpScope(e.target.value)}
              className="border border-[#111111]/18 px-3.5 py-2.5 text-sm"
            />
            <input
              type="text"
              value={cpPhase}
              onChange={(e) => setCpPhase(e.target.value)}
              className="border border-[#111111]/18 px-3.5 py-2.5 text-sm"
            />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-mono-tech text-[#444444]">Progress: {cpProgress}%</label>
            <input
              type="range"
              min={0}
              max={100}
              value={cpProgress}
              onChange={(e) => setCpProgress(Number(e.target.value))}
              className="w-full accent-[#A00000]"
            />
          </div>
          <button
            type="submit"
            className="px-7 py-3 text-xs font-mono-tech uppercase text-white cursor-pointer"
            style={{ backgroundColor: 'var(--docmac-crimson)' }}
          >
            {t('Cấp quyền Dự án', 'Create Portal Engagement')}
          </button>
        </form>
      )}

      {/* TAB 6: DRAG & DROP SEO MEDIA LIBRARY */}
      {tab === 'media-seo' && (
        <div className="space-y-8">
          <SeoImageUploader
            defaultCategory="portfolio"
            onAssetReady={() => {
              loadMediaLibrary();
              notify(t('Đã lưu hình ảnh chuẩn SEO vào Media Library.', 'Saved SEO media asset to library.'));
            }}
          />

          <div className="space-y-4">
            <h3 className="font-editorial text-2xl text-[#111111]">
              {t('Thư viện Metadata Ảnh Đã Lưu', 'Saved SEO Media Catalog')}
            </h3>
            {mediaAssets.length === 0 ? (
              <p className="bg-white border border-[#111111]/12 p-8 text-sm text-[#444444]">
                {t(
                  'Chưa có hình ảnh nào được lưu trong Media Library. Hãy kéo thả ảnh ở khung trên để tối ưu WebP và lưu metadata SEO.',
                  'No SEO media assets saved yet. Drop an image above to optimize and catalog it.'
                )}
              </p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {mediaAssets.map((item) => (
                  <div key={item.id} className="bg-white border border-[#111111]/12 p-4 space-y-3">
                    <div className="aspect-[16/10] bg-[#E7DFD2] overflow-hidden">
                      <img
                        src={item.url}
                        alt={item.altVi}
                        title={item.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="space-y-1 text-xs">
                      <p className="font-mono-tech text-[#111111] truncate">{item.filename}</p>
                      <p className="text-[#444444] line-clamp-2">{item.altVi}</p>
                      <p className="font-mono-tech text-[11px] text-[#596B60]">
                        {item.width}×{item.height}px · {item.sizeKb}KB · {item.category}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 7: CLIENT LOGOS MARQUEE MANAGER */}
      {tab === 'client-logos' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <form onSubmit={handleAddClientLogo} className="lg:col-span-5 bg-white border border-[#111111]/12 p-7 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-editorial text-2xl text-[#111111]">
                {t('Thêm Logo Khách hàng', 'Add Client Logo')}
              </h2>
              <button
                type="button"
                onClick={handleSeedClientLogos}
                className="text-[11px] font-mono-tech uppercase text-[#A00000] hover:underline cursor-pointer"
              >
                {t('Đồng bộ mẫu', 'Seed defaults')}
              </button>
            </div>
            <input
              type="text"
              required
              value={logoName}
              onChange={(e) => setLogoName(e.target.value)}
              placeholder={t('Tên thương hiệu (VD: Trầu Việt)', 'Brand name (e.g. Trau Viet)')}
              className="w-full border border-[#111111]/18 px-3.5 py-2.5 text-sm"
            />
            <div className="grid grid-cols-2 gap-3">
              <input
                type="text"
                value={logoMonogram}
                onChange={(e) => setLogoMonogram(e.target.value)}
                placeholder="Monogram (TV)"
                maxLength={6}
                className="border border-[#111111]/18 px-3.5 py-2.5 text-sm font-mono-tech uppercase"
              />
              <input
                type="text"
                value={logoSector}
                onChange={(e) => setLogoSector(e.target.value)}
                placeholder={t('Ngành hàng', 'Sector')}
                className="border border-[#111111]/18 px-3.5 py-2.5 text-sm"
              />
            </div>

            <div className="border border-[#111111]/12 p-4 bg-[#F5F2EB]/40 space-y-2">
              <p className="text-[11px] font-mono-tech uppercase text-[#A00000]">
                {t('Kéo thả file logo (SVG / PNG / WebP)', 'Drop Logo (SVG / PNG / WebP)')}
              </p>
              <SeoImageUploader
                compact
                defaultCategory="client-logo"
                showGuide={false}
                onAssetReady={(asset) => {
                  setLogoUrl(asset.url);
                  setLogoAlt(asset.altVi);
                  loadMediaLibrary();
                }}
              />
            </div>

            <input
              type="text"
              value={logoUrl}
              onChange={(e) => setLogoUrl(e.target.value)}
              placeholder={t('URL Logo (tùy chọn — bỏ trống sẽ hiện wordmark)', 'Logo URL (optional — wordmark fallback)')}
              className="w-full border border-[#111111]/18 px-3.5 py-2 text-xs font-mono-tech"
            />
            <input
              type="text"
              value={logoAlt}
              onChange={(e) => setLogoAlt(e.target.value)}
              placeholder={t('Alt Text SEO cho logo', 'SEO alt text for logo')}
              className="w-full border border-[#111111]/18 px-3.5 py-2 text-xs"
            />
            <button
              type="submit"
              className="w-full py-3 text-xs font-mono-tech uppercase text-white cursor-pointer"
              style={{ backgroundColor: 'var(--docmac-crimson)' }}
            >
              {t('Lưu Logo vào Marquee', 'Save Logo to Marquee')}
            </button>
          </form>

          <div className="lg:col-span-7 bg-white border border-[#111111]/12 divide-y divide-[#111111]/10">
            {clientLogos.map((logo) => (
              <div key={logo.id} className="p-4 flex items-center justify-between gap-4">
                <div className="flex items-center gap-4 min-w-0">
                  {logo.logoUrl ? (
                    <img
                      src={logo.logoUrl}
                      alt={logo.altText}
                      className="h-9 w-20 object-contain grayscale border border-[#111111]/10 p-1 bg-white"
                    />
                  ) : (
                    <span className="w-10 h-10 border border-[#111111]/20 flex items-center justify-center font-mono-tech text-xs text-[#111111] shrink-0">
                      {logo.monogram}
                    </span>
                  )}
                  <div className="min-w-0">
                    <p className="font-editorial text-lg text-[#111111] truncate">{logo.name}</p>
                    <p className="text-xs font-mono-tech text-[#444444] truncate">
                      {logo.sector} · {logo.logoUrl ? 'Image Logo' : 'Typographic Wordmark'}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleDeleteClientLogo(logo.id)}
                  aria-label={`Delete ${logo.name}`}
                  className="p-2 text-[#444444] hover:text-[#A00000] cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 8: PROTECTED CLIENT PITCH DECKS */}
      {tab === 'pitch-decks' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <form onSubmit={handleCreatePitchDeck} className="lg:col-span-5 bg-white border border-[#111111]/12 p-6 space-y-3.5">
            <h2 className="font-editorial text-2xl text-[#111111] flex items-center gap-2">
              <Lock className="w-5 h-5 text-[#A00000]" />
              {t('Tạo Pitch Deck Bảo mật', 'Create Protected Pitch Deck')}
            </h2>
            <p className="text-xs text-[#444444]">
              {t(
                'Mật khẩu được mã hóa SHA-256 trước khi lưu lên Firestore. Không lưu dạng văn bản thuần.',
                'Passcodes are SHA-256 hashed client-side before saving. Plaintext is never stored.'
              )}
            </p>
            <input
              type="text"
              required
              value={deckSlug}
              onChange={(e) => setDeckSlug(e.target.value)}
              placeholder="Slug (e.g. proposal-acme-2026)"
              className="w-full border border-[#111111]/18 px-3 py-2 text-sm font-mono-tech"
            />
            <input
              type="text"
              required
              value={deckTitle}
              onChange={(e) => setDeckTitle(e.target.value)}
              placeholder={t('Tiêu đề bản trình bày *', 'Deck title *')}
              className="w-full border border-[#111111]/18 px-3 py-2 text-sm"
            />
            <input
              type="text"
              required
              value={deckClient}
              onChange={(e) => setDeckClient(e.target.value)}
              placeholder={t('Tên khách hàng *', 'Client name *')}
              className="w-full border border-[#111111]/18 px-3 py-2 text-sm"
            />
            <input
              type="password"
              required
              value={deckPasscode}
              onChange={(e) => setDeckPasscode(e.target.value)}
              placeholder={t('Mật khẩu truy cập (≥ 4 ký tự) *', 'Access passcode (≥ 4 chars) *')}
              className="w-full border border-[#111111]/18 px-3 py-2 text-sm font-mono-tech"
            />
            <input
              type="url"
              value={deckSlideImg}
              onChange={(e) => setDeckSlideImg(e.target.value)}
              placeholder={t('URL ảnh slide mở đầu (tùy chọn)', 'Cover slide image URL (optional)')}
              className="w-full border border-[#111111]/18 px-3 py-2 text-xs font-mono-tech"
            />
            <textarea
              rows={3}
              value={deckSummary}
              onChange={(e) => setDeckSummary(e.target.value)}
              placeholder={t('Tóm tắt định hướng trình bày...', 'Executive summary...')}
              className="w-full border border-[#111111]/18 px-3 py-2 text-sm"
            />
            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 py-3 text-xs font-mono-tech uppercase text-white cursor-pointer"
              style={{ backgroundColor: 'var(--docmac-crimson)' }}
            >
              <Plus className="w-4 h-4" />
              {t('Tạo & Xuất link /deck/...', 'Create Protected Link')}
            </button>
          </form>

          <div className="lg:col-span-7 bg-white border border-[#111111]/12 divide-y divide-[#111111]/10">
            <div className="p-4 flex items-center justify-between gap-4 bg-[#F5F2EB]/60">
              <div>
                <p className="font-editorial text-lg text-[#111111]">DOCMAC Executive Credential Deck (Demo)</p>
                <p className="text-xs font-mono-tech text-[#444444]">/deck/docmac-vip-demo · Passcode: 2026</p>
              </div>
              <a
                href="/deck/docmac-vip-demo"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 px-3 py-1.5 border border-[#111111]/20 text-[11px] font-mono-tech uppercase hover:border-[#A00000]"
              >
                {t('Mở thử', 'Preview')} <ExternalLink className="w-3 h-3" />
              </a>
            </div>
            {pitchDecks.length === 0 ? (
              <p className="p-6 text-xs text-[#444444]">
                {t('Chưa có Pitch Deck riêng nào. Hãy tạo bản đầu tiên bên trái.', 'No custom pitch decks yet. Create one using the form.')}
              </p>
            ) : (
              pitchDecks.map((deck) => {
                const shareUrl = `${window.location.origin}/deck/${deck.slug}`;
                return (
                  <div key={deck.id} className="p-4 flex flex-wrap items-center justify-between gap-4">
                    <div className="min-w-0">
                      <p className="font-editorial text-lg text-[#111111] truncate">{deck.title}</p>
                      <p className="text-xs font-mono-tech text-[#444444]">
                        {deck.clientName} · /deck/{deck.slug} · {deck.viewCount} views
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => {
                          navigator.clipboard?.writeText(shareUrl).catch(() => {});
                          notify(t(`Đã sao chép: ${shareUrl}`, `Copied: ${shareUrl}`));
                        }}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 border border-[#111111]/20 text-[11px] font-mono-tech uppercase cursor-pointer hover:border-[#A00000]"
                      >
                        <Copy className="w-3 h-3" />
                        Copy
                      </button>
                      <a
                        href={`/deck/${deck.slug}`}
                        target="_blank"
                        rel="noreferrer"
                        className="p-1.5 border border-[#111111]/20 hover:border-[#A00000]"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                      <button
                        type="button"
                        onClick={() => handleDeletePitchDeck(deck.id)}
                        aria-label={`Delete ${deck.title}`}
                        className="p-1.5 text-[#444444] hover:text-[#A00000] cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
}
