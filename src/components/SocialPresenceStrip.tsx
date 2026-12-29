import { Instagram, Send } from 'lucide-react';
import type { SiteSettings } from '../lib/portfolioService';

/**
 * Ultra-minimal clean footer: ONLY username + Instagram & Telegram icons (editable live from Admin Panel).
 */
export function SocialPresenceStrip({ settings }: { settings: SiteSettings }) {
  const instaHandle = (settings.instagramHandle || '@gauravgoswami').trim();
  const instaHref =
    settings.instagramUrl?.trim() ||
    `https://instagram.com/${instaHandle.replace(/^@/, '')}`;

  const tgHandle = (settings.telegramHandle || instaHandle).trim();
  const tgHref =
    settings.telegramUrl?.trim() ||
    `https://t.me/${tgHandle.replace(/^@/, '')}`;

  return (
    <footer
      id="contact"
      className="relative z-10 w-full scroll-mt-24 border-t border-[#232329] bg-[#060608] py-10"
    >
      <div className="mx-auto flex max-w-[1280px] flex-col items-center justify-center gap-4 px-5 text-center sm:flex-row sm:gap-6 md:px-10">
        <span className="silver-chrome-text font-display text-2xl font-black tracking-[0.08em] sm:text-3xl">
          {instaHandle}
        </span>

        <div className="flex items-center gap-3.5">
          <a
            href={instaHref}
            target="_blank"
            rel="noreferrer"
            aria-label={`Instagram ${instaHandle}`}
            title={`Instagram · ${instaHandle}`}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-[#EF4444]/70 bg-[#DC2626] text-white shadow-[0_6px_20px_rgba(220,38,38,0.38)] transition-all hover:scale-105 hover:bg-[#B91C1C]"
          >
            <Instagram className="h-5 w-5" />
          </a>

          <a
            href={tgHref}
            target="_blank"
            rel="noreferrer"
            aria-label={`Telegram ${tgHandle}`}
            title={`Telegram · ${tgHandle}`}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-[#EF4444]/70 bg-[#DC2626] text-white shadow-[0_6px_20px_rgba(220,38,38,0.38)] transition-all hover:scale-105 hover:bg-[#B91C1C]"
          >
            <Send className="h-5 w-5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
