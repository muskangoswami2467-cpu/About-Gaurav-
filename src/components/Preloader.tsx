import { useCallback, useEffect, useRef, useState } from 'react';

interface PreloaderProps {
  onComplete: () => void;
}

const INTRO_VIDEO_SRC =
  '/assets/aistudio/pinterest__1798047715308_Muzan_D_mon_Slayer_Hashira_Training_Arc_720p_3bfc430c.mp4';

const VIDEO_END_SEC = 10.0;
const PLAYBACK_RATE = 1.15;
const FULL_NAME = 'Gaurav Goswami';

type IntroPhase = 'idle' | 'welcome' | 'identity' | 'ending';

/**
 * Pure zero-button cinematic auto-entry intro.
 * No skip/mute/enter buttons — plays cleanly, writes Gaurav Goswami letter-by-letter,
 * and opens the portfolio automatically when finished.
 */
export function Preloader({ onComplete }: PreloaderProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const progressRef = useRef<HTMLDivElement | null>(null);
  const completedRef = useRef(false);
  const phaseRef = useRef<IntroPhase>('idle');
  const startWallRef = useRef(performance.now());
  const videoPlayingRef = useRef(false);

  const [phase, setPhase] = useState<IntroPhase>('idle');
  const [typedCount, setTypedCount] = useState(0);
  const [fadingOut, setFadingOut] = useState(false);

  const updatePhase = useCallback((next: IntroPhase) => {
    if (phaseRef.current === next) return;
    phaseRef.current = next;
    setPhase(next);
  }, []);

  const finishIntro = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    setFadingOut(true);
    window.setTimeout(() => {
      onComplete();
    }, 460);
  }, [onComplete]);

  useEffect(() => {
    const video = videoRef.current;
    startWallRef.current = performance.now();

    const tryPlayWithSound = (v: HTMLVideoElement) => {
      v.muted = false;
      const p = v.play();
      if (p && typeof p.then === 'function') {
        p.then(() => {
          videoPlayingRef.current = true;
        }).catch(() => {
          // Autoplay with voice blocked — immediately fall back to crisp muted playback
          v.muted = true;
          v.play()
            .then(() => {
              videoPlayingRef.current = true;
            })
            .catch(() => {
              videoPlayingRef.current = false;
            });
        });
      }
    };

    const unlockVoice = () => {
      const v = videoRef.current;
      if (!v || completedRef.current) return;
      if (v.muted) {
        v.muted = false;
        v.play().catch(() => {
          v.muted = true;
        });
      }
    };

    if (video) {
      video.currentTime = 0;
      video.playbackRate = PLAYBACK_RATE;
      video.volume = 1;
      tryPlayWithSound(video);
    }

    window.addEventListener('pointerdown', unlockVoice, { passive: true });
    window.addEventListener('touchstart', unlockVoice, { passive: true });
    window.addEventListener('keydown', unlockVoice, { passive: true });

    let rafId = 0;
    const tick = () => {
      if (completedRef.current) return;

      const v = videoRef.current;
      const wallSec = ((performance.now() - startWallRef.current) / 1000) * PLAYBACK_RATE;
      const currentT =
        v && videoPlayingRef.current && !v.paused && v.readyState >= 2
          ? v.currentTime
          : wallSec;

      if (progressRef.current) {
        const ratio = Math.min(1, Math.max(0, currentT / VIDEO_END_SEC));
        progressRef.current.style.transform = `scaleX(${ratio})`;
      }

      if (currentT >= 9.35) {
        updatePhase('ending');
        finishIntro();
        return;
      } else if (currentT >= 5.0) {
        updatePhase('identity');
      } else if (currentT >= 1.4) {
        updatePhase('welcome');
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    const failsafe = window.setTimeout(finishIntro, 9800);

    return () => {
      cancelAnimationFrame(rafId);
      window.clearTimeout(failsafe);
      window.removeEventListener('pointerdown', unlockVoice);
      window.removeEventListener('touchstart', unlockVoice);
      window.removeEventListener('keydown', unlockVoice);
    };
  }, [finishIntro, updatePhase]);

  useEffect(() => {
    if (phase !== 'identity') return;
    setTypedCount(0);
    let i = 0;
    const timer = window.setInterval(() => {
      i += 1;
      setTypedCount(i);
      if (i >= FULL_NAME.length) {
        window.clearInterval(timer);
      }
    }, 95);
    return () => window.clearInterval(timer);
  }, [phase]);

  return (
    <div
      className={`fixed inset-0 z-[120] overflow-hidden bg-[#060608] text-[#E5E7EB] transition-opacity duration-500 ease-out will-change-[opacity] ${
        fadingOut ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* Enhanced Crisp HD Video Stage */}
      <div className="absolute inset-0 flex items-center justify-center bg-[#060608]">
        <div className="relative h-full w-full md:w-auto md:max-w-full md:aspect-[700/860]">
          <video
            ref={videoRef}
            src={INTRO_VIDEO_SRC}
            autoPlay
            playsInline
            preload="auto"
            onEnded={finishIntro}
            className="h-full w-full object-cover object-[50%_20%] brightness-[1.06] contrast-[1.1] saturate-[1.08]"
            style={{
              transform: 'translateZ(0)',
              backfaceVisibility: 'hidden',
            }}
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 hidden md:block"
            style={{
              background:
                'linear-gradient(to right, #060608 0%, rgba(6,6,8,0) 10%, rgba(6,6,8,0) 90%, #060608 100%)',
            }}
          />
        </div>
      </div>

      {/* Light edge scrims so video stays razor-sharp and bright */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(to bottom, rgba(6,6,8,0.22) 0%, rgba(6,6,8,0) 16%, rgba(6,6,8,0) 68%, rgba(6,6,8,0.78) 100%)',
        }}
      />

      {/* Smooth obsidian end fade */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 bg-[#060608] transition-opacity duration-500 ${
          phase === 'ending' ? 'opacity-100' : 'opacity-0'
        }`}
      />

      {/* Pure Minimal Titles — Zero Buttons */}
      <div className="pointer-events-none absolute inset-x-0 bottom-14 z-10 flex flex-col items-center px-5 text-center sm:bottom-16">
        {phase === 'welcome' && (
          <p className="animate-intro-fade font-mono text-[11px] font-medium tracking-[0.38em] text-white/95 uppercase drop-shadow-[0_2px_12px_rgba(0,0,0,0.95)] sm:text-xs">
            Welcome
          </p>
        )}

        {(phase === 'identity' || phase === 'ending') && (
          <div className="animate-intro-fade flex flex-col items-center">
            <h1
              className="silver-chrome-text font-display font-black uppercase tracking-[0.04em] leading-[0.88] drop-shadow-[0_6px_26px_rgba(0,0,0,0.95)]"
              style={{ fontSize: 'clamp(3rem, 8.6vw, 5.8rem)' }}
            >
              {FULL_NAME.slice(0, typedCount)}
              <span className="animate-caret ml-1 inline-block h-[0.72em] w-[3px] bg-white align-middle" />
            </h1>
            <p className="mt-2 font-mono text-[10px] font-medium tracking-[0.26em] text-[#E5E7EB] uppercase drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)] sm:text-[11px]">
              Coder · Ethical Hacker · Founder of DetoxVectors
            </p>
          </div>
        )}
      </div>

      {/* Hairline bottom progress bar */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[2px] w-full bg-white/10">
        <div
          ref={progressRef}
          className="h-full w-full origin-left bg-gradient-to-r from-[#9CA3AF] via-white to-[#D1D5DB] will-change-transform"
          style={{ transform: 'scaleX(0)' }}
        />
      </div>
    </div>
  );
}
