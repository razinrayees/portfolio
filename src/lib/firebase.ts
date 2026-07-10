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
  service: {
    hero: {
      title: string;
      subtitle: string;
      ctaText: string;
      accentText: string;
    };
    about: {
      title: string;
      paragraphs: { text: string; highlights: string[] }[];
    };
    features: {
      title: string;
      items: { title: string; description: string }[];
    };
    process: {
      title: string;
      steps: { step: string; title: string; description: string }[];
    };
    why: {
      title: string;
      benefits: { title: string; description: string }[];
    };
    contact: {
      title: string;
      heading: string;
      highlights: string[];
    };
  };
};

export const DEFAULT_SITE_DATA: SiteData = {
  hero: {
    nameLines: ['RAZIN', 'RAYEES'],
    tagline: 'CS STUDENT PASSIONATE ABOUT PUTTING MY SKILLS TO USE',
    ctaText: 'ABOUT ME',
    logoText: 'rr.',
  },
  about: {
    title: 'ABOUT ME',
    paragraphs: [
      {
        text: 'Born in {0}, I have grown up experiencing {1}.',
        highlights: ['Kerala, India', 'diverse cultures and perspectives'],
      },
      {
        text: 'Currently pursuing {0} with a focus on {1}, I am dedicated to building a strong foundation for a {2}.',
        highlights: ['Computer Science', 'software development', 'career in the tech industry'],
      },
      {
        text: 'I enjoy {0}, experimenting with {1}, exploring {2}, and working on {3}.',
        highlights: ['coding', 'new technologies and gadgets', 'artificial intelligence', 'creative projects'],
      },
    ],
  },
  quote: {
    text: "As an {0}, I'm passionate about exploring {1} and pushing innovation.",
    highlights: ['enthusiastic developer', 'new coding perspectives'],
    ctaText: 'CONNECT',
    ctaLink: 'https://linkedin.com/in/razinrayees',
  },
  projects: {
    title: 'PROJECTS',
    githubUrl: 'https://github.com/razinrayees',
    items: [
      {
        title: 'Resumin',
        description:
          'A minimal, no-cost tool to create a public resume with a custom URL like resumin.link/yourname. Designed for developers, freelancers, and job seekers who want a simple way to showcase their profile online — without ads, clutter, or fees.',
        image: 'https://razin.imgix.net/6852f631bb1f972aaa45bbd8.jpg',
        type: 'WEB APPLICATION',
        link: 'https://resumin.link',
      },
      {
        title: "Zeba's Portfolio",
        description:
          'A sleek and modern portfolio site showcasing web projects, designed for speed, responsiveness, and clarity.',
        image: 'https://razin.imgix.net/121.png',
        type: 'PORTFOLIO',
        link: 'https://zebakk.web.app',
      },
      {
        title: "Arshad Khader's Portfolio",
        description:
          'A clean, professional website designed for Arshad Khader, showcasing his background and initiatives.',
        image:
          'https://razin.imgix.net/arshad.png?auto=format&fit=crop&q=80&w=1200',
        type: 'PORTFOLIO',
        link: 'https://arshadk.pages.dev',
      },
      {
        title: 'Patch Property',
        description:
          'Building a static modern renting platform with Patch to improve credit history, rent with a deposit, and find the perfect pad',
        image: 'https://razin.imgix.net/23.png?auto=format&fit=crop&q=80',
        type: 'PROJECT',
        link: 'https://patch.razinrayees.com',
      },
    ],
  },
  certificates: {
    title: 'CERTIFICATES',
    providers: [
      {
        provider: 'STEYP',
        logo:
          'https://s3.ap-south-1.amazonaws.com/talrop.com-react-assets-bucket/assets/images/23-11-2021/steyp-logo.svg',
        subtitle: 'Development Courses',
        courses: [
          {
            title: 'Tech Schooling',
            certificates: [
              { title: 'UI Engineer', link: 'https://steyp.com/nanodegree/tech-schooling/certification/obq0ct7kw1pck9bq4vym/' },
              { title: 'Backend Developer', link: 'https://steyp.com/nanodegree/tech-schooling/certification/3xegoichivniea40z8f6/' },
              { title: 'Web Application Developer', link: 'https://steyp.com/nanodegree/tech-schooling/certification/d5eplg07t8bn6s1a0mk6/' },
              { title: 'DevOps Engineer', link: 'https://steyp.com/nanodegree/tech-schooling/certification/5lz2yymray2f1p3l7tee/' },
            ],
          },
        ],
      },
      {
        provider: 'META',
        logo: 'https://pngimg.com/d/meta_PNG5.png',
        subtitle: 'Professional Certification',
        courses: [
          {
            title: 'Professional Certification',
            certificates: [
              { title: 'Meta Front-End Developer', link: 'https://www.coursera.org/account/accomplishments/professional-cert/certificate/TDTHD7C8RSK7' },
            ],
          },
        ],
      },
      {
        provider: 'Github',
        logo: 'https://cdn-icons-png.flaticon.com/512/25/25231.png',
        subtitle: 'Professional Certification',
        courses: [
          {
            title: 'Professional Certification',
            certificates: [{ title: 'GitHub Foundations', link: '' }],
          },
        ],
      },
    ],
  },
  contact: {
    title: 'CONTACT',
    heading: "Interested in working together?\nLet's connect via {0} or {1}",
    highlights: ['email', 'LinkedIn'],
    email: 'razin.rayeesk@gmail.com',
    linkedin: 'https://linkedin.com/in/razinrayees',
    github: 'https://github.com/razinrayees',
    formspreeEndpoint: import.meta.env.VITE_FORMSPREE_ENDPOINT || '',
  },
  service: {
    hero: {
      title: 'PROFESSIONAL\nEMAIL SETUP',
      subtitle: 'GET YOUR CUSTOM DOMAIN EMAIL LIKE {0} INSTEAD OF GMAIL',
      ctaText: 'GET STARTED',
      accentText: 'YOU@YOURDOMAIN.COM',
    },
    about: {
      title: 'WHY PROFESSIONAL EMAIL MATTERS',
      paragraphs: [
        {
          text: 'Your email address is often the {0} you make with clients and partners. A professional domain email builds {1}.',
          highlights: ['first impression', 'trust and credibility'],
        },
        {
          text: 'Instead of {0}, imagine having {1} - it instantly makes you look more {2}.',
          highlights: ['yourname@gmail.com', 'hello@yourbusiness.com', 'professional and established'],
        },
        {
          text: 'I help {0}, {1}, and {2} set up custom domain emails using {3} - a reliable, secure platform. One-time setup, no recurring fees, {4}',
          highlights: ['startups', 'small businesses', 'professionals', 'Zoho Mail', 'just ₹199'],
        },
      ],
    },
    features: {
      title: 'WHAT YOU GET',
      items: [
        { title: 'Custom Domain Email', description: 'Get professional email addresses with your own domain name' },
        { title: 'Secure & Reliable', description: 'Enterprise-grade security with 99.9% uptime guarantee' },
        { title: 'Multiple Users', description: 'Set up email accounts for your entire team' },
        { title: 'Quick Setup', description: 'Get your professional email running within 24 hours' },
        { title: 'Works Everywhere', description: 'Access your email from any device, anywhere' },
        { title: 'Full Support', description: 'Complete setup and ongoing support included' },
      ],
    },
    process: {
      title: 'HOW IT WORKS',
      steps: [
        { step: '01', title: 'Contact Me', description: 'Tell me about your domain and email requirements' },
        { step: '02', title: 'Setup Process', description: 'I handle all the technical configuration and DNS setup' },
        { step: '03', title: 'Ready to Use', description: 'Your professional email is ready with full instructions' },
      ],
    },
    why: {
      title: 'Why Choose Professional Email?',
      benefits: [
        { title: 'Build Trust & Credibility', description: 'Professional email addresses make your business look established and trustworthy to clients and partners.' },
        { title: 'Enhanced Security', description: 'Zoho Mail provides enterprise-grade security with advanced spam protection and encryption.' },
        { title: 'Better Organization', description: 'Separate business and personal communications with dedicated professional email addresses.' },
      ],
    },
    contact: {
      title: 'GET STARTED',
      heading: 'Ready to upgrade from {0}?\nLet\'s set up your {1}',
      highlights: ['@gmail.com', 'professional email'],
    },
  },
};

function deepMerge<T>(defaults: T, overrides: Partial<T>): T {
  const result = { ...defaults } as Record<string, unknown>;
  for (const key of Object.keys(overrides as object)) {
    const d = (defaults as Record<string, unknown>)[key];
    const o = (overrides as Record<string, unknown>)[key];
    if (o !== null && typeof o === 'object' && !Array.isArray(o) && typeof d === 'object' && d !== null && !Array.isArray(d)) {
      result[key] = deepMerge(d, o as Partial<typeof d>);
    } else if (o !== undefined) {
      result[key] = o;
    }
  }
  return result as T;
}

export async function loadSiteData(): Promise<SiteData> {
  try {
    const snap = await getDoc(doc(db, SITE_DOC));
    if (snap.exists()) {
      return deepMerge(DEFAULT_SITE_DATA, snap.data() as Partial<SiteData>);
    }
    await setDoc(doc(db, SITE_DOC), DEFAULT_SITE_DATA);
    return DEFAULT_SITE_DATA;
  } catch (e) {
    console.error('loadSiteData error', e);
    return DEFAULT_SITE_DATA;
  }
}

export async function saveSiteData(data: SiteData): Promise<void> {
  await setDoc(doc(db, SITE_DOC), data);
}

export function subscribeSiteData(cb: (data: SiteData) => void): () => void {
  return onSnapshot(
    doc(db, SITE_DOC),
    (snap) => {
      if (snap.exists()) {
        cb(deepMerge(DEFAULT_SITE_DATA, snap.data() as Partial<SiteData>));
      } else {
        cb(DEFAULT_SITE_DATA);
      }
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
