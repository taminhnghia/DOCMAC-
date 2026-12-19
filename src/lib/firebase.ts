import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import { initializeFirestore, doc, getDocFromServer } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';
import firebaseConfig from '../../firebase-applet-config.json';

const app = initializeApp(firebaseConfig);

// Use forced long polling in browser environments so WebChannel streams don't hang behind proxies/iframes
const firestoreSettings =
  typeof window !== 'undefined'
    ? { experimentalForceLongPolling: true, ignoreUndefinedProperties: true }
    : { ignoreUndefinedProperties: true };

// CRITICAL: Explicitly pass firestoreDatabaseId from provisioned firebase-applet-config.json
export const db = initializeFirestore(
  app,
  firestoreSettings,
  firebaseConfig.firestoreDatabaseId
);
export const auth = getAuth(app);
export const storage = getStorage(app);
export const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: 'select_account' });

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error:', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

async function probeServerOnce(): Promise<boolean> {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
    return true;
  } catch (error) {
    const msg = error instanceof Error ? error.message.toLowerCase() : '';
    const isOfflineError =
      msg.includes('client is offline') ||
      msg.includes('could not reach cloud firestore') ||
      msg.includes('unavailable') ||
      msg.includes('deadline-exceeded');
    if (isOfflineError) {
      return false;
    }
    // Missing document / rules probe still confirms backend reachability
    return true;
  }
}

export async function testFirestoreConnection(): Promise<boolean> {
  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    return false;
  }
  const firstAttempt = await probeServerOnce();
  if (firstAttempt) return true;

  // Retry once after brief delay for cold connections or proxy hiccups
  await new Promise((resolve) => setTimeout(resolve, 1500));
  const retryAttempt = await probeServerOnce();
  if (!retryAttempt) {
    console.warn('Firestore đang tạm thời không phản hồi — ứng dụng đang hiển thị dữ liệu mặc định và sẽ tự kết nối lại khi mạng ổn định.');
  }
  return retryAttempt;
}

export const SUPER_ADMIN_EMAIL = 'taminhnghia.com@gmail.com';
export const BOOTSTRAPPED_ADMIN_EMAILS = [
  SUPER_ADMIN_EMAIL,
  'keita2610.vn@gmail.com',
] as const;
export const BOOTSTRAPPED_ADMIN_EMAIL = SUPER_ADMIN_EMAIL;

export function isSuperAdminEmail(email?: string | null): boolean {
  return Boolean(email && email.trim().toLowerCase() === SUPER_ADMIN_EMAIL);
}

export function isBootstrappedAdminEmail(email?: string | null): boolean {
  if (!email) return false;
  const normalized = email.trim().toLowerCase();
  return BOOTSTRAPPED_ADMIN_EMAILS.some((adminEmail) => adminEmail === normalized);
}
