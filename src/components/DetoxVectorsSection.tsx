import { useEffect, useRef, useState } from 'react';
import { Code2, ShieldCheck, Terminal, Users } from 'lucide-react';
import detoxHackerBoy from '../assets/images/detoxvectors_hacker_boy_1798545386521.jpg';
import type { SiteSettings } from '../lib/portfolioService';

const MATRIX_CHARS = '01DETOXVECTORS#$%<>/=+*';

const PILLARS = [
  {
    icon: ShieldCheck,
    title: 'Ethical Hacking',
    desc: 'Defensive mindset, recon fundamentals, and security research.',
  },
  {
    icon: Code2,
    title: 'Coding & Dev',
    desc: 'Building sharp web apps, automation scripts, and tools.',
  },
  {
    icon: Terminal,
    title: 'Hands-On Labs',
    desc: 'Learning systems from the ground up with real practice.',
  },
  {
    icon: Users,
    title: 'Community',
    desc: 'A focused crew of young hackers and builders growing together.',
  },
];

function useDecryptText(target: string, active: boolean) {
  const [display, setDisplay] = useState(target);

  useEffect(() => {
    if (!active) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplay(target);
      return;
    }

    let frame = 0;
    const totalFrames = Math.max(18, target.length * 3);
    const id = window.setInterval(() => {
      frame += 1;
      const revealed = Math.floor((frame / totalFrames) * target.length);
      const next = target
        .split('')
        .map((ch, idx) => {
          if (ch === ' ') return ' ';
          if (idx < revealed) return ch;
          return MATRIX_CHARS[(frame * 7 + idx * 13) % MATRIX_CHARS.length];
        })
        .join('');
      setDisplay(next);

      if (frame >= totalFrames) {
        setDisplay(target);
        window.clearInterval(id);
      }
    }, 36);

    return () => window.clearInterval(id);
  }, [target, active]);

  return display;
}

/**
 * Full-bleed neon hacker banner for DetoxVectors featuring a custom hooded anime hacker boy
 * artwork behind the founder title, pillars, and live matrix/scanline animations.
 */
export function DetoxVectorsSection({ settings }: { settings: SiteSettings }) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [inView, setInView] = useState(false);

  const communityName = (settings.detoxName || 'DetoxVectors').toUpperCase();
  const decryptedTitle = useDecryptText(communityName, inView);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      canvas.width = parent.clientWidth;
      canvas.height = parent.clientHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const fontSize = 13;
    let columns = Math.max(12, Math.floor(canvas.width / fontSize));
    let drops = Array.from({ length: columns }, () => Math.random() * -30);

    let lastTime = 0;
    let rafId = 0;

    const draw = (now: number) => {
      if (now - lastTime >= 56) {
        lastTime = now;
        const nextCols = Math.max(12, Math.floor(canvas.width / fontSize));
        if (nextCols !== columns) {
          columns = nextCols;
          drops = Array.from({ length: columns }, () => Math.random() * -20);
        }

        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.font = `600 ${fontSize}px "JetBrains Mono", monospace`;

        for (let i = 0; i < drops.length; i++) {
          const ch = MATRIX_CHARS[Math.floor(Math.random() * MATRIX_CHARS.length)];
          const x = i * fontSize;
          const y = drops[i] * fontSize;

          const bright = Math.random() > 0.88;
          ctx.fillStyle = bright
            ? 'rgba(0, 229, 255, 0.55)'
            : i % 3 === 0
              ? 'rgba(0, 255, 136, 0.35)'
              : 'rgba(0, 255, 136, 0.16)';
          ctx.fillText(ch, x, y);

          if (y > canvas.height && Math.random() > 0.96) {
            drops[i] = 0;
          }
          drops[i] += 0.95;
        }
      }
      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <section
      id="detoxvectors"
      ref={sectionRef}
      className="relative z-10 w-full scroll-mt-24 overflow-hidden border-y border-[#00FF88]/30 bg-[#020604]"
    >
      {/* Full Anime Hacker Boy Artwork with bold dark contrast and smooth living motion */}
      <img
        src={detoxHackerBoy}
        alt="Hooded anime ethical hacker boy representing DetoxVectors community"
        className="animate-ken-burns pointer-events-none absolute inset-0 h-full w-full object-cover object-[76%_18%] opacity-92 brightness-[0.76] contrast-[1.22] saturate-[1.15]"
      />

      {/* Deep gradient scrim so hacker boy shines boldly on the right while text stays razor sharp */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(90deg, rgba(1,4,2,0.97) 0%, rgba(1,4,2,0.88) 44%, rgba(1,4,2,0.36) 76%, rgba(1,4,2,0.58) 100%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 md:hidden"
        style={{
          background:
            'linear-gradient(to bottom, rgba(2,6,4,0.52) 0%, rgba(2,6,4,0.72) 45%, rgba(2,6,4,0.94) 100%)',
        }}
      />

      {/* Subtle Matrix Code Rain + Cyber Grid + Scanline Sweep */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-55"
      />
      <div aria-hidden="true" className="detox-grid pointer-events-none absolute inset-0 opacity-22" />
      <div aria-hidden="true" className="detox-scanline pointer-events-none absolute inset-x-0 h-24" />

      <div className="relative z-10 mx-auto max-w-[1280px] px-5 py-16 md:px-10 md:py-24">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2.5 border border-[#00FF88]/45 bg-[#020A06]/75 px-3.5 py-1.5 font-mono text-[10px] font-semibold tracking-[0.2em] text-[#00FF88] uppercase backdrop-blur-sm sm:text-[11px]">
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#00FF88] shadow-[0_0_10px_#00FF88]" />
            <span>Founder &amp; Owner · Community</span>
          </div>

          <p className="mt-5 font-mono text-xs font-medium tracking-[0.28em] text-[#00E5FF] uppercase drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)] sm:text-sm">
            I am the Founder of
          </p>

          <h2
            className="detox-neon-title mt-1 font-display font-black uppercase tracking-[0.04em] leading-[0.88] break-words"
            style={{ fontSize: 'clamp(3.6rem, 9.6vw, 7.6rem)' }}
          >
            {decryptedTitle}
          </h2>

          <div className="detox-neon-line mt-4 h-[2px] w-36 sm:w-56" />

          <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#E2E8F0] drop-shadow-[0_2px_12px_rgba(0,0,0,0.95)] sm:text-base">
            {settings.detoxTagline}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href={settings.detoxUrl || '#contact'}
              target={settings.detoxUrl ? '_blank' : undefined}
              rel={settings.detoxUrl ? 'noreferrer' : undefined}
              className="inline-flex items-center justify-center rounded-full border border-[#EF4444] bg-[#DC2626] px-7 py-3 font-mono text-xs font-bold tracking-[0.14em] text-white uppercase shadow-[0_0_24px_rgba(220,38,38,0.45)] transition-all hover:bg-[#B91C1C] hover:shadow-[0_0_28px_rgba(239,68,68,0.5)] active:scale-95"
            >
              {settings.detoxUrl ? 'Join Community' : 'Connect'}
            </a>
          </div>
        </div>

        {/* 4 Neon Glass Community Pillars over the bottom edge */}
        <div className="mt-12 grid grid-cols-1 gap-4 border-t border-[#00FF88]/25 pt-8 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon;
            const isCyan = idx % 2 === 1;
            return (
              <div
                key={pillar.title}
                className="group border border-[#00FF88]/25 bg-[#020906]/78 p-4 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#00E5FF]/65 hover:shadow-[0_10px_28px_rgba(0,255,136,0.14)]"
              >
                <Icon
                  className={`h-5 w-5 ${isCyan ? 'text-[#00E5FF]' : 'text-[#00FF88]'}`}
                  strokeWidth={1.8}
                />
                <h3 className="mt-3 font-mono text-xs font-bold tracking-[0.12em] text-white uppercase">
                  {pillar.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#CBD5E1]">
                  {pillar.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
