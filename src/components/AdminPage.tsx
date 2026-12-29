import { useEffect, useState } from 'react';
import {
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  type User,
} from 'firebase/auth';
import {
  Check,
  Database,
  Instagram,
  LayoutGrid,
  Lock,
  LogOut,
  Pencil,
  Plus,
  ShieldAlert,
  ShieldCheck,
  Sliders,
  Trash2,
  User as UserIcon,
} from 'lucide-react';
import { ADMIN_EMAIL, auth, googleProvider } from '../lib/firebase';
import {
  createOrUpdateProject,
  deleteProjectById,
  PRESET_PROJECT_COVERS,
  saveSiteSettings,
  seedDefaultProjects,
  type LiveProject,
  type SiteSettings,
} from '../lib/portfolioService';
import { PageBanner } from './AnimatedBanners';

interface AdminPageProps {
  projects: LiveProject[];
  fromFirestore: boolean;
  settings: SiteSettings;
  onRefreshData: () => Promise<void>;
  onBackToSite?: () => void;
}

interface ProjectFormState {
  id?: string;
  title: string;
  category: string;
  filterGroup: 'web' | 'ui' | 'app';
  year: string;
  image: string;
  summary: string;
  challenge: string;
  stackText: string;
  liveUrl: string;
  sourceUrl: string;
  featured: boolean;
}

const EMPTY_PROJECT: ProjectFormState = {
  title: '',
  category: 'Web Design',
  filterGroup: 'web',
  year: '2026',
  image: PRESET_PROJECT_COVERS[0].url,
  summary: '',
  challenge: '',
  stackText: 'Design, Web, Interactive',
  liveUrl: '',
  sourceUrl: '',
  featured: true,
};

type AdminTab = 'projects' | 'identity' | 'detox' | 'controls';

const SECTION_TOGGLES: Array<{
  key: keyof Pick<
    SiteSettings,
    | 'enableIntro'
    | 'showDetoxBanner'
    | 'showGojoSpotlight'
    | 'showCommandBar'
    | 'showGallery'
    | 'showQuotes'
    | 'showProjects'
    | 'showContact'
  >;
  label: string;
  desc: string;
}> = [
  { key: 'enableIntro', label: 'Entry Video Intro', desc: 'Play the automatic Muzan walk-in intro when opening the site.' },
  { key: 'showDetoxBanner', label: 'DetoxVectors Neon Banner', desc: 'Display the animated neon hacker founder banner.' },
  { key: 'showGojoSpotlight', label: '2D Gojo Video Spotlight', desc: 'Show the crisp 9:16 Gojo clip with letter-by-letter name.' },
  { key: 'showGallery', label: 'Motion Banner Gallery', desc: 'Display the 6-card signature visual wall and banners.' },
  { key: 'showQuotes', label: 'Rotating Quotes Band', desc: 'Show the auto-rotating quotes section.' },
  { key: 'showProjects', label: 'Projects Showcase', desc: 'Show the featured projects grid with modal view.' },
  { key: 'showContact', label: 'Instagram Contact Strip', desc: 'Show your clean Instagram ID and follow buttons at the bottom.' },
];

export function AdminPage({
  projects,
  fromFirestore,
  settings,
  onRefreshData,
  onBackToSite,
}: AdminPageProps) {
  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [authError, setAuthError] = useState('');
  const [signingIn, setSigningIn] = useState(false);

  const [tab, setTab] = useState<AdminTab>('projects');
  const [projectForm, setProjectForm] = useState<ProjectFormState>(EMPTY_PROJECT);
  const [savingProject, setSavingProject] = useState(false);
  const [seeding, setSeeding] = useState(false);
  const [projectNotice, setProjectNotice] = useState('');

  const [siteForm, setSiteForm] = useState<SiteSettings>(settings);
  const [savingSite, setSavingSite] = useState(false);
  const [siteNotice, setSiteNotice] = useState('');
  const [actionError, setActionError] = useState('');

  useEffect(() => {
    setSiteForm(settings);
  }, [settings]);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setAuthReady(true);
    });
    return unsub;
  }, []);

  const isAuthorizedAdmin =
    Boolean(user) &&
    user?.emailVerified === true &&
    user?.email?.toLowerCase() === ADMIN_EMAIL.toLowerCase();

  const handleGoogleSignIn = async () => {
    setAuthError('');
    setSigningIn(true);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Sign-in was cancelled.');
    } finally {
      setSigningIn(false);
    }
  };

  const handleSignOut = async () => {
    await signOut(auth);
    setAuthError('');
    setActionError('');
  };

  const handleSaveProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!projectForm.title.trim()) return;
    setActionError('');
    setProjectNotice('');
    setSavingProject(true);
    try {
      const stackArray = projectForm.stackText
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);

      await createOrUpdateProject({
        id: projectForm.id,
        title: projectForm.title,
        category: projectForm.category,
        filterGroup: projectForm.filterGroup,
        year: projectForm.year,
        image: projectForm.image,
        summary: projectForm.summary,
        challenge: projectForm.challenge,
        stack: stackArray,
        liveUrl: projectForm.liveUrl,
        sourceUrl: projectForm.sourceUrl,
        featured: projectForm.featured,
        isPublic: true,
        order: projectForm.id
          ? projects.find((p) => p.id === projectForm.id)?.order ?? projects.length
          : projects.length,
      });

      setProjectForm(EMPTY_PROJECT);
      await onRefreshData();
      setProjectNotice(projectForm.id ? 'Project updated live.' : 'New project published live.');
      window.setTimeout(() => setProjectNotice(''), 3500);
    } catch (err) {
      setActionError(err instanceof Error ? err.message : 'Failed to save project.');
    } finally {
      setSavingProject(false);
    }
  };

  const handleEditProject = (p: LiveProject) => {
    setProjectForm({
      id: p.id,
      title: p.title,
      category: p.category,
      filterGroup: p.filterGroup,
      year: p.year,
      image: p.image,
      summary: p.summary,
      challenge: p.challenge,
      stackText: p.stack.join(', '),
      liveUrl: p.liveUrl,
      sourceUrl: p.sourceUrl,
      featured: p.featured !== false,
    });
    window.scrollTo({ top: 180, behavior: 'smooth' });
  };

  const handleDeleteProject = async (id: string) => {
    setActionError('');
    try {
      await deleteProjectById(id);
      if (projectForm.id === id) setProjectForm(EMPTY_PROJECT);
      await onRefreshData();
    } catch (err) {
      setActionError(err instanceof Error ? err.message : 'Failed to delete project.');
    }
  };

  const handleSeedStarterProjects = async () => {
    setActionError('');
    setSeeding(true);
    try {
      await seedDefaultProjects();
      await onRefreshData();
      setProjectNotice('Starter projects saved to database.');
      window.setTimeout(() => setProjectNotice(''), 3500);
    } catch (err) {
      setActionError(err instanceof Error ? err.message : 'Failed to import starter projects.');
    } finally {
      setSeeding(false);
    }
  };

  const handleSaveSite = async (e: React.FormEvent, message = 'All changes saved live.') => {
    e.preventDefault();
    setActionError('');
    setSiteNotice('');
    setSavingSite(true);
    try {
      let finalInstaUrl = siteForm.instagramUrl.trim();
      const handleClean = siteForm.instagramHandle.trim().replace(/^@/, '');
      if (!finalInstaUrl && handleClean) {
        finalInstaUrl = `https://instagram.com/${handleClean}`;
      }

      let finalTgUrl = siteForm.telegramUrl.trim();
      const tgClean = siteForm.telegramHandle.trim().replace(/^@/, '');
      if (!finalTgUrl && tgClean) {
        finalTgUrl = `https://t.me/${tgClean}`;
      }

      await saveSiteSettings({
        ...siteForm,
        instagramUrl: finalInstaUrl,
        telegramUrl: finalTgUrl,
      });
      await onRefreshData();
      setSiteNotice(message);
      window.setTimeout(() => setSiteNotice(''), 3500);
    } catch (err) {
      setActionError(err instanceof Error ? err.message : 'Failed to save changes.');
    } finally {
      setSavingSite(false);
    }
  };

  const inputClass =
    'w-full rounded-sm border border-[#232329] bg-[#060608] px-3.5 py-2.5 text-sm text-[#E5E7EB] transition-colors focus:border-[#E5E7EB] focus:outline-none';
  const labelClass =
    'mb-1.5 block font-mono text-[11px] font-medium tracking-[0.12em] text-[#9CA3AF] uppercase';

  if (!authReady) {
    return (
      <div className="page-enter min-h-screen bg-[#060608]">
        <PageBanner kicker="Private Access" title="Admin Control" subtitle="Verifying session..." />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="page-enter min-h-[85vh] bg-[#060608]">
        <PageBanner
          kicker="Owner Control Center"
          title="Admin Panel"
          subtitle="Control projects, DetoxVectors banner, identity, and every website section live."
        />
        <div className="mx-auto max-w-[1280px] px-5 py-16 md:px-10">
          <div className="mx-auto max-w-md border border-[#E5E7EB]/25 bg-[#0D0D10] p-8 text-center">
            <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-full border border-[#E5E7EB]/40 text-[#E5E7EB]">
              <Lock className="h-5 w-5" />
            </div>
            <h2 className="font-display text-3xl font-black tracking-wide text-[#E5E7EB] uppercase">
              Owner Sign-In
            </h2>
            <p className="mt-3 text-xs leading-relaxed text-[#9CA3AF]">
              Only the authorized owner Google account can access this control center:
            </p>
            <p className="mt-2 font-mono text-xs font-semibold text-[#E5E7EB]">{ADMIN_EMAIL}</p>

            <button
              type="button"
              onClick={handleGoogleSignIn}
              disabled={signingIn}
              className="mt-6 w-full rounded-full bg-[#DC2626] px-5 py-3 font-mono text-xs font-bold tracking-[0.14em] text-white uppercase transition-colors hover:bg-[#B91C1C] disabled:opacity-60"
            >
              {signingIn ? 'Opening Google Sign-In...' : 'Sign in with Google'}
            </button>

            {authError && <p className="mt-4 text-xs text-[#FCA5A5]">{authError}</p>}
          </div>
        </div>
      </div>
    );
  }

  if (!isAuthorizedAdmin) {
    return (
      <div className="page-enter min-h-[85vh] bg-[#060608]">
        <PageBanner
          kicker="Access Denied"
          title="Unauthorized"
          subtitle="Only the owner account can control this website."
        />
        <div className="mx-auto max-w-[1280px] px-5 py-16 md:px-10">
          <div className="mx-auto max-w-md border border-[#E5E7EB]/35 bg-[#0D0D10] p-8 text-center">
            <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-full border border-[#E5E7EB]/50 text-[#E5E7EB]">
              <ShieldAlert className="h-5 w-5" />
            </div>
            <h2 className="font-display text-3xl font-black tracking-wide text-[#E5E7EB] uppercase">
              Access Restricted
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#9CA3AF]">
              You signed in as <span className="font-mono text-[#E5E7EB]">{user.email}</span>.
              Only <span className="font-mono font-semibold text-white">{ADMIN_EMAIL}</span> is allowed.
            </p>
            <button
              type="button"
              onClick={handleSignOut}
              className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#EF4444]/65 bg-[#DC2626]/20 px-5 py-2.5 font-mono text-xs font-bold tracking-[0.12em] text-white uppercase transition-colors hover:bg-[#DC2626]"
            >
              <LogOut className="h-3.5 w-3.5" /> Sign Out
            </button>
          </div>
        </div>
      </div>
    );
  }

  const activeSectionsCount = SECTION_TOGGLES.filter((s) => siteForm[s.key]).length;

  return (
    <div className="page-enter min-h-screen bg-[#060608] text-[#E5E7EB]">
      <PageBanner
        kicker={`Owner Control · ${user.email}`}
        title="Command Center"
        subtitle="Control projects, identity, DetoxVectors neon banner, announcement bar, and section visibility live."
      />

      <div className="mx-auto max-w-[1280px] px-5 py-10 md:px-10">
        {/* Quick Live Status Strip */}
        <div className="mb-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
          <div className="border border-[#232329] bg-[#0D0D10] p-4">
            <p className="font-mono text-[10px] tracking-[0.16em] text-[#9CA3AF] uppercase">Projects</p>
            <p className="mt-1 font-display text-3xl font-black text-white">{projects.length}</p>
          </div>
          <div className="border border-[#232329] bg-[#0D0D10] p-4">
            <p className="font-mono text-[10px] tracking-[0.16em] text-[#9CA3AF] uppercase">Active Sections</p>
            <p className="mt-1 font-display text-3xl font-black text-white">
              {activeSectionsCount}/{SECTION_TOGGLES.length}
            </p>
          </div>
          <div className="border border-[#232329] bg-[#0D0D10] p-4">
            <p className="font-mono text-[10px] tracking-[0.16em] text-[#9CA3AF] uppercase">Community</p>
            <p className="mt-1 truncate font-display text-2xl font-black text-[#00FF88]">
              {siteForm.detoxName || 'DetoxVectors'}
            </p>
          </div>
          <div className="border border-[#232329] bg-[#0D0D10] p-4">
            <p className="font-mono text-[10px] tracking-[0.16em] text-[#9CA3AF] uppercase">Storage</p>
            <p className="mt-1 font-mono text-sm font-semibold text-[#E5E7EB]">
              {fromFirestore ? 'Cloud Live' : 'Local Default'}
            </p>
          </div>
        </div>

        {/* Navigation Tabs + Live Actions */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-[#232329] pb-5">
          <div className="flex flex-wrap items-center gap-1 border border-[#232329] bg-[#0D0D10] p-1">
            {(
              [
                { id: 'projects', label: 'Projects', icon: LayoutGrid },
                { id: 'identity', label: 'Identity', icon: UserIcon },
                { id: 'detox', label: 'DetoxVectors', icon: ShieldCheck },
                { id: 'controls', label: 'Site Controls', icon: Sliders },
              ] as const
            ).map((item) => {
              const Icon = item.icon;
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTab(item.id)}
                  className={`inline-flex items-center gap-1.5 px-4 py-2 font-mono text-[11px] font-bold tracking-[0.08em] uppercase whitespace-nowrap shrink-0 transition-colors ${
                    active
                      ? 'bg-[#DC2626] text-white'
                      : 'text-[#9CA3AF] hover:text-white'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {item.label}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2.5">
            {onBackToSite && (
              <button
                type="button"
                onClick={onBackToSite}
                className="inline-flex items-center justify-center rounded-full bg-[#DC2626] px-4 py-2 font-mono text-[11px] font-bold tracking-[0.1em] text-white uppercase transition-colors hover:bg-[#B91C1C]"
              >
                View Site
              </button>
            )}
            <button
              type="button"
              onClick={handleSignOut}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#EF4444]/60 bg-[#DC2626]/15 px-4 py-2 font-mono text-[11px] font-semibold tracking-[0.1em] text-white uppercase transition-colors hover:bg-[#DC2626]"
            >
              <LogOut className="h-3.5 w-3.5" /> Sign Out
            </button>
          </div>
        </div>

        {actionError && (
          <div className="mb-6 border border-[#FCA5A5]/40 bg-[#131317] px-4 py-3 text-xs text-[#FCA5A5]">
            {actionError}
          </div>
        )}

        {/* TAB 1: PROJECTS */}
        {tab === 'projects' && (
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <form
              onSubmit={handleSaveProject}
              className="border border-[#232329] bg-[#0D0D10] p-6 lg:col-span-5"
            >
              <div className="mb-5 flex items-center justify-between">
                <h2 className="font-display text-2xl font-black tracking-wide text-[#E5E7EB] uppercase">
                  {projectForm.id ? 'Edit Project' : 'Add New Project'}
                </h2>
                {projectForm.id && (
                  <button
                    type="button"
                    onClick={() => setProjectForm(EMPTY_PROJECT)}
                    className="font-mono text-xs text-[#E5E7EB] underline"
                  >
                    Cancel Edit
                  </button>
                )}
              </div>

              <div className="space-y-4">
                <div>
                  <label className={labelClass}>Project Title</label>
                  <input
                    required
                    maxLength={80}
                    value={projectForm.title}
                    onChange={(e) => setProjectForm((p) => ({ ...p, title: e.target.value }))}
                    placeholder="e.g. Recon Dashboard"
                    className={inputClass}
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className={labelClass}>Category</label>
                    <input
                      required
                      maxLength={60}
                      value={projectForm.category}
                      onChange={(e) => setProjectForm((p) => ({ ...p, category: e.target.value }))}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Year</label>
                    <input
                      maxLength={10}
                      value={projectForm.year}
                      onChange={(e) => setProjectForm((p) => ({ ...p, year: e.target.value }))}
                      className={inputClass}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className={labelClass}>Filter Tab</label>
                    <select
                      value={projectForm.filterGroup}
                      onChange={(e) =>
                        setProjectForm((p) => ({
                          ...p,
                          filterGroup: e.target.value as 'web' | 'ui' | 'app',
                        }))
                      }
                      className={inputClass}
                    >
                      <option value="web">Web</option>
                      <option value="ui">UI</option>
                      <option value="app">App</option>
                    </select>
                  </div>
                  <div className="flex items-end pb-2.5">
                    <label className="flex cursor-pointer items-center gap-2 text-xs font-semibold text-[#E5E7EB]">
                      <input
                        type="checkbox"
                        checked={projectForm.featured}
                        onChange={(e) =>
                          setProjectForm((p) => ({ ...p, featured: e.target.checked }))
                        }
                        className="accent-[#E5E7EB]"
                      />
                      Featured
                    </label>
                  </div>
                </div>

                <div>
                  <label className={labelClass}>Cover Art (preset or URL)</label>
                  <div className="mb-2 grid grid-cols-4 gap-2">
                    {PRESET_PROJECT_COVERS.map((preset) => (
                      <button
                        key={preset.url}
                        type="button"
                        onClick={() => setProjectForm((p) => ({ ...p, image: preset.url }))}
                        className={`overflow-hidden border transition-opacity ${
                          projectForm.image === preset.url
                            ? 'border-[#E5E7EB]'
                            : 'border-[#232329] opacity-70 hover:opacity-100'
                        }`}
                        title={preset.label}
                      >
                        <img
                          src={preset.url}
                          alt={preset.label}
                          className="aspect-[16/10] w-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                  <input
                    maxLength={500}
                    value={projectForm.image}
                    onChange={(e) => setProjectForm((p) => ({ ...p, image: e.target.value }))}
                    placeholder="https://..."
                    className={`${inputClass} text-xs`}
                  />
                </div>

                <div>
                  <label className={labelClass}>Description</label>
                  <textarea
                    rows={3}
                    maxLength={600}
                    value={projectForm.summary}
                    onChange={(e) => setProjectForm((p) => ({ ...p, summary: e.target.value }))}
                    className={`${inputClass} resize-none`}
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className={labelClass}>Live URL</label>
                    <input
                      maxLength={260}
                      value={projectForm.liveUrl}
                      onChange={(e) => setProjectForm((p) => ({ ...p, liveUrl: e.target.value }))}
                      placeholder="https://..."
                      className={`${inputClass} text-xs`}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Source URL</label>
                    <input
                      maxLength={260}
                      value={projectForm.sourceUrl}
                      onChange={(e) => setProjectForm((p) => ({ ...p, sourceUrl: e.target.value }))}
                      placeholder="https://github.com/..."
                      className={`${inputClass} text-xs`}
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={savingProject}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#DC2626] px-5 py-3 font-mono text-xs font-bold tracking-[0.14em] text-white uppercase transition-colors hover:bg-[#B91C1C] disabled:opacity-60"
                >
                  <Plus className="h-4 w-4" />
                  {savingProject ? 'Saving...' : projectForm.id ? 'Update Project' : 'Publish Project'}
                </button>

                {projectNotice && (
                  <p className="flex items-center gap-1.5 font-mono text-xs text-[#E5E7EB]">
                    <Check className="h-3.5 w-3.5" /> {projectNotice}
                  </p>
                )}
              </div>
            </form>

            <div className="lg:col-span-7">
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <h2 className="font-display text-2xl font-black tracking-wide text-[#E5E7EB] uppercase">
                  Your Projects
                </h2>
                {!fromFirestore && (
                  <button
                    type="button"
                    onClick={handleSeedStarterProjects}
                    disabled={seeding}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#DC2626] px-4 py-1.5 font-mono text-[11px] font-bold tracking-[0.1em] text-white uppercase hover:bg-[#B91C1C]"
                  >
                    <Database className="h-3.5 w-3.5" />
                    {seeding ? 'Saving...' : 'Import Starter Projects'}
                  </button>
                )}
              </div>

              <div className="space-y-3">
                {projects.map((p) => (
                  <div
                    key={p.id}
                    className="flex flex-col gap-4 border border-[#232329] bg-[#0D0D10] p-4 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="flex items-center gap-4">
                      <img
                        src={p.image}
                        alt={p.title}
                        referrerPolicy="no-referrer"
                        className="h-16 w-24 shrink-0 border border-[#232329] object-cover"
                      />
                      <div>
                        <h3 className="font-display text-xl font-black text-[#E5E7EB] uppercase">
                          {p.title}
                        </h3>
                        <p className="text-xs text-[#9CA3AF]">
                          {p.category} · {p.year}
                        </p>
                      </div>
                    </div>

                    {fromFirestore && (
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => handleEditProject(p)}
                          className="inline-flex items-center gap-1.5 rounded-full border border-[#EF4444]/60 bg-[#DC2626]/20 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#DC2626]"
                        >
                          <Pencil className="h-3 w-3" /> Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteProject(p.id)}
                          className="inline-flex items-center gap-1.5 rounded-full bg-[#DC2626] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#991B1B]"
                        >
                          <Trash2 className="h-3 w-3" /> Delete
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: IDENTITY & PROFILE */}
        {tab === 'identity' && (
          <form
            onSubmit={(e) => handleSaveSite(e, 'Identity & profile updated live.')}
            className="max-w-3xl border border-[#232329] bg-[#0D0D10] p-6 md:p-8"
          >
            <h2 className="font-display text-3xl font-black tracking-wide text-[#E5E7EB] uppercase">
              Identity &amp; Profile
            </h2>
            <p className="mt-1 text-xs text-[#9CA3AF]">
              Edit your name, bio, quote, origin story, and social handles shown across the site.
            </p>

            <div className="mt-6 space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className={labelClass}>Display Name</label>
                  <input
                    required
                    maxLength={80}
                    value={siteForm.fullName}
                    onChange={(e) => setSiteForm((s) => ({ ...s, fullName: e.target.value }))}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Role Headline</label>
                  <input
                    maxLength={100}
                    value={siteForm.roleLine}
                    onChange={(e) => setSiteForm((s) => ({ ...s, roleLine: e.target.value }))}
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className={`${labelClass} flex items-center gap-1.5`}>
                    <Instagram className="h-3.5 w-3.5 text-[#EF4444]" /> Instagram ID (Footer Username)
                  </label>
                  <input
                    maxLength={60}
                    value={siteForm.instagramHandle}
                    onChange={(e) => setSiteForm((s) => ({ ...s, instagramHandle: e.target.value }))}
                    placeholder="@your_insta_id"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Instagram URL</label>
                  <input
                    maxLength={220}
                    value={siteForm.instagramUrl}
                    onChange={(e) => setSiteForm((s) => ({ ...s, instagramUrl: e.target.value }))}
                    placeholder="https://instagram.com/your_id"
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className={labelClass}>Telegram Username / ID</label>
                  <input
                    maxLength={60}
                    value={siteForm.telegramHandle}
                    onChange={(e) => setSiteForm((s) => ({ ...s, telegramHandle: e.target.value }))}
                    placeholder="@your_telegram_id"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Telegram URL</label>
                  <input
                    maxLength={220}
                    value={siteForm.telegramUrl}
                    onChange={(e) => setSiteForm((s) => ({ ...s, telegramUrl: e.target.value }))}
                    placeholder="https://t.me/your_id"
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className={labelClass}>GitHub URL</label>
                  <input
                    maxLength={220}
                    value={siteForm.githubUrl}
                    onChange={(e) => setSiteForm((s) => ({ ...s, githubUrl: e.target.value }))}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Location</label>
                  <input
                    maxLength={100}
                    value={siteForm.location}
                    onChange={(e) => setSiteForm((s) => ({ ...s, location: e.target.value }))}
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label className={labelClass}>Hero Quote</label>
                <input
                  maxLength={240}
                  value={siteForm.quote}
                  onChange={(e) => setSiteForm((s) => ({ ...s, quote: e.target.value }))}
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>Hero Short Intro</label>
                <textarea
                  rows={2}
                  maxLength={360}
                  value={siteForm.bioShort}
                  onChange={(e) => setSiteForm((s) => ({ ...s, bioShort: e.target.value }))}
                  className={`${inputClass} resize-none`}
                />
              </div>

              <div>
                <label className={labelClass}>About Me Story</label>
                <textarea
                  rows={6}
                  maxLength={1500}
                  value={siteForm.aboutStory}
                  onChange={(e) => setSiteForm((s) => ({ ...s, aboutStory: e.target.value }))}
                  className={`${inputClass} resize-none leading-relaxed`}
                />
              </div>

              <button
                type="submit"
                disabled={savingSite}
                className="inline-flex items-center gap-2 rounded-full bg-[#DC2626] px-6 py-3 font-mono text-xs font-bold tracking-[0.14em] text-white uppercase transition-colors hover:bg-[#B91C1C] disabled:opacity-60"
              >
                <Check className="h-4 w-4" />
                {savingSite ? 'Saving...' : 'Save Identity'}
              </button>

              {siteNotice && (
                <p className="flex items-center gap-1.5 font-mono text-xs text-[#E5E7EB]">
                  <Check className="h-3.5 w-3.5" /> {siteNotice}
                </p>
              )}
            </div>
          </form>
        )}

        {/* TAB 3: DETOXVECTORS & SPOTLIGHT */}
        {tab === 'detox' && (
          <form
            onSubmit={(e) => handleSaveSite(e, 'DetoxVectors & spotlight updated live.')}
            className="max-w-3xl border border-[#00FF88]/30 bg-[#050C08] p-6 md:p-8"
          >
            <div className="inline-flex items-center gap-2 font-mono text-[10px] font-semibold tracking-[0.2em] text-[#00FF88] uppercase">
              <span className="h-2 w-2 rounded-full bg-[#00FF88]" />
              Neon Hacker Community Banner
            </div>
            <h2 className="mt-2 font-display text-3xl font-black tracking-wide text-white uppercase">
              DetoxVectors &amp; 2D Spotlight
            </h2>
            <p className="mt-1 text-xs text-[#94A3B8]">
              Customize your community founder banner and the caption beside your 2D Gojo spotlight.
            </p>

            <div className="mt-6 space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className={labelClass}>Community Name</label>
                  <input
                    required
                    maxLength={60}
                    value={siteForm.detoxName}
                    onChange={(e) => setSiteForm((s) => ({ ...s, detoxName: e.target.value }))}
                    placeholder="DetoxVectors"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Community Invite / Website URL</label>
                  <input
                    maxLength={240}
                    value={siteForm.detoxUrl}
                    onChange={(e) => setSiteForm((s) => ({ ...s, detoxUrl: e.target.value }))}
                    placeholder="https://discord.gg/... or https://..."
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label className={labelClass}>Community Description</label>
                <textarea
                  rows={3}
                  maxLength={320}
                  value={siteForm.detoxTagline}
                  onChange={(e) => setSiteForm((s) => ({ ...s, detoxTagline: e.target.value }))}
                  className={`${inputClass} resize-none`}
                />
              </div>

              <div>
                <label className={labelClass}>2D Gojo Spotlight Quote</label>
                <input
                  maxLength={180}
                  value={siteForm.spotlightQuote}
                  onChange={(e) => setSiteForm((s) => ({ ...s, spotlightQuote: e.target.value }))}
                  placeholder="Silent moves. Limitless precision."
                  className={inputClass}
                />
              </div>

              <button
                type="submit"
                disabled={savingSite}
                className="inline-flex items-center gap-2 rounded-full bg-[#DC2626] px-6 py-3 font-mono text-xs font-bold tracking-[0.14em] text-white uppercase transition-colors hover:bg-[#B91C1C] disabled:opacity-60"
              >
                <Check className="h-4 w-4" />
                {savingSite ? 'Saving...' : 'Save Community Settings'}
              </button>

              {siteNotice && (
                <p className="flex items-center gap-1.5 font-mono text-xs text-[#00FF88]">
                  <Check className="h-3.5 w-3.5" /> {siteNotice}
                </p>
              )}
            </div>
          </form>
        )}

        {/* TAB 4: FULL SITE CONTROLS */}
        {tab === 'controls' && (
          <form
            onSubmit={(e) => handleSaveSite(e, 'Website controls applied live.')}
            className="max-w-3xl border border-[#232329] bg-[#0D0D10] p-6 md:p-8"
          >
            <h2 className="font-display text-3xl font-black tracking-wide text-[#E5E7EB] uppercase">
              Full Website Controls
            </h2>
            <p className="mt-1 text-xs text-[#9CA3AF]">
              Turn any section of your website on or off instantly, or display a top announcement banner.
            </p>

            <div className="mt-6">
              <label className={labelClass}>Optional Top Announcement Bar (leave blank to hide)</label>
              <input
                maxLength={160}
                value={siteForm.announcementText}
                onChange={(e) => setSiteForm((s) => ({ ...s, announcementText: e.target.value }))}
                placeholder="e.g. DetoxVectors recruitment is open — check the banner below!"
                className={inputClass}
              />
            </div>

            <div className="mt-6 divide-y divide-[#232329] border border-[#232329] bg-[#060608]">
              {SECTION_TOGGLES.map((item) => {
                const enabled = Boolean(siteForm[item.key]);
                return (
                  <div
                    key={item.key}
                    className="flex items-center justify-between gap-4 px-4 py-3.5 transition-colors hover:bg-[#0D0D10]"
                  >
                    <div>
                      <p className="text-sm font-semibold text-white">{item.label}</p>
                      <p className="text-xs text-[#9CA3AF]">{item.desc}</p>
                    </div>
                    <button
                      type="button"
                      role="switch"
                      aria-label={item.label}
                      aria-checked={enabled}
                      onClick={() =>
                        setSiteForm((s) => ({
                          ...s,
                          [item.key]: !s[item.key],
                        }))
                      }
                      className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${
                        enabled ? 'bg-[#DC2626]' : 'bg-[#232329]'
                      }`}
                    >
                      <span
                        className={`block h-4 w-4 rounded-full transition-transform ${
                          enabled ? 'translate-x-6 bg-white' : 'translate-x-1 bg-[#9CA3AF]'
                        }`}
                      />
                    </button>
                  </div>
                );
              })}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <button
                type="submit"
                disabled={savingSite}
                className="inline-flex items-center gap-2 rounded-full bg-[#DC2626] px-6 py-3 font-mono text-xs font-bold tracking-[0.14em] text-white uppercase transition-colors hover:bg-[#B91C1C] disabled:opacity-60"
              >
                <Check className="h-4 w-4" />
                {savingSite ? 'Applying...' : 'Apply Controls Live'}
              </button>

              {siteNotice && (
                <p className="flex items-center gap-1.5 font-mono text-xs text-[#E5E7EB]">
                  <Check className="h-3.5 w-3.5" /> {siteNotice}
                </p>
              )}
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
