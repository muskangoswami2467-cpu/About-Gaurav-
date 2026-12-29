import { useEffect, useState } from 'react';
import { X } from 'lucide-react';

export const AURA_BANNERS = [
  {
    id: 'anime-editorial',
    image: '/src/assets/images/mindset_smoke_boy_1798548378165.jpg',
    label: 'Linus Torvalds',
    quote: 'Talk is cheap. Show me the code.',
    sub: 'Creator of Linux & Git — execution speaks louder than theory.',
  },
  {
    id: 'glitch-wide',
    image: '/src/assets/images/cyber_aura_glitch_1798511870787.jpg',
    label: 'Alan Kay',
    quote: 'The best way to predict the future is to invent it.',
    sub: 'Computer science pioneer — build the world you want to see.',
  },
  {
    id: 'hood-wide',
    image: '/src/assets/images/cyber_aura_crimson_hood_1798511871436.jpg',
    label: 'Donald Knuth',
    quote: 'Programs are meant to be read by humans.',
    sub: 'Clean architecture turns complex logic into timeless craft.',
  },
  {
    id: 'city-wide',
    image: '/src/assets/images/aura_banner_city_1798511127474.jpg',
    label: 'Steve Jobs',
    quote: 'Everybody should learn to program a computer.',
    sub: 'Because coding teaches you how to think clearly.',
  },
  {
    id: 'shield-wide',
    image: '/src/assets/images/cyber_aura_shield_1798511870600.jpg',
    label: 'Bruce Schneier',
    quote: 'Security is a process, not a product.',
    sub: 'Real ethical hacking demands constant curiosity and discipline.',
  },
  {
    id: 'clock-wide',
    image: '/src/assets/images/cyber_aura_clock_1798511870543.jpg',
    label: 'Martin Fowler',
    quote: 'Any fool can write code that a computer understands.',
    sub: 'Great programmers write code that humans understand.',
  },
];

export const SIGNATURE_AURA_WALL = [
  {
    id: 'wall-anime',
    image: '/src/assets/images/anime_wall_cyber_1798515001908.jpg',
    title: 'Night Coder',
    caption: 'Calm mind behind every line.',
  },
  {
    id: 'wall-hacker',
    image: '/assets/aistudio/bba5252a250579eb924a6a21b2535354_255f5e6a.jpg',
    title: 'Ethical Hacker',
    caption: 'See the pattern behind every wall.',
  },
  {
    id: 'wall-crimson',
    image: '/assets/aistudio/7942c1c843c4d87ed9f2732e003f1f01_4f619ea2.jpg',
    title: 'No Fear',
    caption: 'Built different. Moving forward.',
  },
  {
    id: 'wall-shinobi',
    image: '/assets/aistudio/c15b88e3cd0f6dbbdce7bdc0f2e52f47_34a33deb.jpg',
    title: 'Silent Focus',
    caption: 'Strike only when it matters.',
  },
  {
    id: 'wall-clock',
    image: '/assets/aistudio/329ebcee9ffbaf0b055418d47d5226f8_8548c848.jpg',
    title: 'Master of Time',
    caption: 'Stay patient while they rush.',
  },
  {
    id: 'wall-boss',
    image: '/assets/aistudio/31ff66452b33cd356c0fee1be61f678b_0b23f311.jpg',
    title: 'Calm Authority',
    caption: 'Never raise your voice to lead.',
  },
];

interface MarqueeBannerProps {
  items?: string[];
  tone?: 'dark' | 'slate';
  direction?: 'left' | 'right';
}

const DEFAULT_ITEMS = [
  'Coder',
  'Ethical Hacker',
  'Cybersecurity',
  'DetoxVectors',
  'Silent Power',
  'Crafted Code',
];

export function MarqueeBanner({
  items = DEFAULT_ITEMS,
  tone = 'dark',
  direction = 'left',
}: MarqueeBannerProps) {
  const repeated = [...items, ...items, ...items, ...items];

  return (
    <div
      className={`relative z-10 w-full overflow-hidden border-y border-[#232329] ${
        tone === 'slate' ? 'bg-[#0D0D10]' : 'bg-[#060608]'
      }`}
    >
      <div className={`${direction === 'right' ? 'marquee-track-reverse' : 'marquee-track'} py-3.5`}>
        {repeated.map((text, idx) => (
          <div
            key={`${text}-${idx}`}
            className="flex items-center gap-8 px-4 font-display text-2xl font-black tracking-[0.16em] uppercase whitespace-nowrap sm:text-3xl"
          >
            <span className="silver-chrome-text">{text}</span>
            <span aria-hidden="true" className="text-[10px] text-[#6B7280]">
              ◆
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

interface PageBannerProps {
  kicker: string;
  title: string;
  subtitle: string;
}

export function PageBanner({ kicker, title, subtitle }: PageBannerProps) {
  return (
    <section className="banner-sheen relative z-10 overflow-hidden border-b border-[#232329] bg-[#0D0D10] text-[#E5E7EB]">
      <div className="relative z-10 mx-auto max-w-[1280px] px-5 py-14 md:px-10 md:py-16">
        <p className="banner-text-glide font-mono text-xs tracking-[0.24em] text-[#9CA3AF] uppercase">
          {kicker}
        </p>
        <h1
          className="silver-chrome-text animate-text-drift mt-2 font-display font-black leading-[0.9] tracking-tight uppercase"
          style={{ fontSize: 'clamp(3rem, 7vw, 5.8rem)' }}
        >
          {title}
        </h1>
        <p className="banner-text-glide mt-3 max-w-2xl text-sm leading-relaxed text-[#9CA3AF]">
          {subtitle}
        </p>
      </div>
    </section>
  );
}

export function AuraMotionBannerGallery() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxItem, setLightboxItem] = useState<(typeof SIGNATURE_AURA_WALL)[number] | null>(
    null
  );

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % AURA_BANNERS.length);
    }, 4600);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxItem(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const current = AURA_BANNERS[activeIndex];

  return (
    <section id="banners" className="relative z-10 w-full scroll-mt-24 bg-[#0D0D10] py-16 text-[#E5E7EB] md:py-20">
      <div className="mx-auto max-w-[1280px] px-5 md:px-10">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="banner-text-glide animate-tracking-pulse font-mono text-xs text-[#9CA3AF] uppercase">
              Visual Showcase
            </p>
            <h2 className="silver-chrome-text animate-text-drift mt-1 font-display text-5xl font-black tracking-wide uppercase sm:text-6xl">
              Featured Banners
            </h2>
            <div className="silver-hairline-flow mt-2 h-[1.5px] w-24" />
          </div>
          <p className="font-mono text-xs font-semibold tracking-[0.16em] text-[#9CA3AF] uppercase">
            0{activeIndex + 1} / 0{AURA_BANNERS.length}
          </p>
        </div>

        <div className="banner-sheen relative min-h-[380px] w-full overflow-hidden border border-[#232329] bg-[#030305] sm:min-h-[440px] md:min-h-[500px]">
          {AURA_BANNERS.map((banner, idx) => (
            <img
              key={banner.id}
              src={banner.image}
              alt={banner.quote}
              referrerPolicy="no-referrer"
              className={`animate-ken-burns absolute inset-0 h-full w-full object-cover object-[70%_22%] brightness-[0.68] contrast-[1.26] saturate-[1.15] transition-opacity duration-1000 ${
                idx === activeIndex ? 'opacity-95' : 'opacity-0 pointer-events-none'
              }`}
            />
          ))}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, rgba(3,3,5,0.96) 0%, rgba(3,3,5,0.82) 48%, rgba(3,3,5,0.34) 82%, rgba(3,3,5,0.58) 100%)',
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(to top, rgba(3,3,5,0.88) 0%, transparent 45%, rgba(3,3,5,0.46) 100%)',
            }}
          />

          <div
            key={current.id}
            className="relative z-10 flex min-h-[380px] max-w-3xl flex-col justify-center p-6 sm:min-h-[440px] sm:p-10 md:min-h-[500px] md:p-14"
          >
            <div className="overflow-hidden">
              <span
                className="animate-text-mask-rise animate-tracking-pulse block font-mono text-xs font-bold tracking-[0.28em] text-[#EF4444] uppercase drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)]"
                style={{ animationDelay: '40ms' }}
              >
                0{activeIndex + 1} · {current.label}
              </span>
            </div>
            <div className="mt-3 overflow-hidden">
              <h3
                className="animate-text-mask-rise animate-text-drift silver-chrome-text font-display text-4xl font-black leading-[0.9] tracking-wide uppercase drop-shadow-[0_6px_26px_rgba(0,0,0,0.98)] sm:text-6xl md:text-7xl"
                style={{ animationDelay: '120ms' }}
              >
                &ldquo;{current.quote}&rdquo;
              </h3>
            </div>
            <div className="mt-4 overflow-hidden">
              <p
                className="animate-text-mask-rise block text-sm font-medium tracking-[0.03em] text-[#E5E7EB] drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)] sm:text-base"
                style={{ animationDelay: '220ms' }}
              >
                {current.sub}
              </p>
            </div>
          </div>

          <div className="pointer-events-none absolute right-0 bottom-0 left-0 z-20 h-[2px] bg-white/12">
            <div
              key={`banner-bar-${activeIndex}`}
              className="h-full bg-gradient-to-r from-[#DC2626] via-[#EF4444] to-[#E5E7EB]"
              style={{
                width: '100%',
                transformOrigin: 'left',
                animation: 'quote-progress 4.6s linear forwards',
              }}
            />
          </div>
        </div>

        <div className="mt-10">
          <div className="mb-4 flex items-center justify-between">
            <p className="font-mono text-xs tracking-[0.2em] text-[#9CA3AF] uppercase">
              Signature Collection
            </p>
            <span className="text-[11px] text-[#6B7280]">Tap to expand</span>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {SIGNATURE_AURA_WALL.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxItem(item)}
                data-cursor="expand"
                className="group relative aspect-[3/4] overflow-hidden border border-[#232329] bg-[#060608] text-left transition-colors duration-300 hover:border-[#E5E7EB]"
                style={{
                  animation: `float-editorial ${5.2 + (idx % 3) * 0.7}s ease-in-out ${idx * 0.3}s infinite`,
                }}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-top brightness-[0.76] contrast-[1.24] saturate-[1.12] transition-transform duration-700 ease-out group-hover:scale-105 group-hover:brightness-[0.9]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#030305]/97 via-[#030305]/45 to-[#030305]/18"
                />
                <div className="absolute right-3 bottom-3 left-3">
                  <p className="banner-text-glide silver-chrome-text animate-text-drift font-display text-xl font-black leading-none tracking-wide uppercase drop-shadow-[0_3px_12px_rgba(0,0,0,0.95)]">
                    {item.title}
                  </p>
                  <p className="banner-text-glide mt-1 text-[11px] leading-snug text-[#E5E7EB] drop-shadow-[0_2px_8px_rgba(0,0,0,0.95)]">
                    {item.caption}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxItem(null)}
          className="fixed inset-0 z-[95] flex items-center justify-center bg-black/92 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] max-w-md overflow-hidden border border-[#E5E7EB]/30 bg-[#0D0D10]"
          >
            <button
              type="button"
              onClick={() => setLightboxItem(null)}
              aria-label="Close image preview"
              className="absolute top-3 right-3 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-[#DC2626] text-white hover:bg-[#B91C1C]"
            >
              <X className="h-4 w-4" />
            </button>
            <img
              src={lightboxItem.image}
              alt={lightboxItem.title}
              referrerPolicy="no-referrer"
              className="max-h-[75vh] w-full bg-[#060608] object-contain"
            />
            <div className="border-t border-[#232329] p-4 text-center">
              <p className="silver-chrome-text font-display text-2xl font-black tracking-wide uppercase">
                {lightboxItem.title}
              </p>
              <p className="mt-1 text-xs text-[#9CA3AF]">{lightboxItem.caption}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
