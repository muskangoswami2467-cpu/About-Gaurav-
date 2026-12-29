/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import { AboutAndTools } from './components/AboutAndTools';
import { AdminPage } from './components/AdminPage';
import { AuraMotionBannerGallery, MarqueeBanner } from './components/AnimatedBanners';
import { AuraQuotesSection } from './components/AuraQuotesSection';
import { CustomCursor } from './components/CustomCursor';
import { CyberFocusSection } from './components/CyberFocusSection';
import { DetoxVectorsSection } from './components/DetoxVectorsSection';
import { GojoSpotlightSection } from './components/GojoSpotlightSection';
import { HeroSection } from './components/HeroSection';
import { Navbar, type ViewMode } from './components/Navbar';
import { NightCoderBanner } from './components/NightCoderBanner';
import { ParticleCanvas } from './components/ParticleCanvas';
import { Preloader } from './components/Preloader';
import { ProjectsShowcase } from './components/ProcessAndWork';
import { SocialPresenceStrip } from './components/SocialPresenceStrip';
import { PROJECTS } from './data/portfolioData';
import { testConnection } from './lib/firebase';
import {
  DEFAULT_SITE_SETTINGS,
  fetchPublicProjects,
  fetchSiteSettings,
  type LiveProject,
  type SiteSettings,
} from './lib/portfolioService';

const DEFAULT_PROJECTS: LiveProject[] = [
  {
    ...PROJECTS[0],
    image: '/src/assets/images/cyber_aura_glitch_1798511870787.jpg',
    title: 'Ethical Recon Lab',
    category: 'Ethical Hacking',
    summary:
      'Hands-on learning concepts focused on thinking critically about vulnerabilities and protecting digital systems ethically.',
    featured: true,
    isPublic: true,
    order: 0,
  },
  {
    ...PROJECTS[1],
    image: '/src/assets/images/cyber_aura_crimson_hood_1798511871436.jpg',
    title: 'Crimson Identity',
    category: 'Visual Identity',
    summary:
      'Bold natural atmosphere inspired by confidence, calm focus, and letting outcomes speak louder than words.',
    featured: true,
    isPublic: true,
    order: 1,
  },
  {
    ...PROJECTS[2],
    image: '/src/assets/images/cyber_aura_shield_1798511870600.jpg',
    title: 'Fortress Defense',
    category: 'Cybersecurity Study',
    summary:
      'Core notes and visual explorations covering network safety, account defense, and modern cybersecurity fundamentals.',
    featured: true,
    isPublic: true,
    order: 2,
  },
  {
    ...PROJECTS[3],
    image: '/src/assets/images/night_coder_banner_1798546931339.jpg',
    title: 'Night Coder',
    category: 'Full-Stack Concept',
    summary:
      'Late-night builds, focused logic, and clean interface design crafted quietly in silence.',
    featured: true,
    isPublic: true,
    order: 3,
  },
];

export default function App() {
  const [introKey, setIntroKey] = useState(0);
  const [showIntro, setShowIntro] = useState(true);
  const [viewMode, setViewMode] = useState<ViewMode>(() =>
    window.location.hash.replace(/^#/, '').toLowerCase() === 'admin'
      ? 'admin'
      : 'showcase'
  );
  const [settings, setSettings] = useState<SiteSettings>(DEFAULT_SITE_SETTINGS);
  const [projects, setProjects] = useState<LiveProject[]>(DEFAULT_PROJECTS);
  const [fromFirestore, setFromFirestore] = useState(false);
  const initialLoadDoneRef = useRef(false);

  const handleReplayIntro = useCallback(() => {
    setIntroKey((k) => k + 1);
    setShowIntro(true);
  }, []);

  const refreshData = useCallback(async () => {
    try {
      const [liveSettings, liveProjects] = await Promise.all([
        fetchSiteSettings(),
        fetchPublicProjects(),
      ]);
      setSettings(liveSettings);
      if (!initialLoadDoneRef.current && liveSettings.enableIntro === false) {
        setShowIntro(false);
      }
      initialLoadDoneRef.current = true;
      if (liveProjects.fromFirestore) {
        setProjects(liveProjects.projects);
        setFromFirestore(true);
      } else {
        setProjects(DEFAULT_PROJECTS);
        setFromFirestore(false);
      }
    } catch (error) {
      console.warn('Using local defaults:', error);
    }
  }, []);

  useEffect(() => {
    testConnection();
    refreshData();
  }, [refreshData]);

  useEffect(() => {
    const onHash = () => {
      setViewMode(
        window.location.hash.replace(/^#/, '').toLowerCase() === 'admin'
          ? 'admin'
          : 'showcase'
      );
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const handleSelectView = useCallback((mode: ViewMode) => {
    setViewMode(mode);
    window.location.hash = mode === 'admin' ? 'admin' : '';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    const elements = Array.from(document.querySelectorAll('.reveal-item'));
    if (elements.length === 0) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      elements.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );

    elements.forEach((el) => observer.observe(el));

    const fallback = window.setTimeout(() => {
      elements.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight + 120) {
          el.classList.add('is-visible');
        }
      });
    }, 250);

    return () => {
      observer.disconnect();
      window.clearTimeout(fallback);
    };
  }, [showIntro, viewMode, projects, settings]);

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#060608] text-[#E5E7EB]">
      <div
        aria-hidden="true"
        className="silver-atmosphere pointer-events-none fixed inset-0 z-0"
      />
      <div
        aria-hidden="true"
        className="film-grain pointer-events-none fixed inset-0 z-0"
      />
      {!showIntro && <ParticleCanvas />}
      <CustomCursor />

      {showIntro && (
        <Preloader
          key={introKey}
          onComplete={() => setShowIntro(false)}
        />
      )}

      {settings.announcementText && viewMode === 'showcase' && (
        <div className="relative z-40 border-b border-[#00FF88]/25 bg-[#040D08] px-4 py-2 text-center font-mono text-[11px] font-medium tracking-[0.12em] text-[#00FF88]">
          {settings.announcementText}
        </div>
      )}

      <Navbar
        viewMode={viewMode}
        onSelectView={handleSelectView}
        onReplayIntro={handleReplayIntro}
      />

      <main className="relative z-10">
        {viewMode === 'admin' ? (
          <AdminPage
            projects={projects}
            fromFirestore={fromFirestore}
            settings={settings}
            onRefreshData={refreshData}
            onBackToSite={() => handleSelectView('showcase')}
          />
        ) : (
          <div key="showcase" className="page-enter">
            {/* 1. Black & Silver Hero with letter-by-letter writing name */}
            <HeroSection
              settings={settings}
              projectCount={projects.length}
              onReplayIntro={handleReplayIntro}
              ready={!showIntro}
            />

            {/* 2. Neon Hacker DetoxVectors Community Founder Banner */}
            {settings.showDetoxBanner && (
              <DetoxVectorsSection settings={settings} />
            )}

            {/* 3. Crisp Native 9:16 2D Gojo Video Spotlight + Letter-by-Letter Name */}
            {settings.showGojoSpotlight && (
              <GojoSpotlightSection settings={settings} />
            )}

            {/* 4. Arsenal 4-Column Strip */}
            <CyberFocusSection />

            {/* 5. About & Origin Split Banner */}
            <AboutAndTools settings={settings} />

            {/* 6. Marquee Ribbon */}
            <MarqueeBanner
              tone="slate"
              direction="left"
              items={[
                'Gaurav Goswami',
                `Founder · ${settings.detoxName || 'DetoxVectors'}`,
                'Coder & Ethical Hacker',
                'Built In Silence',
              ]}
            />

            {/* 8. Featured Natural-Color Banners + Balanced 6-Card Wall */}
            {settings.showGallery && <AuraMotionBannerGallery />}

            {/* 9. Rotating Quotes Band */}
            {settings.showQuotes && <AuraQuotesSection />}

            {/* 9.5 Night Coder Animated Dark Anime Banner */}
            <NightCoderBanner />

            {/* 10. Featured Projects with Interactive Detail Modal */}
            {settings.showProjects && <ProjectsShowcase projects={projects} />}

            {/* 11. Reverse Marquee Ribbon — Legendary Coder Quotes */}
            <MarqueeBanner
              tone="dark"
              direction="right"
              items={[
                'Talk is cheap. Show me the code. — Linus Torvalds',
                'First, solve the problem. Then, write the code.',
                'Invent the future. — Alan Kay',
                'Make it work, make it right, make it fast.',
              ]}
            />

            {/* 12. Minimal Footer — Username + Instagram & Telegram icons only */}
            {settings.showContact && <SocialPresenceStrip settings={settings} />}
          </div>
        )}
      </main>
    </div>
  );
}
