import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, FileSignature, FolderKanban, LogOut, MapPin, MessageSquarePlus, Plus, Printer, ShieldCheck, X } from 'lucide-react';
import {
  collection,
  doc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import { useStudio } from '../context/StudioContext';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import { DocmacLogo } from '../components/DocmacLogo';
import { DOCMAC_REAL_PROJECTS } from '../data/docmacPortfolio';
import { sha256Hex } from './PitchDeckPage';

interface ClientProjectRecord {
  id: string;
  clientUid: string;
  clientEmail?: string;
  clientName?: string;
  projectTitle: string;
  serviceScope?: string;
  currentPhase?: string;
  progressPercent: number;
  status: 'discovery' | 'in-progress' | 'review' | 'approved' | 'completed';
  milestones?: Array<{ title: string; state: string }>;
}

interface FeedbackRecord {
  id: string;
  authorName: string;
  versionLabel?: string;
  actionType: 'comment' | 'revision-requested' | 'approved';
  message: string;
  pinX?: number;
  pinY?: number;
  boardUrl?: string;
}

interface MoodboardRecord {
  id: string;
  title: string;
  toolType: string;
  palette?: string[];
  typography?: string;
  notes?: string;
}

interface AgreementMilestone {
  label: string;
  percent: string;
  amount: string;
  state: string;
}

interface AgreementRecord {
  id: string;
  projectId: string;
  title: string;
  amountLabel: string;
  termsSummary: string;
  milestones: AgreementMilestone[];
  status: 'pending' | 'signed';
  signerName?: string;
  signatureHash?: string;
  signedAtLabel?: string;
}

export function ClientPortalPage() {
  const { t, user, authReady, isAdmin, isSuperAdmin, signInWithGoogle, signOutUser } = useStudio();

  const [projects, setProjects] = useState<ClientProjectRecord[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [feedbackList, setFeedbackList] = useState<FeedbackRecord[]>([]);
  const [agreements, setAgreements] = useState<AgreementRecord[]>([]);
  const [moodboards, setMoodboards] = useState<MoodboardRecord[]>([]);
  const [loading, setLoading] = useState(false);

  // Create self-service discovery workspace
  const [newTitle, setNewTitle] = useState('');
  const [newScope, setNewScope] = useState('Brand Identity & Packaging');
  const [creating, setCreating] = useState(false);

  // Feedback form + Pin-on-Mockup coordinates
  const [versionLabel, setVersionLabel] = useState('Concept V1.0');
  const [actionType, setActionType] = useState<'comment' | 'revision-requested' | 'approved'>('comment');
  const [feedbackMsg, setFeedbackMsg] = useState('');
  const [postingFeedback, setPostingFeedback] = useState(false);
  const [boardUrl, setBoardUrl] = useState(DOCMAC_REAL_PROJECTS[0]?.coverImage || '');
  const [draftPin, setDraftPin] = useState<{ x: number; y: number } | null>(null);
  const [activePinId, setActivePinId] = useState<string | null>(null);

  // Online Contract / Quote Sign-Off
  const [showNewAgreement, setShowNewAgreement] = useState(false);
  const [agrTitle, setAgrTitle] = useState('');
  const [agrAmount, setAgrAmount] = useState('68.000.000 VND');
  const [agrTerms, setAgrTerms] = useState(
    'Phạm vi bao gồm: Chiến lược định vị, Hệ thống Nhận diện thương hiệu, 02 phương án concept, 02 vòng tinh chỉnh và bàn giao đầy đủ file nguồn gốc (AI/PDF/SVG) cùng Brand Guidelines. Thanh toán theo 3 giai đoạn: 50% ký kết, 30% duyệt concept, 20% bàn giao.'
  );
  const [creatingAgr, setCreatingAgr] = useState(false);
  const [signingId, setSigningId] = useState<string | null>(null);
  const [signerNames, setSignerNames] = useState<Record<string, string>>({});
  const [signerConsents, setSignerConsents] = useState<Record<string, boolean>>({});
  const [agrError, setAgrError] = useState('');

  const loadClientWorkspace = async (uid: string) => {
    setLoading(true);
    try {
      const projQ = query(collection(db, 'clientProjects'), where('clientUid', '==', uid), limit(25));
      const projSnap = await getDocs(projQ);
      const list: ClientProjectRecord[] = projSnap.docs.map((d) => {
        const data = d.data();
        return {
          id: d.id,
          clientUid: String(data.clientUid),
          clientEmail: data.clientEmail ? String(data.clientEmail) : undefined,
          clientName: data.clientName ? String(data.clientName) : undefined,
          projectTitle: String(data.projectTitle || 'Untitled Project'),
          serviceScope: data.serviceScope ? String(data.serviceScope) : undefined,
          currentPhase: data.currentPhase ? String(data.currentPhase) : '01. Discover',
          progressPercent: Number(data.progressPercent || 10),
          status: (data.status as ClientProjectRecord['status']) || 'discovery',
          milestones: Array.isArray(data.milestones) ? data.milestones : [],
        };
      });
      setProjects(list);
      if (list.length > 0 && !selectedId) {
        setSelectedId(list[0].id);
      }

      const mbQ = query(collection(db, 'moodboards'), where('ownerUid', '==', uid), limit(25));
      const mbSnap = await getDocs(mbQ);
      setMoodboards(
        mbSnap.docs.map((d) => {
          const data = d.data();
          return {
            id: d.id,
            title: String(data.title || 'Moodboard'),
            toolType: String(data.toolType || 'moodboard'),
            palette: Array.isArray(data.palette) ? data.palette : [],
            typography: data.typography ? String(data.typography) : undefined,
            notes: data.notes ? String(data.notes) : undefined,
          };
        })
      );
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, 'clientProjects');
    } finally {
      setLoading(false);
    }
  };

  const loadFeedback = async (projectId: string) => {
    try {
      const fbSnap = await getDocs(
        query(collection(db, 'clientProjects', projectId, 'feedback'), limit(40))
      );
      setFeedbackList(
        fbSnap.docs.map((d) => {
          const data = d.data();
          return {
            id: d.id,
            authorName: String(data.authorName || 'Client'),
            versionLabel: data.versionLabel ? String(data.versionLabel) : undefined,
            actionType: (data.actionType as FeedbackRecord['actionType']) || 'comment',
            message: String(data.message || ''),
            pinX: typeof data.pinX === 'number' ? data.pinX : undefined,
            pinY: typeof data.pinY === 'number' ? data.pinY : undefined,
            boardUrl: data.boardUrl ? String(data.boardUrl) : undefined,
          };
        })
      );
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, `clientProjects/${projectId}/feedback`);
    }
  };

  const loadAgreements = async (projectId: string) => {
    try {
      const agrSnap = await getDocs(
        query(collection(db, 'clientProjects', projectId, 'agreements'), limit(20))
      );
      setAgreements(
        agrSnap.docs.map((d) => {
          const data = d.data();
          const ts = data.signedAt as { toDate?: () => Date } | undefined;
          const signedDate = ts && typeof ts.toDate === 'function' ? ts.toDate() : null;
          return {
            id: d.id,
            projectId: String(data.projectId || projectId),
            title: String(data.title || 'Báo giá & Hợp đồng dịch vụ'),
            amountLabel: String(data.amountLabel || ''),
            termsSummary: String(data.termsSummary || ''),
            milestones: Array.isArray(data.milestones)
              ? (data.milestones as AgreementMilestone[]).slice(0, 6)
              : [],
            status: data.status === 'signed' ? 'signed' : 'pending',
            signerName: data.signerName ? String(data.signerName) : undefined,
            signatureHash: data.signatureHash ? String(data.signatureHash) : undefined,
            signedAtLabel: signedDate ? signedDate.toLocaleString('vi-VN') : undefined,
          };
        })
      );
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, `clientProjects/${projectId}/agreements`);
    }
  };

  useEffect(() => {
    if (authReady && user) {
      loadClientWorkspace(user.uid);
    }
  }, [authReady, user]);

  useEffect(() => {
    if (authReady && user && selectedId) {
      loadFeedback(selectedId);
      loadAgreements(selectedId);
    }
  }, [authReady, user, selectedId]);

  const handleCreateDiscoveryWorkspace = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !newTitle.trim()) return;
    setCreating(true);
    const id = `cp-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    try {
      await setDoc(doc(db, 'clientProjects', id), {
        clientUid: user.uid,
        clientEmail: (user.email || '').slice(0, 160),
        clientName: (user.displayName || 'Client').slice(0, 120),
        projectTitle: newTitle.trim().slice(0, 160),
        serviceScope: newScope.trim().slice(0, 240),
        currentPhase: '01. Discover',
        progressPercent: 10,
        status: 'discovery',
        milestones: [
          { title: '01. Discover & Brief Alignment', state: 'active' },
          { title: '02. Cultural & Market Research', state: 'pending' },
          { title: '03. Creative Direction & Moodboard', state: 'pending' },
          { title: '04. Design Concept Presentation', state: 'pending' },
          { title: '05. Prototyping & Refinement', state: 'pending' },
          { title: '06. Final Artwork & Guidelines Handover', state: 'pending' },
        ],
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      setNewTitle('');
      await loadClientWorkspace(user.uid);
      setSelectedId(id);
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, `clientProjects/${id}`);
    } finally {
      setCreating(false);
    }
  };

  const handleSubmitFeedback = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !selectedId || feedbackMsg.trim().length < 2) return;
    setPostingFeedback(true);
    const fbId = `fb-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    try {
      const payload: Record<string, unknown> = {
        projectId: selectedId,
        authorUid: user.uid,
        authorName: (user.displayName || user.email || 'Client').slice(0, 120),
        versionLabel: versionLabel.trim().slice(0, 60),
        actionType,
        message: feedbackMsg.trim().slice(0, 2000),
        createdAt: serverTimestamp(),
      };
      if (draftPin) {
        payload.pinX = Math.round(draftPin.x * 10) / 10;
        payload.pinY = Math.round(draftPin.y * 10) / 10;
        if (boardUrl.trim()) {
          payload.boardUrl = boardUrl.trim().slice(0, 500);
        }
      }
      await setDoc(doc(db, 'clientProjects', selectedId, 'feedback', fbId), payload);

      if (actionType === 'approved') {
        await updateDoc(doc(db, 'clientProjects', selectedId), {
          status: 'approved',
          updatedAt: serverTimestamp(),
        });
        await loadClientWorkspace(user.uid);
      }

      setFeedbackMsg('');
      setDraftPin(null);
      await loadFeedback(selectedId);
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, `clientProjects/${selectedId}/feedback/${fbId}`);
    } finally {
      setPostingFeedback(false);
    }
  };

  const handleCreateAgreement = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !selectedId) return;
    const cleanTitle = agrTitle.trim();
    const cleanAmount = agrAmount.trim();
    const cleanTerms = agrTerms.trim();
    if (cleanTitle.length < 2 || cleanAmount.length < 1 || cleanTerms.length < 5) {
      setAgrError(t('Vui lòng điền đầy đủ tiêu đề, giá trị và điều khoản.', 'Please complete title, value, and terms.'));
      return;
    }
    setAgrError('');
    setCreatingAgr(true);
    const agrId = `agr-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    try {
      await setDoc(doc(db, 'clientProjects', selectedId, 'agreements', agrId), {
        projectId: selectedId,
        title: cleanTitle.slice(0, 160),
        amountLabel: cleanAmount.slice(0, 80),
        termsSummary: cleanTerms.slice(0, 2500),
        milestones: [
          { label: t('Đợt 1 · Ký kết & Khởi động', 'Phase 1 · Kick-off'), percent: '50%', amount: t('Tạm ứng 50%', '50% deposit'), state: 'pending' },
          { label: t('Đợt 2 · Trình bày Concept', 'Phase 2 · Concept Review'), percent: '30%', amount: t('Nghiệm thu concept', 'On concept approval'), state: 'pending' },
          { label: t('Đợt 3 · Bàn giao File gốc', 'Phase 3 · Final Handover'), percent: '20%', amount: t('Tất toán bàn giao', 'On final delivery'), state: 'pending' },
        ],
        status: 'pending',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      setAgrTitle('');
      setShowNewAgreement(false);
      await loadAgreements(selectedId);
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, `clientProjects/${selectedId}/agreements/${agrId}`);
    } finally {
      setCreatingAgr(false);
    }
  };

  const handleSignAgreement = async (agr: AgreementRecord) => {
    if (!user || !selectedId) return;
    const legalName = (signerNames[agr.id] || '').trim();
    const consented = Boolean(signerConsents[agr.id]);
    if (!consented || legalName.length < 2) {
      setAgrError(
        t(
          'Vui lòng tích đồng ý điều khoản và nhập họ tên đầy đủ trước khi ký xác nhận.',
          'Please confirm terms and type your full legal name to sign.'
        )
      );
      return;
    }
    setAgrError('');
    setSigningId(agr.id);
    try {
      const hashInput = `DOCMAC|${selectedId}|${agr.id}|${agr.title}|${agr.amountLabel}|${legalName}|${user.uid}|${Date.now()}`;
      const signatureHash = await sha256Hex(hashInput);
      await updateDoc(doc(db, 'clientProjects', selectedId, 'agreements', agr.id), {
        status: 'signed',
        signerName: legalName.slice(0, 120),
        signatureHash,
        signedAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      await loadAgreements(selectedId);
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `clientProjects/${selectedId}/agreements/${agr.id}`);
    } finally {
      setSigningId(null);
    }
  };

  if (!authReady) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-28 text-center text-xs font-mono-tech uppercase text-[#444444]">
        {t('Đang xác thực phiên làm việc...', 'Verifying studio session...')}
      </div>
    );
  }

  if (!user) {
    return (
      <div className="max-w-xl mx-auto px-6 py-24">
        <div className="bg-white border border-[#111111]/15 p-10 space-y-6 text-center">
          <div className="flex justify-center">
            <DocmacLogo surface="light" size="md" showWordmark />
          </div>
          <p className="text-xs font-mono-tech uppercase tracking-[0.2em] text-[#A00000]">
            DOCMAC Client Portal
          </p>
          <h1 className="font-editorial text-3xl sm:text-4xl text-[#111111]">
            {t('Đăng nhập Cổng Khách hàng', 'Sign In to Client Portal')}
          </h1>
          <p className="text-sm text-[#444444] leading-relaxed">
            {t(
              'Theo dõi tiến độ từng giai đoạn dự án, gửi phản hồi trực tiếp trên phiên bản thiết kế, phê duyệt phương án và quản lý Moodboard đã lưu. Mọi dữ liệu được phân quyền riêng tư theo tài khoản của bạn.',
              'Track live project milestones, leave versioned design feedback, approve concepts, and access saved moodboards. Data is strictly isolated per client account.'
            )}
          </p>
          <button
            type="button"
            onClick={signInWithGoogle}
            className="w-full py-3.5 text-xs font-mono-tech uppercase tracking-[0.16em] text-white cursor-pointer"
            style={{ backgroundColor: 'var(--docmac-crimson)' }}
          >
            {t('Đăng nhập với Google', 'Continue with Google Account')}
          </button>
        </div>
      </div>
    );
  }

  const activeProject = projects.find((p) => p.id === selectedId) || null;

  return (
    <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-14 lg:py-20 space-y-12">
      {/* Top Workspace Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-8 border-b border-[#111111]/12">
        <div className="space-y-2">
          <p className="text-xs font-mono-tech uppercase tracking-[0.2em] text-[#A00000]">
            DOCMAC Client Portal · {user.email}
          </p>
          <h1 className="font-editorial text-3xl sm:text-5xl text-[#111111]">
            {t('Xin chào,', 'Welcome,')} {user.displayName || 'Client'}
          </h1>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          {isAdmin && (
            <Link
              to="/admin"
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#111111] text-white text-xs font-mono-tech uppercase"
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              {isSuperAdmin ? 'Super Admin CMS' : 'Admin CMS'}
            </Link>
          )}
          <button
            type="button"
            onClick={signOutUser}
            className="inline-flex items-center gap-2 px-4 py-2.5 border border-[#111111]/20 text-xs font-mono-tech uppercase cursor-pointer hover:border-[#A00000]"
          >
            <LogOut className="w-3.5 h-3.5" />
            {t('Đăng xuất', 'Sign Out')}
          </button>
        </div>
      </div>

      {/* Main Portal Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left Sidebar: Projects & Saved Moodboards */}
        <div className="lg:col-span-4 space-y-8">
          <div className="bg-white border border-[#111111]/12 p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xs font-mono-tech uppercase tracking-[0.16em] text-[#444444] flex items-center gap-2">
                <FolderKanban className="w-4 h-4 text-[#A00000]" />
                {t('Dự án của bạn', 'Your Engagements')} ({projects.length})
              </h2>
            </div>

            {loading ? (
              <p className="text-xs text-[#444444]">{t('Đang tải dữ liệu...', 'Loading...')}</p>
            ) : projects.length === 0 ? (
              <p className="text-sm text-[#444444]">
                {t(
                  'Chưa có không gian dự án nào được kích hoạt. Bạn có thể khởi tạo không gian Discovery bên dưới.',
                  'No active workspace yet. Initialize a Discovery workspace below to begin collaborating.'
                )}
              </p>
            ) : (
              <div className="space-y-2">
                {projects.map((proj) => (
                  <button
                    key={proj.id}
                    type="button"
                    onClick={() => setSelectedId(proj.id)}
                    className={`w-full text-left p-4 border transition-colors cursor-pointer ${
                      proj.id === selectedId
                        ? 'bg-[#111111] text-white border-[#111111]'
                        : 'bg-[#F5F2EB]/60 border-[#111111]/12 hover:border-[#A00000]'
                    }`}
                  >
                    <p className="font-editorial text-lg leading-snug">{proj.projectTitle}</p>
                    <p className={`text-xs font-mono-tech mt-1 ${proj.id === selectedId ? 'text-white/70' : 'text-[#444444]'}`}>
                      {proj.status} · {proj.progressPercent}%
                    </p>
                  </button>
                ))}
              </div>
            )}

            {/* Self-service Discovery Workspace Creation */}
            <form onSubmit={handleCreateDiscoveryWorkspace} className="pt-4 border-t border-[#111111]/10 space-y-3">
              <p className="text-xs font-mono-tech uppercase text-[#444444]">
                {t('Khởi tạo Không gian Dự án mới', 'New Discovery Workspace')}
              </p>
              <input
                type="text"
                required
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder={t('Tên thương hiệu / dự án...', 'Brand or project name...')}
                className="w-full border border-[#111111]/18 px-3 py-2 text-sm focus:outline-none focus:border-[#A00000]"
              />
              <input
                type="text"
                value={newScope}
                onChange={(e) => setNewScope(e.target.value)}
                className="w-full border border-[#111111]/18 px-3 py-2 text-xs font-mono-tech focus:outline-none focus:border-[#A00000]"
              />
              <button
                type="submit"
                disabled={creating}
                className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 bg-[#111111] text-white text-xs font-mono-tech uppercase cursor-pointer hover:bg-[#A00000] transition-colors"
              >
                <Plus className="w-3.5 h-3.5" />
                {creating ? '...' : t('Tạo Không gian theo dõi', 'Create Workspace')}
              </button>
            </form>
          </div>

          {/* Saved Creative Lab Moodboards */}
          <div className="bg-white border border-[#111111]/12 p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xs font-mono-tech uppercase tracking-[0.16em] text-[#444444]">
                {t('Moodboard đã lưu', 'Saved Creative Studies')} ({moodboards.length})
              </h2>
              <Link to="/experience?tab=moodboard" className="text-xs font-mono-tech text-[#A00000] underline">
                + {t('Tạo mới', 'New')}
              </Link>
            </div>
            {moodboards.length === 0 ? (
              <p className="text-xs text-[#444444]">
                {t('Bạn chưa lưu Moodboard nào từ Creative Lab.', 'No saved moodboards from Creative Lab yet.')}
              </p>
            ) : (
              <ul className="space-y-3">
                {moodboards.map((mb) => (
                  <li key={mb.id} className="border border-[#111111]/10 p-3.5 space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-medium text-sm">{mb.title}</span>
                      <span className="text-[11px] font-mono-tech text-[#444444] uppercase">{mb.toolType}</span>
                    </div>
                    {mb.palette && mb.palette.length > 0 && (
                      <div className="flex gap-1">
                        {mb.palette.map((c) => (
                          <span key={c} className="w-4 h-4 border border-black/15" style={{ backgroundColor: c }} />
                        ))}
                      </div>
                    )}
                    {mb.notes && <p className="text-xs text-[#444444] line-clamp-2">{mb.notes}</p>}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {/* Right Detail Panel: Active Engagement Milestones + Feedback & Approvals */}
        <div className="lg:col-span-8 space-y-8">
          {activeProject ? (
            <>
              <div className="bg-white border border-[#111111]/12 p-8 space-y-6">
                <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-[#111111]/10 pb-5">
                  <div>
                    <p className="text-xs font-mono-tech uppercase text-[#A00000]">
                      {activeProject.serviceScope || 'Creative Engagement'}
                    </p>
                    <h2 className="font-editorial text-3xl text-[#111111] mt-1">
                      {activeProject.projectTitle}
                    </h2>
                  </div>
                  <div className="text-right">
                    <p className="text-xs font-mono-tech uppercase text-[#444444]">
                      {t('Trạng thái:', 'Status:')} <strong className="text-[#111111]">{activeProject.status}</strong>
                    </p>
                    <p className="text-xs font-mono-tech text-[#A00000] mt-1">
                      {activeProject.currentPhase} · {activeProject.progressPercent}%
                    </p>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="space-y-2">
                  <div className="h-2 w-full bg-[#E7DFD2]">
                    <div
                      className="h-full transition-all duration-300"
                      style={{
                        width: `${activeProject.progressPercent}%`,
                        backgroundColor: 'var(--docmac-crimson)',
                      }}
                    />
                  </div>
                </div>

                {/* Milestones */}
                {activeProject.milestones && activeProject.milestones.length > 0 && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                    {activeProject.milestones.map((m, idx) => (
                      <div key={idx} className="border border-[#111111]/10 p-3.5 flex items-center justify-between gap-3">
                        <span className="text-sm text-[#111111]">{m.title}</span>
                        <span className="text-[11px] font-mono-tech uppercase text-[#444444]">{m.state}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Interactive Pin-on-Mockup Feedback Board */}
              <div className="bg-white border border-[#111111]/12 p-6 sm:p-8 space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h3 className="font-editorial text-2xl text-[#111111] flex items-center gap-2">
                    <MessageSquarePlus className="w-5 h-5 text-[#A00000]" />
                    {t('Ghim Nhận xét trực tiếp & Phê duyệt', 'Pin-on-Mockup Feedback & Approval')}
                  </h3>
                  <span className="text-[11px] font-mono-tech uppercase text-[#444444] inline-flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-[#A00000]" />
                    {t('Chạm lên ảnh để đặt ghim tọa độ', 'Click mockup to place a pin')}
                  </span>
                </div>

                {/* Clickable Mockup Canvas */}
                <div className="space-y-2.5">
                  <div className="flex flex-col sm:flex-row gap-2">
                    <input
                      type="url"
                      value={boardUrl}
                      onChange={(e) => setBoardUrl(e.target.value)}
                      placeholder={t('URL ảnh mockup cần góp ý...', 'Mockup board image URL...')}
                      className="flex-1 border border-[#111111]/18 px-3 py-1.5 text-xs font-mono-tech focus:outline-none focus:border-[#A00000]"
                    />
                    {draftPin && (
                      <button
                        type="button"
                        onClick={() => setDraftPin(null)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 border border-[#A00000]/40 text-[#A00000] text-[11px] font-mono-tech uppercase cursor-pointer"
                      >
                        <X className="w-3 h-3" />
                        {t('Bỏ ghim', 'Clear pin')} ({Math.round(draftPin.x)}%, {Math.round(draftPin.y)}%)
                      </button>
                    )}
                  </div>

                  <div
                    role="button"
                    tabIndex={0}
                    onClick={(e) => {
                      const rect = e.currentTarget.getBoundingClientRect();
                      const x = Math.min(98, Math.max(2, ((e.clientX - rect.left) / rect.width) * 100));
                      const y = Math.min(98, Math.max(2, ((e.clientY - rect.top) / rect.height) * 100));
                      setDraftPin({ x, y });
                    }}
                    className="relative aspect-[16/10] w-full bg-[#111111] border border-[#111111]/15 overflow-hidden cursor-crosshair select-none"
                  >
                    {boardUrl && (
                      <img
                        src={boardUrl}
                        alt="Design mockup board"
                        draggable={false}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover pointer-events-none"
                      />
                    )}
                    {/* Existing Saved Pins */}
                    {feedbackList
                      .map((fb, idx) => ({ fb, num: idx + 1 }))
                      .filter(({ fb }) => typeof fb.pinX === 'number' && typeof fb.pinY === 'number')
                      .map(({ fb, num }) => {
                        const isHighlighted = activePinId === fb.id;
                        return (
                          <button
                            key={fb.id}
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setActivePinId(fb.id);
                            }}
                            title={fb.message}
                            className={`absolute -translate-x-1/2 -translate-y-1/2 w-7 h-7 rounded-full border-2 border-white text-[11px] font-mono-tech font-bold shadow-lg cursor-pointer transition-transform ${
                              isHighlighted ? 'scale-125 bg-[#111111] text-white' : 'bg-[#A00000] text-white hover:scale-110'
                            }`}
                            style={{ left: `${fb.pinX}%`, top: `${fb.pinY}%` }}
                          >
                            {num}
                          </button>
                        );
                      })}
                    {/* Draft New Pin */}
                    {draftPin && (
                      <span
                        className="absolute -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-[#B49B70] border-2 border-white text-[#111111] flex items-center justify-center text-xs font-bold shadow-xl pointer-events-none animate-pulse"
                        style={{ left: `${draftPin.x}%`, top: `${draftPin.y}%` }}
                      >
                        +
                      </span>
                    )}
                  </div>
                </div>

                <div className="space-y-3">
                  {feedbackList.length === 0 ? (
                    <p className="text-sm text-[#444444]">
                      {t('Chưa có ghi chú nào cho dự án này. Hãy chạm lên mockup hoặc để lại phản hồi bên dưới.', 'No feedback entries yet. Click the mockup or post a review note below.')}
                    </p>
                  ) : (
                    feedbackList.map((fb, idx) => {
                      const hasPin = typeof fb.pinX === 'number' && typeof fb.pinY === 'number';
                      const isActive = activePinId === fb.id;
                      return (
                        <div
                          key={fb.id}
                          onClick={() => hasPin && setActivePinId(fb.id)}
                          className={`border p-4 space-y-1.5 transition-colors ${
                            hasPin ? 'cursor-pointer' : ''
                          } ${isActive ? 'border-[#A00000] bg-[#A00000]/5' : 'border-[#111111]/12 bg-[#F5F2EB]/50'}`}
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono-tech">
                            <span className="font-medium text-[#111111] inline-flex items-center gap-2">
                              {hasPin && (
                                <span className="w-5 h-5 rounded-full bg-[#A00000] text-white text-[10px] inline-flex items-center justify-center">
                                  {idx + 1}
                                </span>
                              )}
                              {fb.authorName} · {fb.versionLabel || 'General'}
                            </span>
                            <span
                              className={`uppercase ${
                                fb.actionType === 'approved' ? 'text-[#596B60] font-semibold' : 'text-[#A00000]'
                              }`}
                            >
                              {fb.actionType}
                            </span>
                          </div>
                          <p className="text-sm text-[#111111] leading-relaxed">{fb.message}</p>
                        </div>
                      );
                    })
                  )}
                </div>

                {activeProject.status !== 'completed' ? (
                  <form onSubmit={handleSubmitFeedback} className="pt-5 border-t border-[#111111]/10 space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <input
                        type="text"
                        value={versionLabel}
                        onChange={(e) => setVersionLabel(e.target.value)}
                        placeholder="Version (e.g. Concept V1.2)"
                        className="border border-[#111111]/18 px-3.5 py-2.5 text-sm"
                      />
                      <select
                        value={actionType}
                        onChange={(e) => setActionType(e.target.value as FeedbackRecord['actionType'])}
                        className="border border-[#111111]/18 px-3.5 py-2.5 text-sm bg-white"
                      >
                        <option value="comment">{t('Bình luận trao đổi (Comment)', 'General Comment')}</option>
                        <option value="revision-requested">{t('Yêu cầu chỉnh sửa (Revision)', 'Request Revision')}</option>
                        <option value="approved">{t('Phê duyệt Phương án (Approve)', 'Approve Concept')}</option>
                      </select>
                    </div>
                    <textarea
                      rows={3}
                      required
                      value={feedbackMsg}
                      onChange={(e) => setFeedbackMsg(e.target.value)}
                      placeholder={t('Nhập chi tiết nhận xét về màu sắc, tỷ lệ, chất liệu hoặc xác nhận phê duyệt...', 'Enter detailed design notes, material comments, or sign-off confirmation...')}
                      className="w-full border border-[#111111]/18 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#A00000]"
                    />
                    <button
                      type="submit"
                      disabled={postingFeedback}
                      className="inline-flex items-center gap-2 px-6 py-3 text-xs font-mono-tech uppercase text-white cursor-pointer"
                      style={{ backgroundColor: 'var(--docmac-crimson)' }}
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      {postingFeedback ? '...' : t('Gửi Phản hồi', 'Submit Entry')}
                    </button>
                  </form>
                ) : (
                  <p className="text-xs font-mono-tech text-[#596B60] pt-3 border-t border-[#111111]/10">
                    {t('Dự án đã hoàn tất và khóa phê duyệt.', 'Project is completed and locked.')}
                  </p>
                )}
              </div>

              {/* Online Contract & Quote Sign-Off Panel */}
              <div className="bg-white border border-[#111111]/12 p-6 sm:p-8 space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#111111]/10 pb-4">
                  <div className="space-y-1">
                    <h3 className="font-editorial text-2xl text-[#111111] flex items-center gap-2">
                      <FileSignature className="w-5 h-5 text-[#A00000]" />
                      {t('Báo giá & Ký xác nhận Hợp đồng Online', 'Online Quote & Contract Sign-Off')}
                    </h3>
                    <p className="text-xs text-[#444444]">
                      {t(
                        'Xác nhận điện tử kèm mã băm SHA-256 bảo mật và lưu trữ bất biến trên hồ sơ dự án.',
                        'Digital sign-off secured with a SHA-256 fingerprint and locked inside your project dossier.'
                      )}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 print:hidden">
                    <button
                      type="button"
                      onClick={() => window.print()}
                      className="inline-flex items-center gap-1.5 px-3 py-2 border border-[#111111]/20 text-[11px] font-mono-tech uppercase cursor-pointer hover:border-[#111111]"
                    >
                      <Printer className="w-3.5 h-3.5" />
                      {t('In PDF', 'Print PDF')}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setAgrError('');
                        setShowNewAgreement((v) => !v);
                      }}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#111111] text-white text-[11px] font-mono-tech uppercase cursor-pointer hover:bg-[#A00000] transition-colors"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      {t('Tạo đề xuất nháp', 'Draft Proposal')}
                    </button>
                  </div>
                </div>

                {agrError && (
                  <p className="text-xs text-[#A00000] bg-[#A00000]/8 border border-[#A00000]/25 px-3.5 py-2.5">
                    {agrError}
                  </p>
                )}

                {showNewAgreement && (
                  <form onSubmit={handleCreateAgreement} className="bg-[#F5F2EB]/80 border border-[#111111]/12 p-5 space-y-3 print:hidden">
                    <p className="text-[11px] font-mono-tech uppercase tracking-[0.14em] text-[#444444]">
                      {t('Khởi tạo Báo giá / Phụ lục Chờ ký', 'New Pending Quote / Addendum')}
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <input
                        type="text"
                        required
                        value={agrTitle}
                        onChange={(e) => setAgrTitle(e.target.value)}
                        placeholder={t('VD: Hợp đồng Nhận diện & Bao bì V1', 'e.g. Brand Identity Agreement V1')}
                        className="sm:col-span-2 bg-white border border-[#111111]/18 px-3 py-2 text-sm focus:outline-none focus:border-[#A00000]"
                      />
                      <input
                        type="text"
                        required
                        value={agrAmount}
                        onChange={(e) => setAgrAmount(e.target.value)}
                        placeholder="68.000.000 VND"
                        className="bg-white border border-[#111111]/18 px-3 py-2 text-sm font-mono-tech focus:outline-none focus:border-[#A00000]"
                      />
                    </div>
                    <textarea
                      rows={3}
                      required
                      value={agrTerms}
                      onChange={(e) => setAgrTerms(e.target.value)}
                      className="w-full bg-white border border-[#111111]/18 px-3 py-2 text-sm focus:outline-none focus:border-[#A00000]"
                    />
                    <div className="flex items-center gap-2">
                      <button
                        type="submit"
                        disabled={creatingAgr}
                        className="px-5 py-2 text-[11px] font-mono-tech uppercase text-white cursor-pointer"
                        style={{ backgroundColor: 'var(--docmac-crimson)' }}
                      >
                        {creatingAgr ? '...' : t('Lưu chờ ký xác nhận', 'Save Pending Agreement')}
                      </button>
                      <button
                        type="button"
                        onClick={() => setShowNewAgreement(false)}
                        className="px-4 py-2 text-[11px] font-mono-tech uppercase text-[#444444] cursor-pointer"
                      >
                        {t('Hủy', 'Cancel')}
                      </button>
                    </div>
                  </form>
                )}

                {agreements.length === 0 ? (
                  <p className="text-sm text-[#444444]">
                    {t(
                      'Chưa có báo giá hoặc hợp đồng nào gắn với không gian dự án này. Bạn hoặc studio có thể nhấn "Tạo đề xuất nháp" để thử nghiệm ký số trực tuyến.',
                      'No quotes or contracts attached yet. Click "Draft Proposal" to prepare and test online digital sign-off.'
                    )}
                  </p>
                ) : (
                  <div className="space-y-5">
                    {agreements.map((agr) => (
                      <div key={agr.id} className="border border-[#111111]/15 p-5 sm:p-6 space-y-4">
                        <div className="flex flex-wrap items-start justify-between gap-3">
                          <div>
                            <p className="text-[11px] font-mono-tech uppercase tracking-[0.14em] text-[#444444]">
                              {agr.id.toUpperCase()}
                            </p>
                            <h4 className="font-editorial text-xl sm:text-2xl text-[#111111] mt-0.5">
                              {agr.title}
                            </h4>
                          </div>
                          <div className="text-right">
                            <p className="font-mono-tech text-sm sm:text-base font-semibold text-[#111111]">
                              {agr.amountLabel}
                            </p>
                            <span
                              className={`inline-block mt-1 px-2.5 py-0.5 text-[10px] font-mono-tech uppercase tracking-[0.12em] ${
                                agr.status === 'signed'
                                  ? 'bg-[#596B60]/15 text-[#3F4E45] border border-[#596B60]/30'
                                  : 'bg-[#B49B70]/18 text-[#78613A] border border-[#B49B70]/40'
                              }`}
                            >
                              {agr.status === 'signed'
                                ? t('Đã ký xác nhận', 'Signed & Locked')
                                : t('Chờ ký xác nhận', 'Pending Sign-Off')}
                            </span>
                          </div>
                        </div>

                        <p className="text-sm text-[#444444] leading-relaxed whitespace-pre-line">
                          {agr.termsSummary}
                        </p>

                        {agr.milestones.length > 0 && (
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
                            {agr.milestones.map((m, i) => (
                              <div key={i} className="border border-[#111111]/10 bg-[#F5F2EB]/60 p-3 space-y-0.5">
                                <p className="text-[10px] font-mono-tech uppercase text-[#A00000]">{m.percent}</p>
                                <p className="text-xs font-medium text-[#111111]">{m.label}</p>
                                <p className="text-[11px] text-[#444444]">{m.amount}</p>
                              </div>
                            ))}
                          </div>
                        )}

                        {agr.status === 'signed' ? (
                          <div className="border-t border-[#111111]/10 pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs font-mono-tech">
                            <span className="text-[#3F4E45] inline-flex items-center gap-1.5">
                              <CheckCircle2 className="w-4 h-4" />
                              {t('Ký bởi:', 'Signed by:')} <strong className="text-[#111111]">{agr.signerName}</strong>
                              {agr.signedAtLabel ? ` · ${agr.signedAtLabel}` : ''}
                            </span>
                            {agr.signatureHash && (
                              <span className="text-[10px] text-[#444444]" title={agr.signatureHash}>
                                SHA-256: {agr.signatureHash.slice(0, 14)}…{agr.signatureHash.slice(-8)}
                              </span>
                            )}
                          </div>
                        ) : (
                          <div className="border-t border-[#111111]/10 pt-4 space-y-3 print:hidden">
                            <label className="flex items-start gap-2.5 text-xs text-[#444444] cursor-pointer">
                              <input
                                type="checkbox"
                                checked={Boolean(signerConsents[agr.id])}
                                onChange={(e) =>
                                  setSignerConsents((prev) => ({ ...prev, [agr.id]: e.target.checked }))
                                }
                                className="mt-0.5 accent-[#A00000]"
                              />
                              <span>
                                {t(
                                  'Tôi xác nhận đã đọc và đồng ý với phạm vi công việc, tiến độ thanh toán và điều khoản triển khai nêu trên.',
                                  'I confirm that I have reviewed and agree to the scope, payment milestones, and terms listed above.'
                                )}
                              </span>
                            </label>
                            <div className="flex flex-col sm:flex-row gap-2.5">
                              <input
                                type="text"
                                value={signerNames[agr.id] || ''}
                                onChange={(e) =>
                                  setSignerNames((prev) => ({ ...prev, [agr.id]: e.target.value }))
                                }
                                placeholder={t('Nhập họ tên đầy đủ để ký xác nhận...', 'Type full legal name to sign...')}
                                className="flex-1 border border-[#111111]/20 px-3.5 py-2 text-sm focus:outline-none focus:border-[#A00000]"
                              />
                              <button
                                type="button"
                                disabled={signingId === agr.id}
                                onClick={() => handleSignAgreement(agr)}
                                className="inline-flex items-center justify-center gap-2 px-5 py-2 text-xs font-mono-tech uppercase text-white cursor-pointer whitespace-nowrap"
                                style={{ backgroundColor: 'var(--docmac-crimson)' }}
                              >
                                <FileSignature className="w-3.5 h-3.5" />
                                {signingId === agr.id
                                  ? '...'
                                  : t('Ký Xác nhận Điện tử', 'Sign Electronically')}
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </>
          ) : (
            <div className="bg-white border border-[#111111]/12 p-12 text-center space-y-3">
              <p className="font-editorial text-2xl text-[#111111]">
                {t('Chọn hoặc khởi tạo một không gian dự án', 'Select or initialize a project workspace')}
              </p>
              <p className="text-sm text-[#444444]">
                {t('Mọi tiến độ, cột mốc và lịch sử phê duyệt thiết kế sẽ hiển thị tại đây.', 'All milestones, design revisions, and approval threads appear here.')}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
