import { useEffect, useState } from 'react';
import nightCoderArt from '../assets/images/night_coder_banner_1798546931339.jpg';

const NIGHT_LINES = [
  'Silence. Code. Repeat.',
  'Late Hours. Pure Logic.',
  'Built Quietly. Runs Loudly.',
  'Think Like A Hacker. Code Like A Pro.',
];

/**
 * Full-width moody dark anime Night Coder banner with rotating animated text overlays
 * and subtle living motion over the rain-slicked rooftop artwork.
 */
export function NightCoderBanner() {
  const [lineIdx, setLineIdx] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setLineIdx((prev) => (prev + 1) % NIGHT_LINES.length);
    }, 3200);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section
      id="night-coder"
      className="banner-sheen relative z-10 w-full scroll-mt-24 overflow-hidden border-y border-[#232329] bg-[#060608]"
    >
      <img
        src={nightCoderArt}
        alt="Moody anime night coder standing on a rainy city rooftop surrounded by dark mist"
        referrerPolicy="no-referrer"
        className="animate-ken-burns pointer-events-none absolute inset-0 h-full w-full object-cover object-[72%_18%] opacity-92 brightness-[0.72] contrast-[1.24] saturate-[1.15]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(90deg, rgba(3,3,5,0.97) 0%, rgba(3,3,5,0.84) 44%, rgba(3,3,5,0.28) 78%, rgba(3,3,5,0.58) 100%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1280px] px-5 py-20 md:px-10 md:py-28">
        <div className="max-w-xl">
          <p className="banner-text-glide animate-tracking-pulse font-mono text-xs font-semibold tracking-[0.26em] text-[#EF4444] uppercase drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)]">
            Midnight Build Mode · DetoxVectors
          </p>

          <h2
            className="silver-chrome-text animate-text-drift mt-2 font-display font-black uppercase leading-[0.86] drop-shadow-[0_6px_26px_rgba(0,0,0,0.95)]"
            style={{ fontSize: 'clamp(3.6rem, 8.8vw, 6.8rem)' }}
          >
            <span className="banner-text-glide block">NIGHT</span>
            <span className="banner-text-glide block" style={{ animationDelay: '120ms' }}>
              CODER.
            </span>
          </h2>

          <div
            className="mt-4 h-[2px] w-28 sm:w-44"
            style={{
              background: 'linear-gradient(90deg, #DC2626 0%, #EF4444 45%, #E5E7EB 100%)',
            }}
          />

          <div key={lineIdx} className="mt-4 min-h-[2rem] overflow-hidden">
            <p className="animate-text-mask-rise font-mono text-sm font-bold tracking-[0.14em] text-white uppercase drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)] sm:text-base">
              {NIGHT_LINES[lineIdx]}
            </p>
          </div>

          <p className="banner-text-glide mt-2.5 max-w-md text-sm leading-relaxed text-[#E5E7EB]/90 drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)] sm:text-base">
            When the world sleeps, the terminal lights up. Writing sharp logic, studying security, and building quietly in the dark.
          </p>
        </div>
      </div>
    </section>
  );
}
