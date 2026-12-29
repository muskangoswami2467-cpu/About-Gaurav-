import { Lock, RotateCcw } from 'lucide-react';

export type ViewMode = 'showcase' | 'admin';

interface NavbarProps {
  viewMode: ViewMode;
  onSelectView: (mode: ViewMode) => void;
  onReplayIntro: () => void;
}

export function Navbar({ viewMode, onSelectView, onReplayIntro }: NavbarProps) {
  const scrollToSection = (id: string) => {
    if (viewMode !== 'showcase') {
      onSelectView('showcase');
      window.setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }, 120);
      return;
    }
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#232329] bg-[#060608]/88 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-6 px-5 py-3.5 md:px-10">
        {/* Zone 1: Clean Silver Monogram Mark (no repeated UP-51) */}
        <button
          type="button"
          onClick={() => {
            onSelectView('showcase');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="silver-chrome-text font-display text-3xl font-black tracking-[0.14em] uppercase whitespace-nowrap shrink-0"
        >
          GG
        </button>

        {/* Zone 2: Clean single-line navigation links */}
        <nav className="hidden lg:flex items-center gap-7 text-[11px] font-semibold tracking-[0.18em] text-[#9CA3AF] uppercase">
          {[
            { id: 'aura', label: 'Hero' },
            { id: 'cyber', label: 'Arsenal' },
            { id: 'story', label: 'About' },
            { id: 'banners', label: 'Gallery' },
            { id: 'projects', label: 'Projects' },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => scrollToSection(item.id)}
              className="relative whitespace-nowrap shrink-0 py-1 transition-colors hover:text-[#FFFFFF] after:absolute after:right-0 after:bottom-0 after:left-0 after:h-[1px] after:scale-x-0 after:bg-[#E5E7EB] after:transition-transform after:duration-200 hover:after:scale-x-100"
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Zone 3: Replay Intro + Admin */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onReplayIntro}
            title="Replay intro video"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#EF4444]/65 bg-[#DC2626]/20 px-3.5 py-2 font-mono text-[10px] font-semibold tracking-[0.14em] text-white uppercase whitespace-nowrap shrink-0 transition-colors hover:bg-[#DC2626]"
          >
            <RotateCcw className="h-3 w-3" />
            <span className="hidden sm:inline">Replay</span>
          </button>

          <button
            type="button"
            onClick={() => onSelectView(viewMode === 'admin' ? 'showcase' : 'admin')}
            className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-[11px] font-bold tracking-[0.12em] uppercase whitespace-nowrap shrink-0 transition-colors ${
              viewMode === 'admin'
                ? 'border-[#EF4444] bg-[#B91C1C] text-white'
                : 'border-[#EF4444] bg-[#DC2626] text-white hover:bg-[#B91C1C]'
            }`}
          >
            <Lock className="h-3 w-3" />
            {viewMode === 'admin' ? 'Back' : 'Admin'}
          </button>
        </div>
      </div>
    </header>
  );
}
