import { initializeApp } from 'firebase/app';
import {
  getFirestore,
  doc,
  getDoc,
  setDoc,
  onSnapshot,
} from 'firebase/firestore';
import {
  getAuth,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  type User,
} from 'firebase/auth';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID,
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);

export const SITE_DOC = 'content/site';

export type SiteData = {
  hero: {
    nameLines: string[];
    tagline: string;
    ctaText: string;
    logoText: string;
  };
  about: {
    title: string;
    paragraphs: { text: string; highlights: string[] }[];
  };
  quote: {
    text: string;
    highlights: string[];
    ctaText: string;
    ctaLink: string;
  };
  projects: {
    title: string;
    githubUrl: string;
    items: {
      title: string;
      description: string;
      image: string;
      type: string;
      link: string;
    }[];
  };
  certificates: {
    title: string;
    providers: {
      provider: string;
      logo: string;
      subtitle: string;
      courses: {
        title: string;
        certificates: { title: string; link: string }[];
      }[];
    }[];
  };
  contact: {
    title: string;
    heading: string;
    highlights: string[];
    email: string;
    linkedin: string;
    github: string;
    formspreeEndpoint: string;
  };
};

export async function loadSiteData(): Promise<SiteData | null> {
  try {
    const snap = await getDoc(doc(db, SITE_DOC));
    return snap.exists() ? (snap.data() as SiteData) : null;
  } catch (e) {
    console.error('loadSiteData error', e);
    return null;
  }
}

export async function saveSiteData(data: SiteData): Promise<void> {
  await setDoc(doc(db, SITE_DOC), data);
}

export function subscribeSiteData(cb: (data: SiteData | null) => void): () => void {
  return onSnapshot(
    doc(db, SITE_DOC),
    (snap) => {
      cb(snap.exists() ? (snap.data() as SiteData) : null);
    },
    (err) => {
      console.error('subscribeSiteData error', err);
    }
  );
}

export async function adminLogin(email: string, password: string): Promise<void> {
  await signInWithEmailAndPassword(auth, email, password);
}

export async function adminLogout(): Promise<void> {
  await signOut(auth);
}

export function subscribeAuth(cb: (user: User | null) => void): () => void {
  return onAuthStateChanged(auth, cb);
}
