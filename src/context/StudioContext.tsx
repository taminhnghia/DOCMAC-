import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import {
  User,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
} from 'firebase/auth';
import {
  collection,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  where,
} from 'firebase/firestore';
import {
  auth,
  db,
  googleProvider,
  handleFirestoreError,
  OperationType,
  testFirestoreConnection,
  isBootstrappedAdminEmail,
  isSuperAdminEmail,
} from '../lib/firebase';
import {
  ArtLibraryEntry,
  ClientLogoItem,
  DEFAULT_SITE_SETTINGS,
  INITIAL_ART_LIBRARY,
  INITIAL_CLIENT_LOGOS,
  INITIAL_JOURNAL,
  INITIAL_PROJECTS,
  JournalArticle,
  Lang,
  ProjectItem,
  SiteSettingsData,
} from '../data/docmacData';

interface StudioContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (vi: string, en: string) => string;
  user: User | null;
  authReady: boolean;
  isAdmin: boolean;
  isSuperAdmin: boolean;
  firestoreConnected: boolean;
  signInWithGoogle: () => Promise<void>;
  signOutUser: () => Promise<void>;
  siteSettings: SiteSettingsData;
  projects: ProjectItem[];
  artLibrary: ArtLibraryEntry[];
  journalPosts: JournalArticle[];
  clientLogos: ClientLogoItem[];
  refreshCmsData: () => Promise<void>;
  submitLead: (payload: {
    clientName: string;
    company?: string;
    email: string;
    phone?: string;
    services?: string[];
    budgetRange?: string;
    timeline?: string;
    briefSummary: string;
    source: string;
  }) => Promise<string>;
  subscribeNewsletter: (email: string) => Promise<void>;
}

const StudioContext = createContext<StudioContextValue | null>(null);

function makeCleanId(prefix: string): string {
  const rand = Math.random().toString(36).slice(2, 8);
  return `${prefix}-${Date.now()}-${rand}`;
}

export function StudioProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => {
    try {
      const saved = localStorage.getItem('docmac_lang');
      if (saved === 'en' || saved === 'vi') return saved;
    } catch {
      // ignore storage errors
    }
    return 'vi';
  });

  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [isSuperAdmin, setIsSuperAdmin] = useState(false);
  const [firestoreConnected, setFirestoreConnected] = useState(true);

  const [siteSettings, setSiteSettings] = useState<SiteSettingsData>(DEFAULT_SITE_SETTINGS);
  const [projects, setProjects] = useState<ProjectItem[]>(INITIAL_PROJECTS);
  const [artLibrary, setArtLibrary] = useState<ArtLibraryEntry[]>(INITIAL_ART_LIBRARY);
  const [journalPosts, setJournalPosts] = useState<JournalArticle[]>(INITIAL_JOURNAL);
  const [clientLogos, setClientLogos] = useState<ClientLogoItem[]>(INITIAL_CLIENT_LOGOS);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    document.documentElement.lang = next;
    try {
      localStorage.setItem('docmac_lang', next);
    } catch {
      // ignore storage errors
    }
  }, []);

  const t = useCallback((vi: string, en: string) => (lang === 'vi' ? vi : en), [lang]);

  // Apply dynamic brand crimson CSS token from CMS
  useEffect(() => {
    if (siteSettings.accentCrimson && /^#[0-9A-Fa-f]{6}$/.test(siteSettings.accentCrimson)) {
      document.documentElement.style.setProperty('--docmac-crimson', siteSettings.accentCrimson);
    }
  }, [siteSettings.accentCrimson]);

  // Boot Firestore connectivity check
  useEffect(() => {
    testFirestoreConnection().then(setFirestoreConnected);
  }, []);

  // Auth listener + admin check + private user profile provisioning
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (firebaseUser) => {
      setUser(firebaseUser);
      if (firebaseUser) {
        const superAdmin =
          isSuperAdminEmail(firebaseUser.email) && firebaseUser.emailVerified;
        const isBootstrappedAdmin =
          isBootstrappedAdminEmail(firebaseUser.email) && firebaseUser.emailVerified;
        let hasAdminDoc = false;
        if (!isBootstrappedAdmin) {
          try {
            const adminSnap = await getDoc(doc(db, 'admins', firebaseUser.uid));
            hasAdminDoc = adminSnap.exists();
          } catch {
            hasAdminDoc = false;
          }
        }
        setIsSuperAdmin(superAdmin);
        setIsAdmin(isBootstrappedAdmin || hasAdminDoc);

        // Ensure user profile exists in /users/{uid} (strictly role: 'client')
        try {
          const userRef = doc(db, 'users', firebaseUser.uid);
          const snap = await getDoc(userRef);
          if (!snap.exists() && firebaseUser.emailVerified) {
            await setDoc(userRef, {
              uid: firebaseUser.uid,
              displayName: (firebaseUser.displayName || 'DOCMAC Guest').slice(0, 120),
              email: (firebaseUser.email || 'guest@docmac.design').slice(0, 160),
              company: '',
              role: 'client',
              createdAt: serverTimestamp(),
            });
          }
        } catch {
          // non-blocking profile sync
        }
      } else {
        setIsAdmin(false);
        setIsSuperAdmin(false);
      }
      setAuthReady(true);
    });
    return () => unsub();
  }, []);

  // Load CMS data from Firestore in parallel (cuts startup latency ~4-5x)
  const refreshCmsData = useCallback(async () => {
    const LEGACY_SAMPLE_SLUGS = new Set([
      'trau-viet-heritage',
      'dong-ho-cashew-packaging',
      'nong-farm-to-grill',
      'fenice-lagoon-spaces',
      'xom-cai-miami-coffee',
      'mikenco-pavet-retail',
    ]);

    const projQuery = isAdmin
      ? query(collection(db, 'projects'), limit(80))
      : query(collection(db, 'projects'), where('status', '==', 'published'), limit(80));
    const journalQuery = isAdmin
      ? query(collection(db, 'journalPosts'), limit(30))
      : query(collection(db, 'journalPosts'), where('status', '==', 'published'), limit(30));

    const [settingsRes, projRes, artRes, journalRes, logosRes] = await Promise.allSettled([
      getDoc(doc(db, 'siteSettings', 'main')),
      getDocs(projQuery),
      getDocs(query(collection(db, 'artLibrary'), limit(50))),
      getDocs(journalQuery),
      getDocs(query(collection(db, 'clientLogos'), limit(40))),
    ]);

    let anySuccess = false;

    if (settingsRes.status === 'fulfilled') {
      anySuccess = true;
      const settingsSnap = settingsRes.value;
      if (settingsSnap.exists()) {
        const data = settingsSnap.data();
        setSiteSettings((prev) => ({
          ...prev,
          heroHeadlineEn: typeof data.heroHeadlineEn === 'string' ? data.heroHeadlineEn : prev.heroHeadlineEn,
          heroHeadlineVi: typeof data.heroHeadlineVi === 'string' ? data.heroHeadlineVi : prev.heroHeadlineVi,
          heroSublineEn: typeof data.heroSublineEn === 'string' ? data.heroSublineEn : prev.heroSublineEn,
          heroSublineVi: typeof data.heroSublineVi === 'string' ? data.heroSublineVi : prev.heroSublineVi,
          manifestoTitleEn: typeof data.manifestoTitleEn === 'string' ? data.manifestoTitleEn : prev.manifestoTitleEn,
          manifestoTitleVi: typeof data.manifestoTitleVi === 'string' ? data.manifestoTitleVi : prev.manifestoTitleVi,
          accentCrimson: typeof data.accentCrimson === 'string' ? data.accentCrimson : prev.accentCrimson,
          contactEmail: typeof data.contactEmail === 'string' ? data.contactEmail : prev.contactEmail,
          contactPhone: typeof data.contactPhone === 'string' ? data.contactPhone : prev.contactPhone,
          studioAddressVi: typeof data.studioAddressVi === 'string' ? data.studioAddressVi : prev.studioAddressVi,
          studioAddressEn: typeof data.studioAddressEn === 'string' ? data.studioAddressEn : prev.studioAddressEn,
          showNumbersSection: typeof data.showNumbersSection === 'boolean' ? data.showNumbersSection : prev.showNumbersSection,
          showVirtualGallery: typeof data.showVirtualGallery === 'boolean' ? data.showVirtualGallery : prev.showVirtualGallery,
          showAiConcierge: typeof data.showAiConcierge === 'boolean' ? data.showAiConcierge : prev.showAiConcierge,
        }));
      }
    }

    if (projRes.status === 'fulfilled') {
      anySuccess = true;
      const projSnap = projRes.value;
      if (!projSnap.empty) {
        const mergedBySlug = new Map<string, ProjectItem>();
        for (const base of INITIAL_PROJECTS) {
          mergedBySlug.set(base.slug, base);
        }
        for (const d of projSnap.docs) {
          const data = d.data();
          const slug = String(data.slug || d.id);
          const isLegacySample =
            LEGACY_SAMPLE_SLUGS.has(slug) && data.isSampleVisual !== false;
          if (isLegacySample) continue;
          const fallback = INITIAL_PROJECTS.find((p) => p.slug === slug);
          const coverImage = String(data.coverImage || fallback?.coverImage || INITIAL_PROJECTS[0].coverImage);
          const useFallbackResponsive = !data.coverImage || data.coverImage === fallback?.coverImage;
          mergedBySlug.set(slug, {
            id: d.id,
            slug,
            titleVi: String(data.titleVi || fallback?.titleVi || ''),
            titleEn: String(data.titleEn || fallback?.titleEn || ''),
            clientName: String(data.clientName || fallback?.clientName || 'DOCMAC Studio'),
            category: String(data.category || fallback?.category || 'Branding'),
            industry: String(data.industry || fallback?.industry || 'Creative'),
            style: String(data.style || fallback?.style || 'Heritage'),
            year: String(data.year || fallback?.year || '2025'),
            summaryVi: String(data.summaryVi || fallback?.summaryVi || ''),
            summaryEn: String(data.summaryEn || fallback?.summaryEn || ''),
            challengeVi: String(data.challengeVi || fallback?.challengeVi || ''),
            challengeEn: String(data.challengeEn || fallback?.challengeEn || ''),
            conceptVi: String(data.conceptVi || fallback?.conceptVi || ''),
            conceptEn: String(data.conceptEn || fallback?.conceptEn || ''),
            deliverables: fallback?.deliverables || ['Brand Strategy', 'Visual Identity', 'Art Direction'],
            palette: fallback?.palette || ['#A00000', '#111111', '#F5F2EB', '#B49B70'],
            coverImage,
            thumbImage: useFallbackResponsive ? fallback?.thumbImage : undefined,
            coverSrcSet: useFallbackResponsive ? fallback?.coverSrcSet : undefined,
            galleryImages: fallback?.galleryImages,
            sourceUrl: fallback?.sourceUrl,
            coverAltVi: data.coverAltVi ? String(data.coverAltVi) : fallback?.coverAltVi,
            coverAltEn: data.coverAltEn ? String(data.coverAltEn) : fallback?.coverAltEn,
            coverTitle: data.coverTitle ? String(data.coverTitle) : fallback?.coverTitle,
            coverCaptionVi: data.coverCaptionVi ? String(data.coverCaptionVi) : fallback?.coverCaptionVi,
            coverCaptionEn: data.coverCaptionEn ? String(data.coverCaptionEn) : fallback?.coverCaptionEn,
            coverWidth: typeof data.coverWidth === 'number' ? data.coverWidth : fallback?.coverWidth,
            coverHeight: typeof data.coverHeight === 'number' ? data.coverHeight : fallback?.coverHeight,
            isSampleVisual: typeof data.isSampleVisual === 'boolean' ? data.isSampleVisual : false,
            status: data.status === 'draft' ? 'draft' : 'published',
            featured: typeof data.featured === 'boolean' ? data.featured : Boolean(fallback?.featured),
            orderIndex: typeof data.orderIndex === 'number' ? data.orderIndex : fallback?.orderIndex ?? 99,
          });
        }
        const mergedProjects = Array.from(mergedBySlug.values()).sort(
          (a, b) => a.orderIndex - b.orderIndex
        );
        setProjects(mergedProjects);
      }
    }

    if (artRes.status === 'fulfilled') {
      anySuccess = true;
      const artSnap = artRes.value;
      if (!artSnap.empty) {
        const mergedArt = new Map<string, ArtLibraryEntry>();
        for (const base of INITIAL_ART_LIBRARY) {
          mergedArt.set(base.slug, base);
        }
        artSnap.docs.forEach((d, idx) => {
          const data = d.data();
          const slug = String(data.slug || d.id);
          const fallback = INITIAL_ART_LIBRARY.find((a) => a.slug === slug);
          const rawDbUrl = typeof data.imageUrl === 'string' ? data.imageUrl.trim() : '';
          const isLegacyRemoteFallback =
            Boolean(fallback?.imageUrl?.startsWith('/src/assets/images/art_')) &&
            (!rawDbUrl || !rawDbUrl.startsWith('/src/assets/images/art_'));
          const imageUrl = isLegacyRemoteFallback
            ? fallback!.imageUrl
            : rawDbUrl || fallback?.imageUrl || INITIAL_ART_LIBRARY[0].imageUrl;

          mergedArt.set(slug, {
            id: d.id,
            slug,
            accessionNo: fallback?.accessionNo || `DM-ARC-${String(idx + 1).padStart(3, '0')}`,
            titleVi: String(data.titleVi || fallback?.titleVi || ''),
            titleEn: String(data.titleEn || fallback?.titleEn || ''),
            category: String(data.category || fallback?.category || 'Mỹ thuật Việt Nam'),
            period: String(data.period || fallback?.period || ''),
            region: String(data.region || fallback?.region || ''),
            medium: String(data.medium || fallback?.medium || ''),
            descriptionVi: String(data.descriptionVi || fallback?.descriptionVi || ''),
            descriptionEn: String(data.descriptionEn || fallback?.descriptionEn || ''),
            symbolismVi: String(data.symbolismVi || fallback?.symbolismVi || ''),
            symbolismEn: String(data.symbolismEn || fallback?.symbolismEn || ''),
            contemporaryAppVi: String(data.contemporaryAppVi || fallback?.contemporaryAppVi || ''),
            contemporaryAppEn: String(data.contemporaryAppEn || fallback?.contemporaryAppEn || ''),
            palette: fallback?.palette || ['#A00000', '#111111', '#E7DFD2', '#B49B70'],
            imageUrl,
            copyrightNote: String(data.copyrightNote || fallback?.copyrightNote || 'DOCMAC Art Library'),
          });
        });
        setArtLibrary(Array.from(mergedArt.values()));
      }
    }

    if (journalRes.status === 'fulfilled') {
      anySuccess = true;
      const journalSnap = journalRes.value;
      if (!journalSnap.empty) {
        const dbPosts: JournalArticle[] = journalSnap.docs.map((d) => {
          const data = d.data();
          return {
            id: d.id,
            slug: String(data.slug || d.id),
            titleVi: String(data.titleVi || ''),
            titleEn: String(data.titleEn || ''),
            category: String(data.category || 'Editorial'),
            excerptVi: String(data.excerptVi || ''),
            excerptEn: String(data.excerptEn || ''),
            bodyVi: String(data.bodyVi || ''),
            bodyEn: String(data.bodyEn || ''),
            author: String(data.author || 'DOCMAC Editorial Desk'),
            readTimeMinutes: typeof data.readTimeMinutes === 'number' ? data.readTimeMinutes : 4,
            dateLabel: '2026',
            coverImage: String(data.coverImage || INITIAL_JOURNAL[0].coverImage),
            status: data.status === 'draft' ? 'draft' : 'published',
          };
        });
        setJournalPosts(dbPosts);
      }
    }

    if (logosRes.status === 'fulfilled') {
      anySuccess = true;
      const logosSnap = logosRes.value;
      if (!logosSnap.empty) {
        const mergedLogos = new Map<string, ClientLogoItem>();
        for (const base of INITIAL_CLIENT_LOGOS) {
          mergedLogos.set(base.id, base);
        }
        logosSnap.docs.forEach((d, idx) => {
          const data = d.data();
          const fallback = INITIAL_CLIENT_LOGOS.find((item) => item.id === d.id);
          const dbLogoUrl = data.logoUrl ? String(data.logoUrl) : undefined;
          mergedLogos.set(d.id, {
            id: d.id,
            name: String(data.name || fallback?.name || ''),
            monogram: String(data.monogram || fallback?.monogram || 'DM').slice(0, 6),
            sector: String(data.sector || fallback?.sector || 'Client'),
            logoUrl: dbLogoUrl || fallback?.logoUrl,
            websiteUrl: data.websiteUrl ? String(data.websiteUrl) : fallback?.websiteUrl,
            altText: String(data.altText || fallback?.altText || `Logo ${data.name || 'Client'}`),
            orderIndex: typeof data.orderIndex === 'number' ? data.orderIndex : fallback?.orderIndex ?? idx + 100,
            active: typeof data.active === 'boolean' ? data.active : fallback?.active ?? true,
          });
        });
        const sorted = Array.from(mergedLogos.values()).sort((a, b) => a.orderIndex - b.orderIndex);
        setClientLogos(sorted);
      }
    }

    if (anySuccess) {
      setFirestoreConnected(true);
    }
  }, [isAdmin]);

  useEffect(() => {
    if (authReady) {
      refreshCmsData();
    }
  }, [authReady, refreshCmsData]);

  // Automatically retry connection & refresh CMS when network comes back online
  useEffect(() => {
    const handleOnline = () => {
      testFirestoreConnection().then((ok) => {
        setFirestoreConnected(ok);
        if (ok) {
          refreshCmsData();
        }
      });
    };
    const handleOffline = () => {
      setFirestoreConnected(false);
    };
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, [refreshCmsData]);

  const signInWithGoogle = useCallback(async () => {
    await signInWithPopup(auth, googleProvider);
  }, []);

  const signOutUser = useCallback(async () => {
    await signOut(auth);
  }, []);

  const submitLead = useCallback(
    async (payload: {
      clientName: string;
      company?: string;
      email: string;
      phone?: string;
      services?: string[];
      budgetRange?: string;
      timeline?: string;
      briefSummary: string;
      source: string;
    }): Promise<string> => {
      const leadId = makeCleanId('lead');
      const path = `leads/${leadId}`;
      try {
        await setDoc(doc(db, 'leads', leadId), {
          clientName: payload.clientName.trim().slice(0, 120),
          company: (payload.company || '').trim().slice(0, 140),
          email: payload.email.trim().slice(0, 160),
          phone: (payload.phone || '').trim().slice(0, 40),
          services: (payload.services || []).slice(0, 10).map((s) => String(s).slice(0, 80)),
          budgetRange: (payload.budgetRange || '').trim().slice(0, 80),
          timeline: (payload.timeline || '').trim().slice(0, 80),
          briefSummary: payload.briefSummary.trim().slice(0, 3000),
          source: payload.source.trim().slice(0, 80),
          status: 'new',
          consentGiven: true,
          internalNotes: '',
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
        return leadId;
      } catch (error) {
        handleFirestoreError(error, OperationType.CREATE, path);
      }
    },
    []
  );

  const subscribeNewsletter = useCallback(
    async (email: string) => {
      const subId = makeCleanId('sub');
      const path = `newsletterSubscribers/${subId}`;
      try {
        await setDoc(doc(db, 'newsletterSubscribers', subId), {
          email: email.trim().slice(0, 160),
          lang,
          createdAt: serverTimestamp(),
        });
      } catch (error) {
        handleFirestoreError(error, OperationType.CREATE, path);
      }
    },
    [lang]
  );

  return (
    <StudioContext.Provider
      value={{
        lang,
        setLang,
        t,
        user,
        authReady,
        isAdmin,
        isSuperAdmin,
        firestoreConnected,
        signInWithGoogle,
        signOutUser,
        siteSettings,
        projects,
        artLibrary,
        journalPosts,
        clientLogos,
        refreshCmsData,
        submitLead,
        subscribeNewsletter,
      }}
    >
      {children}
    </StudioContext.Provider>
  );
}

export function useStudio() {
  const ctx = useContext(StudioContext);
  if (!ctx) {
    throw new Error('useStudio must be used inside StudioProvider');
  }
  return ctx;
}
