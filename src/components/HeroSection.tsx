import { useEffect, useState } from 'react';
import type { SiteSettings } from '../lib/portfolioService';

export const AURA_HERO_ART = '/assets/aistudio/9eb028744bd53fcb91d5f01062ea94cc_657859f7.jpg';

export function SignatureSvg({
  className = 'w-32 h-9',
  stroke = '#E5E7EB',
  animate = false,
}: {
  className?: string;
  stroke?: string;
  animate?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 180 50"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Gaurav Goswami signature"
    >
      <path
        d="M8 38C18 16 32 7 38 11C42 14 28 32 23 36C29 33 44 20 51 22C54 23 49 32 54 32C60 32 69 20 76 22C80 23 76 31 82 31C88 31 99 16 108 18C113 19 102 32 110 31C118 30 130 19 144 17C154 15 164 16 172 19"
        stroke={stroke}
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={animate ? 'animate-signature-stroke' : undefined}
        style={animate ? { animationDelay: '1450ms' } : undefined}
      />
      <path
        d="M16 40C48 34 94 27 156 26"
        stroke="#9CA3AF"
        strokeWidth="1.1"
        strokeOpacity="0.65"
        strokeLinecap="round"
        className={animate ? 'animate-signature-stroke' : undefined}
        style={animate ? { animationDelay: '1900ms' } : undefined}
      />
    </svg>
  );
}

interface HeroSectionProps {
  settings: SiteSettings;
  projectCount: number;
  onReplayIntro: () => void;
  ready?: boolean;
}

const ROLE_PHRASES = [
  'Cybersecurity Enthusiast',
  'Full-Stack Coder',
  'Ethical Hacking Learner',
  'Founder · DetoxVectors',
];

export function HeroSection({
  settings,
  projectCount,
  onReplayIntro,
  ready = true,
}: HeroSectionProps) {
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [typed, setTyped] = useState(ROLE_PHRASES[0]);
  const [deleting, setDeleting] = useState(false);
  const [istTime, setIstTime] = useState('');

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: true,
        }).format(new Date());
        setIstTime(`${formatted} IST`);
      } catch {
        setIstTime('IST');
      }
    };
    updateClock();
    const timer = window.setInterval(updateClock, 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const current = ROLE_PHRASES[phraseIdx % ROLE_PHRASES.length];
    let innerTimer: number | undefined;
    const speed = deleting ? 36 : 68;
    const timeout = window.setTimeout(() => {
      if (!deleting) {
        if (typed.length < current.length) {
          setTyped(current.slice(0, typed.length + 1));
        } else {
          innerTimer = window.setTimeout(() => setDeleting(true), 1600);
        }
      } else {
        if (typed.length > 0) {
          setTyped(current.slice(0, typed.length - 1));
        } else {
          setDeleting(false);
          setPhraseIdx((p) => (p + 1) % ROLE_PHRASES.length);
        }
      }
    }, speed);

    return () => {
      window.clearTimeout(timeout);
      if (innerTimer) window.clearTimeout(innerTimer);
    };
  }, [typed, deleting, phraseIdx]);

  return (
    <section
      id="aura"
      className="banner-sheen relative z-10 flex min-h-[90vh] w-full flex-col justify-between overflow-hidden border-b border-[#232329] bg-[#060608]"
    >
      {/* Yellow-mask anime character — large, dark, bold & high-contrast behind all hero text */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden bg-[#030305]">
        <img
          src={AURA_HERO_ART}
          alt=""
          referrerPolicy="no-referrer"
          className="animate-ken-burns h-full w-full scale-[1.18] object-cover object-[50%_12%] opacity-[0.86] brightness-[0.62] contrast-[1.36] saturate-[1.2] sm:scale-[1.22] md:scale-[1.12]"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 42%, rgba(3,3,5,0.16) 0%, rgba(3,3,5,0.72) 58%, rgba(3,3,5,0.97) 100%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(to bottom, rgba(3,3,5,0.76) 0%, rgba(3,3,5,0.2) 32%, rgba(3,3,5,0.58) 72%, rgba(3,3,5,0.98) 100%)',
          }}
        />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-[1280px] flex-1 flex-col justify-between px-5 pt-7 pb-10 md:px-10 md:pt-9">
        {/* Top Metadata Row — Main UP-51 placement #1 */}
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-0.5 font-mono text-[11px] font-medium tracking-[0.18em] text-[#D1D5DB] uppercase">
            <p className="banner-text-glide">
              Origin: <span className="text-[#FFFFFF]">Basti · UP-51</span>
            </p>
            <p className="banner-text-glide" style={{ animationDelay: '100ms' }}>
              Founder ·{' '}
              <a href="#detoxvectors" className="text-[#00FF88] hover:underline">
                {settings.detoxName || 'DetoxVectors'}
              </a>
            </p>
          </div>

          <div className="text-right font-mono text-[11px] tracking-[0.14em] text-[#D1D5DB] uppercase">
            <p className="font-semibold text-[#FFFFFF]">
              {typed}
              <span className="animate-caret ml-0.5 inline-block h-3.5 w-[2px] bg-[#E5E7EB] align-middle" />
            </p>
            <p className="mt-0.5 tabular-nums text-[#9CA3AF]">{istTime || 'Asia/Kolkata'}</p>
          </div>
        </div>

        {/* Center Typography Floating Directly Over the Yellow-Mask Background Character */}
        <div className="my-auto flex flex-col items-center py-12 text-center md:py-16">
          <h1
            key={ready ? 'hero-name-ready' : 'hero-name-wait'}
            className="flex flex-col items-center gap-1 sm:gap-2"
            aria-label="Gaurav Goswami"
          >
            <span
              className="hero-masthead inline-block font-black uppercase drop-shadow-[0_8px_32px_rgba(0,0,0,0.92)]"
              style={{ fontSize: 'clamp(4.4rem, 13.5vw, 9.8rem)' }}
            >
              {'GAURAV'.split('').map((char, idx) => (
                <span
                  key={`g-${idx}`}
                  className={`silver-chrome-text ${ready ? 'animate-letter-write' : 'opacity-0'}`}
                  style={{ animationDelay: `${100 + idx * 80}ms` }}
                >
                  {char}
                </span>
              ))}
            </span>

            <span
              className="hero-masthead inline-block font-black uppercase drop-shadow-[0_8px_32px_rgba(0,0,0,0.92)]"
              style={{ fontSize: 'clamp(4.4rem, 13.5vw, 9.8rem)' }}
            >
              {'GOSWAMI'.split('').map((char, idx) => (
                <span
                  key={`s-${idx}`}
                  className={`silver-chrome-text ${ready ? 'animate-letter-write' : 'opacity-0'}`}
                  style={{ animationDelay: `${620 + idx * 80}ms` }}
                >
                  {char}
                </span>
              ))}
            </span>
          </h1>

          <div className="silver-hairline-flow mt-5 h-[1.5px] w-28 sm:w-40" />

          <p
            className="banner-text-glide mt-5 max-w-lg text-sm leading-relaxed text-[#E5E7EB]/90 drop-shadow-[0_2px_12px_rgba(0,0,0,0.95)] md:text-base"
            style={{ animationDelay: '220ms' }}
          >
            {settings.bioShort}
          </p>

          <p
            className="banner-text-glide mt-3 text-xs font-semibold tracking-[0.16em] text-white uppercase drop-shadow-[0_2px_12px_rgba(0,0,0,0.95)] sm:text-sm"
            style={{ animationDelay: '300ms' }}
          >
            {settings.quote || 'Coder & Ethical Hacker.'}
          </p>

          <div className="mt-4">
            <SignatureSvg
              key={ready ? 'sig-ready' : 'sig-wait'}
              className="h-9 w-36 sm:h-10 sm:w-40"
              animate={ready}
            />
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
            <a
              href="#projects"
              className="inline-flex items-center justify-center rounded-full bg-[#DC2626] px-7 py-3 font-mono text-xs font-bold tracking-[0.14em] text-white uppercase shadow-[0_8px_28px_rgba(220,38,38,0.44)] transition-all hover:bg-[#B91C1C] active:scale-95"
            >
              View Projects
            </a>
            <button
              type="button"
              onClick={onReplayIntro}
              className="inline-flex items-center justify-center rounded-full border border-[#EF4444]/80 bg-[#DC2626]/20 px-6 py-3 font-mono text-xs font-semibold tracking-[0.14em] text-white uppercase backdrop-blur-sm transition-all hover:bg-[#DC2626] active:scale-95"
            >
              Watch Intro
            </button>
          </div>
        </div>

        {/* Minimal Footer Line */}
        <div className="flex items-center justify-between border-t border-white/15 pt-5 font-mono text-[11px] tracking-[0.14em] text-[#D1D5DB] uppercase">
          <span>Portfolio · {projectCount}+ Projects</span>
          <div>
            <span>Coder &amp; Hacker</span>
            <span className="mx-2 text-[#9CA3AF]">·</span>
            <span>India</span>
          </div>
        </div>
      </div>
    </section>
  );
}
