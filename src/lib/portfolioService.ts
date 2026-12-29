import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  type Timestamp,
} from 'firebase/firestore';
import {
  auth,
  db,
  handleFirestoreError,
  isOfflineFirestoreError,
  OperationType,
} from './firebase';
import {
  PROFILE,
  PROJECTS,
  type ProjectItem,
} from '../data/portfolioData';

export interface SiteSettings {
  fullName: string;
  roleLine: string;
  location: string;
  email: string;
  instagramHandle: string;
  instagramUrl: string;
  telegramHandle: string;
  telegramUrl: string;
  githubUrl: string;
  bioShort: string;
  quote: string;
  aboutStory: string;
  detoxName: string;
  detoxTagline: string;
  detoxUrl: string;
  announcementText: string;
  spotlightQuote: string;
  enableIntro: boolean;
  showDetoxBanner: boolean;
  showGojoSpotlight: boolean;
  showCommandBar: boolean;
  showGallery: boolean;
  showQuotes: boolean;
  showProjects: boolean;
  showContact: boolean;
}

export interface LiveProject extends ProjectItem {
  featured?: boolean;
  isPublic?: boolean;
  order?: number;
}

export interface ContactMessageItem {
  id: string;
  name: string;
  email: string;
  message: string;
  createdAtLabel: string;
}

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  fullName: PROFILE.fullName,
  roleLine: 'Coder · Ethical Hacker · Founder of DetoxVectors',
  location: PROFILE.location,
  email: PROFILE.email,
  instagramHandle: '@gauravgoswami',
  instagramUrl: PROFILE.instagramUrl,
  telegramHandle: '@gauravgoswami',
  telegramUrl: '',
  githubUrl: PROFILE.githubUrl,
  bioShort:
    'Coder & ethical hacker from India — Founder of DetoxVectors, building sharp things in silence and letting results speak.',
  quote:
    'Build like a coder. Think like an ethical hacker.',
  aboutStory:
    'I am Gaurav Goswami, from Basti, Uttar Pradesh (UP-51). I am both a coder and an ethical hacking learner diving deep into cybersecurity — and the Founder & Owner of DetoxVectors, a community dedicated to ethical hacking and coding.\n\nI believe real aura never comes from loud words. It comes from patience, sharp logic, and mastering hard skills quietly while everyone else is distracted. I move at my own pace and let my work speak for itself.\n\nThis website is my personal space to share my mindset, lead DetoxVectors, and showcase the projects I create along the way.',
  detoxName: 'DetoxVectors',
  detoxTagline:
    'An ethical hacking & coding community built for curious minds learning cybersecurity, development, and real-world digital defense together.',
  detoxUrl: '',
  announcementText: '',
  spotlightQuote: 'Silent moves. Limitless precision.',
  enableIntro: true,
  showDetoxBanner: true,
  showGojoSpotlight: true,
  showCommandBar: true,
  showGallery: true,
  showQuotes: true,
  showProjects: true,
  showContact: true,
};

export const PRESET_PROJECT_COVERS = [
  {
    label: 'Glitch Hacker',
    url: '/src/assets/images/cyber_aura_glitch_1798511870787.jpg',
  },
  {
    label: 'Crimson Hood',
    url: '/src/assets/images/cyber_aura_crimson_hood_1798511871436.jpg',
  },
  {
    label: 'Cyber Shield',
    url: '/src/assets/images/cyber_aura_shield_1798511870600.jpg',
  },
  {
    label: 'Night Coder',
    url: '/src/assets/images/night_coder_banner_1798546931339.jpg',
  },
];

function sanitizeId(raw: string): string {
  const cleaned = raw
    .toLowerCase()
    .replace(/[^a-z0-9_-]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 64);
  return cleaned || `project-${Date.now()}`;
}

function normalizeUrl(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return '';
  if (
    trimmed.startsWith('https://') ||
    trimmed.startsWith('http://') ||
    trimmed.startsWith('/src/assets/')
  ) {
    return trimmed;
  }
  return `https://${trimmed}`;
}

export async function fetchSiteSettings(): Promise<SiteSettings> {
  const path = 'settings/site';
  try {
    const snap = await getDoc(doc(db, 'settings', 'site'));
    if (!snap.exists()) return DEFAULT_SITE_SETTINGS;
    const d = snap.data();
    return {
      fullName: String(d.fullName ?? DEFAULT_SITE_SETTINGS.fullName),
      roleLine: String(d.roleLine ?? DEFAULT_SITE_SETTINGS.roleLine),
      location: String(d.location ?? DEFAULT_SITE_SETTINGS.location),
      email: String(d.email ?? DEFAULT_SITE_SETTINGS.email),
      instagramHandle: String(d.instagramHandle ?? DEFAULT_SITE_SETTINGS.instagramHandle),
      instagramUrl: String(d.instagramUrl ?? DEFAULT_SITE_SETTINGS.instagramUrl),
      telegramHandle: String(d.telegramHandle ?? DEFAULT_SITE_SETTINGS.telegramHandle),
      telegramUrl: String(d.telegramUrl ?? DEFAULT_SITE_SETTINGS.telegramUrl),
      githubUrl: String(d.githubUrl ?? DEFAULT_SITE_SETTINGS.githubUrl),
      bioShort: String(d.bioShort ?? DEFAULT_SITE_SETTINGS.bioShort),
      quote: String(d.quote ?? DEFAULT_SITE_SETTINGS.quote),
      aboutStory: String(d.aboutStory ?? DEFAULT_SITE_SETTINGS.aboutStory),
      detoxName: String(d.detoxName ?? DEFAULT_SITE_SETTINGS.detoxName),
      detoxTagline: String(d.detoxTagline ?? DEFAULT_SITE_SETTINGS.detoxTagline),
      detoxUrl: String(d.detoxUrl ?? DEFAULT_SITE_SETTINGS.detoxUrl),
      announcementText: String(d.announcementText ?? DEFAULT_SITE_SETTINGS.announcementText),
      spotlightQuote: String(d.spotlightQuote ?? DEFAULT_SITE_SETTINGS.spotlightQuote),
      enableIntro: typeof d.enableIntro === 'boolean' ? d.enableIntro : DEFAULT_SITE_SETTINGS.enableIntro,
      showDetoxBanner: typeof d.showDetoxBanner === 'boolean' ? d.showDetoxBanner : DEFAULT_SITE_SETTINGS.showDetoxBanner,
      showGojoSpotlight: typeof d.showGojoSpotlight === 'boolean' ? d.showGojoSpotlight : DEFAULT_SITE_SETTINGS.showGojoSpotlight,
      showCommandBar: typeof d.showCommandBar === 'boolean' ? d.showCommandBar : DEFAULT_SITE_SETTINGS.showCommandBar,
      showGallery: typeof d.showGallery === 'boolean' ? d.showGallery : DEFAULT_SITE_SETTINGS.showGallery,
      showQuotes: typeof d.showQuotes === 'boolean' ? d.showQuotes : DEFAULT_SITE_SETTINGS.showQuotes,
      showProjects: typeof d.showProjects === 'boolean' ? d.showProjects : DEFAULT_SITE_SETTINGS.showProjects,
      showContact: typeof d.showContact === 'boolean' ? d.showContact : DEFAULT_SITE_SETTINGS.showContact,
    };
  } catch (error) {
    if (isOfflineFirestoreError(error)) {
      return DEFAULT_SITE_SETTINGS;
    }
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export async function saveSiteSettings(settings: SiteSettings): Promise<void> {
  const uid = auth.currentUser?.uid;
  if (!uid) throw new Error('Not signed in.');
  const path = 'settings/site';
  const ref = doc(db, 'settings', 'site');

  const fields = {
    fullName: settings.fullName.trim().slice(0, 80) || 'Gaurav Goswami',
    roleLine: settings.roleLine.trim().slice(0, 100),
    location: settings.location.trim().slice(0, 100),
    email: settings.email.trim().slice(0, 120),
    instagramHandle: settings.instagramHandle.trim().slice(0, 60),
    instagramUrl: normalizeUrl(settings.instagramUrl).slice(0, 220),
    telegramHandle: settings.telegramHandle.trim().slice(0, 60),
    telegramUrl: normalizeUrl(settings.telegramUrl).slice(0, 220),
    githubUrl: normalizeUrl(settings.githubUrl).slice(0, 220),
    bioShort: settings.bioShort.trim().slice(0, 360),
    quote: settings.quote.trim().slice(0, 240),
    aboutStory: settings.aboutStory.trim().slice(0, 1500),
    detoxName: settings.detoxName.trim().slice(0, 60) || 'DetoxVectors',
    detoxTagline: settings.detoxTagline.trim().slice(0, 320),
    detoxUrl: normalizeUrl(settings.detoxUrl).slice(0, 240),
    announcementText: settings.announcementText.trim().slice(0, 160),
    spotlightQuote: settings.spotlightQuote.trim().slice(0, 180),
    enableIntro: Boolean(settings.enableIntro),
    showDetoxBanner: Boolean(settings.showDetoxBanner),
    showGojoSpotlight: Boolean(settings.showGojoSpotlight),
    showCommandBar: Boolean(settings.showCommandBar),
    showGallery: Boolean(settings.showGallery),
    showQuotes: Boolean(settings.showQuotes),
    showProjects: Boolean(settings.showProjects),
    showContact: Boolean(settings.showContact),
  };

  try {
    const existing = await getDoc(ref);
    if (existing.exists()) {
      await updateDoc(ref, {
        ...fields,
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(ref, {
        ...fields,
        ownerId: uid,
        updatedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function fetchPublicProjects(): Promise<{
  projects: LiveProject[];
  fromFirestore: boolean;
}> {
  const path = 'projects';
  try {
    const q = query(
      collection(db, path),
      where('isPublic', '==', true),
      orderBy('order', 'asc'),
      limit(40)
    );
    const snap = await getDocs(q);
    if (snap.empty) {
      return {
        projects: PROJECTS.map((p, idx) => ({
          ...p,
          featured: true,
          isPublic: true,
          order: idx,
        })),
        fromFirestore: false,
      };
    }

    const items: LiveProject[] = snap.docs.map((docSnap) => {
      const d = docSnap.data();
      return {
        id: docSnap.id,
        title: String(d.title ?? ''),
        category: String(d.category ?? ''),
        filterGroup: (d.filterGroup === 'ui' || d.filterGroup === 'app'
          ? d.filterGroup
          : 'web') as 'web' | 'ui' | 'app',
        year: String(d.year ?? '2026'),
        image: String(d.image ?? PRESET_PROJECT_COVERS[0].url),
        summary: String(d.summary ?? ''),
        challenge: String(d.challenge ?? ''),
        stack: Array.isArray(d.stack)
          ? d.stack.map((s) => String(s)).slice(0, 10)
          : [],
        liveUrl: String(d.liveUrl ?? ''),
        sourceUrl: String(d.sourceUrl ?? ''),
        featured: Boolean(d.featured),
        isPublic: Boolean(d.isPublic),
        order: typeof d.order === 'number' ? d.order : 0,
      };
    });

    return { projects: items, fromFirestore: true };
  } catch (error) {
    if (isOfflineFirestoreError(error)) {
      return {
        projects: PROJECTS.map((p, idx) => ({
          ...p,
          featured: true,
          isPublic: true,
          order: idx,
        })),
        fromFirestore: false,
      };
    }
    // Fallback gracefully if index is still building or offline
    console.warn('Could not query ordered projects, trying fallback query:', error);
    try {
      const simpleQ = query(
        collection(db, path),
        where('isPublic', '==', true),
        limit(40)
      );
      const snap = await getDocs(simpleQ);
      if (snap.empty) {
        return {
          projects: PROJECTS.map((p, idx) => ({
            ...p,
            featured: true,
            isPublic: true,
            order: idx,
          })),
          fromFirestore: false,
        };
      }
      const items: LiveProject[] = snap.docs
        .map((docSnap) => {
          const d = docSnap.data();
          return {
            id: docSnap.id,
            title: String(d.title ?? ''),
            category: String(d.category ?? ''),
            filterGroup: (d.filterGroup === 'ui' || d.filterGroup === 'app'
              ? d.filterGroup
              : 'web') as 'web' | 'ui' | 'app',
            year: String(d.year ?? '2026'),
            image: String(d.image ?? PRESET_PROJECT_COVERS[0].url),
            summary: String(d.summary ?? ''),
            challenge: String(d.challenge ?? ''),
            stack: Array.isArray(d.stack)
              ? d.stack.map((s) => String(s)).slice(0, 10)
              : [],
            liveUrl: String(d.liveUrl ?? ''),
            sourceUrl: String(d.sourceUrl ?? ''),
            featured: Boolean(d.featured),
            isPublic: Boolean(d.isPublic),
            order: typeof d.order === 'number' ? d.order : 0,
          };
        })
        .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));

      return { projects: items, fromFirestore: true };
    } catch (innerError) {
      if (isOfflineFirestoreError(innerError)) {
        return {
          projects: PROJECTS.map((p, idx) => ({
            ...p,
            featured: true,
            isPublic: true,
            order: idx,
          })),
          fromFirestore: false,
        };
      }
      handleFirestoreError(innerError, OperationType.LIST, path);
    }
  }
}

export async function createOrUpdateProject(
  input: Omit<LiveProject, 'id'> & { id?: string }
): Promise<string> {
  const uid = auth.currentUser?.uid;
  if (!uid) throw new Error('Not signed in.');

  const id = input.id ? sanitizeId(input.id) : `${sanitizeId(input.title)}-${Date.now().toString(36)}`;
  const path = `projects/${id}`;
  const ref = doc(db, 'projects', id);

  const safeStack = input.stack
    .map((s) => s.trim().slice(0, 40))
    .filter(Boolean)
    .slice(0, 10);

  const fields = {
    title: input.title.trim().slice(0, 80) || 'Untitled Project',
    category: input.category.trim().slice(0, 60) || 'Web Design',
    filterGroup: input.filterGroup,
    year: input.year.trim().slice(0, 10) || '2026',
    image: normalizeUrl(input.image).slice(0, 500) || PRESET_PROJECT_COVERS[0].url,
    summary: input.summary.trim().slice(0, 600),
    challenge: input.challenge.trim().slice(0, 500),
    stack: safeStack,
    liveUrl: normalizeUrl(input.liveUrl).slice(0, 260),
    sourceUrl: normalizeUrl(input.sourceUrl).slice(0, 260),
    featured: Boolean(input.featured),
    isPublic: input.isPublic !== false,
    order: typeof input.order === 'number' ? input.order : 0,
  };

  try {
    const snap = await getDoc(ref);
    if (snap.exists()) {
      await updateDoc(ref, {
        ...fields,
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(ref, {
        ...fields,
        ownerId: uid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
    return id;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function deleteProjectById(projectId: string): Promise<void> {
  const path = `projects/${projectId}`;
  try {
    await deleteDoc(doc(db, 'projects', projectId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function seedDefaultProjects(): Promise<void> {
  for (let i = 0; i < PROJECTS.length; i++) {
    const p = PROJECTS[i];
    await createOrUpdateProject({
      id: p.id,
      title: p.title,
      category: p.category,
      filterGroup: p.filterGroup,
      year: p.year,
      image: p.image,
      summary: p.summary,
      challenge: p.challenge,
      stack: p.stack,
      liveUrl: p.liveUrl,
      sourceUrl: p.sourceUrl,
      featured: true,
      isPublic: true,
      order: i,
    });
  }
}

export async function submitContactMessage(data: {
  name: string;
  email: string;
  message: string;
}): Promise<void> {
  const id = `msg-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
  const path = `messages/${id}`;
  try {
    await setDoc(doc(db, 'messages', id), {
      name: data.name.trim().slice(0, 80),
      email: data.email.trim().slice(0, 120),
      message: data.message.trim().slice(0, 1500),
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function fetchMessages(): Promise<ContactMessageItem[]> {
  const path = 'messages';
  try {
    const q = query(collection(db, path), orderBy('createdAt', 'desc'), limit(50));
    const snap = await getDocs(q);
    return snap.docs.map((docSnap) => {
      const d = docSnap.data();
      const ts = d.createdAt as Timestamp | undefined;
      const dateStr = ts?.toDate
        ? ts.toDate().toLocaleDateString('en-IN', {
            day: '2-digit',
            month: 'short',
            year: 'numeric',
          })
        : 'Just now';
      return {
        id: docSnap.id,
        name: String(d.name ?? 'Visitor'),
        email: String(d.email ?? ''),
        message: String(d.message ?? ''),
        createdAtLabel: dateStr,
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function deleteMessageById(messageId: string): Promise<void> {
  const path = `messages/${messageId}`;
  try {
    await deleteDoc(doc(db, 'messages', messageId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}
