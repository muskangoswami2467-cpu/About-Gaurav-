import { Award, Code2, Flame, MapPin, Shield } from 'lucide-react';
import type { SiteSettings } from '../lib/portfolioService';

const EDITORIAL_STORY_BANNER = '/src/assets/images/anime_banner_editorial_1798515000929.jpg';

const HIGHLIGHTS = [
  { icon: Award, label: 'Self-Taught', sub: 'Driven by craft & curiosity' },
  { icon: Code2, label: 'Full-Stack Coder', sub: 'Web apps & clean UI' },
  { icon: Shield, label: 'Ethical Hacker', sub: 'Learning cybersecurity' },
  { icon: MapPin, label: 'Basti · UP-51', sub: 'Uttar Pradesh, India' },
  { icon: Flame, label: 'DetoxVectors', sub: 'Founder & Owner' },
];

export function AboutAndTools({ settings }: { settings: SiteSettings }) {
  const paragraphs = settings.aboutStory
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);

  return (
    <div id="story" className="scroll-mt-24">
      <section className="banner-sheen relative z-10 overflow-hidden bg-[#0D0D10]">
        <img
          src={EDITORIAL_STORY_BANNER}
          alt="Calm anime strategist overlooking misty city horizon"
          referrerPolicy="no-referrer"
          className="animate-ken-burns pointer-events-none absolute inset-0 h-full w-full object-cover object-[76%_28%] opacity-82 brightness-[0.68] contrast-[1.22] saturate-[1.12]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#030305]/97 via-[#030305]/84 to-[#030305]/38"
        />

        <div className="relative z-10 mx-auto max-w-[1280px] px-5 py-16 md:px-10 md:py-24">
          <div className="max-w-xl">
            <p className="banner-text-glide animate-tracking-pulse font-mono text-xs font-medium text-[#9CA3AF] uppercase">
              About &amp; Origin
            </p>

            <h2
              className="silver-chrome-text animate-text-drift mt-3 font-display font-black uppercase leading-[0.85]"
              style={{ fontSize: 'clamp(4rem, 7.6vw, 6.4rem)' }}
            >
              <span className="block banner-text-glide" style={{ animationDelay: '60ms' }}>
                CODER.
              </span>
              <span className="block banner-text-glide" style={{ animationDelay: '160ms' }}>
                HACKER.
              </span>
              <span className="block banner-text-glide" style={{ animationDelay: '260ms' }}>
                BUILDER.
              </span>
            </h2>

            <div className="silver-hairline-flow mt-4 h-[1.5px] w-28" />

            <div className="mt-5 space-y-3 text-[15px] leading-relaxed text-[#D1D5DB]">
              {paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-5">
              <a
                href="#projects"
                className="inline-flex items-center justify-center rounded-full bg-[#DC2626] px-7 py-3.5 font-mono text-xs font-bold tracking-[0.14em] text-white uppercase shadow-[0_8px_24px_rgba(220,38,38,0.38)] transition-all hover:bg-[#B91C1C] active:scale-95"
              >
                Explore Projects
              </a>
              {settings.instagramUrl && (
                <a
                  href={settings.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="font-mono text-xs font-medium tracking-[0.14em] text-[#E5E7EB] uppercase underline underline-offset-4 hover:text-[#FFFFFF]"
                >
                  {settings.instagramHandle || 'Instagram'}
                </a>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Main UP-51 placement #2 */}
      <section className="relative z-10 border-y border-[#232329] bg-[#060608]">
        <div className="mx-auto grid max-w-[1280px] grid-cols-2 gap-6 px-5 py-9 sm:grid-cols-3 md:px-10 lg:grid-cols-5">
          {HIGHLIGHTS.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.label} className="flex items-start gap-3">
                <Icon className="mt-0.5 h-6 w-6 shrink-0 text-[#E5E7EB]" strokeWidth={1.6} />
                <div>
                  <p className="text-xs font-extrabold tracking-[0.1em] text-[#FFFFFF] uppercase">
                    {item.label}
                  </p>
                  <p className="mt-0.5 text-xs leading-snug text-[#9CA3AF]">
                    {item.sub}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
