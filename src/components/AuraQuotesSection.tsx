import { useEffect, useState } from 'react';
import mindsetArt from '../assets/images/mindset_smoke_boy_1798548378165.jpg';

const AURA_QUOTES = [
  { text: 'Talk is cheap. Show me the code.', author: 'Linus Torvalds' },
  { text: 'First, solve the problem. Then, write the code.', author: 'John Johnson' },
  { text: 'Simplicity is prerequisite for reliability.', author: 'Edsger W. Dijkstra' },
  { text: 'Make it work, make it right, make it fast.', author: 'Kent Beck' },
  { text: 'Security is a mindset, not a checkbox.', author: 'Bruce Schneier' },
];

export function AuraQuotesSection() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % AURA_QUOTES.length);
    }, 4200);
    return () => window.clearInterval(timer);
  }, []);

  const current = AURA_QUOTES[index];

  return (
    <section
      id="mindset"
      className="banner-sheen relative z-10 overflow-hidden border-y border-[#232329] bg-[#060608] py-24 md:py-32"
    >
      {/* Moody smoky anime boy bold dark background */}
      <img
        src={mindsetArt}
        alt="Moody anime boy surrounded by swirling dark mist against a night skyline"
        referrerPolicy="no-referrer"
        className="animate-ken-burns pointer-events-none absolute inset-0 h-full w-full object-cover object-[74%_18%] opacity-92 brightness-[0.72] contrast-[1.24] saturate-[1.15]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(90deg, rgba(3,3,5,0.96) 0%, rgba(3,3,5,0.8) 48%, rgba(3,3,5,0.3) 80%, rgba(3,3,5,0.58) 100%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(to bottom, rgba(3,3,5,0.62) 0%, transparent 25%, transparent 70%, rgba(3,3,5,0.86) 100%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1280px] px-5 md:px-10">
        <div className="max-w-2xl text-left">
          <p className="banner-text-glide animate-tracking-pulse font-mono text-xs font-semibold tracking-[0.28em] text-[#EF4444] uppercase drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)]">
            Coder Mindset
          </p>

          <div key={index} className="mt-5 min-h-[145px] overflow-hidden sm:min-h-[185px]">
            <blockquote
              className="animate-text-mask-rise animate-text-drift silver-chrome-text font-display font-black leading-[0.92] tracking-wide uppercase drop-shadow-[0_6px_24px_rgba(0,0,0,0.95)]"
              style={{ fontSize: 'clamp(2.5rem, 5.8vw, 4.9rem)' }}
            >
              &ldquo;{current.text}&rdquo;
            </blockquote>
          </div>

          <p className="banner-text-glide mt-5 font-mono text-xs font-bold tracking-[0.22em] text-[#E5E7EB] uppercase drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)]">
            — {current.author}
          </p>

          <div className="mt-7 h-[2px] w-44 overflow-hidden bg-white/15">
            <div
              key={`bar-${index}`}
              className="h-full bg-gradient-to-r from-[#DC2626] via-[#EF4444] to-[#E5E7EB]"
              style={{
                width: '100%',
                transformOrigin: 'left',
                animation: 'quote-progress 4.2s linear forwards',
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
