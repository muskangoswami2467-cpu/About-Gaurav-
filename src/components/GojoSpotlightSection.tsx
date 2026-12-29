import { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import type { SiteSettings } from '../lib/portfolioService';

const GOJO_VIDEO_SRC =
  '/assets/aistudio/pinterest__1798423262010_yowai_mo_720p_a28cb164.mp4';

/**
 * Full-bleed video spotlight section.
 * - Always renders with autoPlay + muted + playsInline so it NEVER stalls or disappears on mobile/desktop.
 * - Automatically attempts to unmute voice when scrolled into view (and unlocks on first tap/click).
 * - Masks only the center text band during the video's "GOJO SATORU" flash (~4.25s–6.85s) so visuals stay vibrant.
 * - Continuously writes "GAURAV GOSWAMI" letter-by-letter with clean gap and zero extra text underneath.
 */
export function GojoSpotlightSection({ settings }: { settings: SiteSettings }) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const inViewRef = useRef(false);
  const [muted, setMuted] = useState(true);
  const [maskOriginalName, setMaskOriginalName] = useState(false);
  const [typedCount, setTypedCount] = useState(0);

  const fullName = (settings.fullName || 'Gaurav Goswami').toUpperCase();

  // Reliable playback + auto-voice on scroll into view
  useEffect(() => {
    const el = sectionRef.current;
    const video = videoRef.current;
    if (!el || !video) return;

    // Immediately start muted visual playback so frame is never blank
    video.muted = true;
    video.play().catch(() => {});

    const tryUnmute = () => {
      if (!inViewRef.current) return;
      try {
        video.muted = false;
        const p = video.play();
        if (p && typeof p.then === 'function') {
          p.then(() => setMuted(false)).catch(() => {
            video.muted = true;
            setMuted(true);
            video.play().catch(() => {});
          });
        } else {
          setMuted(false);
        }
      } catch {
        video.muted = true;
        setMuted(true);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = Boolean(entries[0]?.isIntersecting);
        inViewRef.current = visible;
        if (visible) {
          if (video.paused) video.play().catch(() => {});
          tryUnmute();
        } else {
          video.muted = true;
          setMuted(true);
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(el);

    const onFirstGesture = () => {
      if (inViewRef.current && video.muted) {
        tryUnmute();
      }
    };
    window.addEventListener('pointerdown', onFirstGesture, { passive: true });
    window.addEventListener('touchstart', onFirstGesture, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('pointerdown', onFirstGesture);
      window.removeEventListener('touchstart', onFirstGesture);
    };
  }, []);

  // Mask ONLY the narrow center band during the video's "GOJO SATORU" flash (~4.25s–6.85s)
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let rafId = 0;
    let lastMask = false;
    const tick = () => {
      const t = video.currentTime;
      const shouldMask = t >= 4.25 && t <= 6.85;
      if (shouldMask !== lastMask) {
        lastMask = shouldMask;
        setMaskOriginalName(shouldMask);
      }
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  // Continuously looping letter-by-letter write animation for GAURAV GOSWAMI
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setTypedCount(fullName.length);
      return;
    }

    let timer = 0;
    let count = 0;
    let deleting = false;

    const step = () => {
      if (!deleting) {
        count += 1;
        setTypedCount(count);
        if (count >= fullName.length) {
          deleting = true;
          timer = window.setTimeout(step, 1500);
          return;
        }
        timer = window.setTimeout(step, 110);
      } else {
        count -= 1;
        setTypedCount(Math.max(0, count));
        if (count <= 0) {
          deleting = false;
          timer = window.setTimeout(step, 380);
          return;
        }
        timer = window.setTimeout(step, 45);
      }
    };

    timer = window.setTimeout(step, 260);
    return () => window.clearTimeout(timer);
  }, [fullName]);

  const toggleSound = () => {
    const v = videoRef.current;
    if (!v) return;
    const nextMuted = !v.muted;
    v.muted = nextMuted;
    setMuted(nextMuted);
    if (v.paused) v.play().catch(() => {});
  };

  const parts = fullName.split(' ');
  const firstWordLen = parts[0]?.length ?? fullName.length;
  const line1 = fullName.slice(0, Math.min(typedCount, firstWordLen));
  const line2 =
    typedCount > firstWordLen + 1 ? fullName.slice(firstWordLen + 1, typedCount) : '';
  const typingFirst = typedCount <= firstWordLen;

  return (
    <section
      id="spotlight"
      ref={sectionRef}
      onClick={toggleSound}
      className="relative z-10 w-full scroll-mt-24 overflow-hidden bg-[#060608] select-none cursor-pointer"
    >
      {/* Full edge-to-edge video filling the entire section cleanly */}
      <div className="relative h-[82vh] min-h-[540px] max-h-[900px] w-full overflow-hidden bg-[#060608]">
        <video
          ref={videoRef}
          src={GOJO_VIDEO_SRC}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          className="h-full w-full object-cover object-[50%_22%] brightness-[1.04] contrast-[1.07] saturate-[1.08]"
          style={{
            transform: 'translateZ(0)',
            backfaceVisibility: 'hidden',
          }}
        />

        {/* Focused dark center veil ONLY during the "GOJO SATORU" flash window — keeps starry blue aura visible */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 h-44 sm:h-52 transition-opacity duration-200 ${
            maskOriginalName ? 'opacity-100' : 'opacity-0'
          }`}
          style={{
            background:
              'linear-gradient(to bottom, transparent 0%, rgba(2,5,18,0.96) 24%, rgba(2,5,18,0.98) 50%, rgba(2,5,18,0.96) 76%, transparent 100%)',
          }}
        />

        {/* Soft top & bottom gradient scrims so white-silver letters read clearly */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(to bottom, rgba(6,6,8,0.42) 0%, rgba(6,6,8,0.08) 25%, rgba(6,6,8,0.22) 68%, rgba(6,6,8,0.78) 100%)',
          }}
        />

        {/* Minimal corner sound icon inside video card */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            toggleSound();
          }}
          aria-label={muted ? 'Unmute video' : 'Mute video'}
          className="absolute right-4 bottom-4 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-[#EF4444]/80 bg-[#DC2626] text-white shadow-[0_6px_20px_rgba(220,38,38,0.45)] transition-all hover:bg-[#B91C1C] active:scale-95"
        >
          {muted ? (
            <VolumeX className="h-4 w-4 text-white" />
          ) : (
            <Volume2 className="h-4 w-4 text-white" />
          )}
        </button>

        {/* GAURAV GOSWAMI continuously writing + stylish Owner of Detox Vectors Community line */}
        <div className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center px-5 text-center">
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10"
            style={{
              background:
                'radial-gradient(ellipse 68% 36% at 50% 50%, rgba(4,7,16,0.52) 0%, rgba(4,7,16,0.18) 58%, transparent 100%)',
            }}
          />

          <h2
            aria-label={fullName}
            className="flex flex-col items-center gap-2.5 font-display font-black uppercase leading-[0.94] tracking-[0.06em] sm:gap-3.5"
            style={{ fontSize: 'clamp(3.4rem, 10.6vw, 8rem)' }}
          >
            <span className="silver-chrome-text min-h-[1em] drop-shadow-[0_6px_26px_rgba(0,0,0,0.95)]">
              {line1}
              {typingFirst && (
                <span className="animate-caret ml-1 inline-block h-[0.75em] w-[3px] bg-white align-middle" />
              )}
            </span>
            {parts.length > 1 && (
              <span className="silver-chrome-text min-h-[1em] drop-shadow-[0_6px_26px_rgba(0,0,0,0.95)]">
                {line2}
                {!typingFirst && (
                  <span className="animate-caret ml-1 inline-block h-[0.75em] w-[3px] bg-white align-middle" />
                )}
              </span>
            )}
          </h2>

          <div
            aria-hidden="true"
            className="mt-5 h-[1.5px] w-28 sm:mt-6 sm:w-48"
            style={{
              background:
                'linear-gradient(90deg, transparent 0%, rgba(0,255,136,0.85) 35%, rgba(229,231,235,0.95) 50%, rgba(0,229,255,0.85) 65%, transparent 100%)',
              boxShadow: '0 0 14px rgba(0,255,136,0.45)',
            }}
          />

          <div className="mt-3.5 flex flex-col items-center gap-1 sm:mt-4">
            <span className="font-mono text-[10px] font-semibold tracking-[0.46em] text-[#E5E7EB]/90 uppercase drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)] sm:text-xs">
              Owner Of
            </span>
            <p
              className="animate-tracking-pulse font-display font-black uppercase leading-none tracking-[0.14em] drop-shadow-[0_4px_20px_rgba(0,0,0,0.98)]"
              style={{
                fontSize: 'clamp(1.25rem, 3.3vw, 2.35rem)',
                backgroundImage:
                  'linear-gradient(90deg, #00FF88 0%, #F3F4F6 48%, #00E5FF 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                color: 'transparent',
              }}
            >
              Detox Vectors Community
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
