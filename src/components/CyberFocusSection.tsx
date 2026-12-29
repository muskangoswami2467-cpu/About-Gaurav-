import { Code2, Eye, Shield, Terminal } from 'lucide-react';

const FOCUS_STRIPS = [
  {
    title: 'Full-Stack Coding',
    text: 'Turning raw ideas into fast, clean, responsive websites built from scratch.',
    image: '/src/assets/images/cyber_aura_glitch_1798511870787.jpg',
    href: '#projects',
    cta: 'View Builds',
    icon: Code2,
  },
  {
    title: 'Ethical Hacking',
    text: 'Understanding how systems break so I can learn to protect them the right way.',
    image: '/assets/aistudio/bba5252a250579eb924a6a21b2535354_255f5e6a.jpg',
    href: '#banners',
    cta: 'Explore Visuals',
    icon: Terminal,
  },
  {
    title: 'Cybersecurity',
    text: 'Studying networks, digital defense, and real-world account protection.',
    image: '/src/assets/images/cyber_aura_shield_1798511870600.jpg',
    href: '#story',
    cta: 'Read About',
    icon: Shield,
  },
  {
    title: 'Silent Focus',
    text: 'Spotting patterns early, staying patient, and letting results carry the weight.',
    image: '/src/assets/images/cyber_aura_clock_1798511870543.jpg',
    href: '#banners',
    cta: 'See Gallery',
    icon: Eye,
  },
];

export function CyberFocusSection() {
  return (
    <section id="cyber" className="relative z-10 w-full scroll-mt-24 border-b border-[#232329] bg-[#0D0D10]">
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 divide-y divide-[#232329] sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
        {FOCUS_STRIPS.map((item, idx) => {
          const Icon = item.icon;
          return (
            <a
              key={item.title}
              href={item.href}
              className="banner-sheen group relative flex min-h-[285px] flex-col justify-between overflow-hidden p-7 transition-all duration-300 md:min-h-[320px] md:p-8"
            >
              <img
                src={item.image}
                alt={item.title}
                referrerPolicy="no-referrer"
                className="animate-ken-burns absolute inset-0 h-full w-full object-cover opacity-72 brightness-[0.72] contrast-[1.22] saturate-[1.12] transition-transform duration-700 ease-out group-hover:scale-110 group-hover:opacity-88"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#030305]/97 via-[#030305]/70 to-[#030305]/80"
              />

              <div className="relative z-10 flex items-start gap-3.5">
                <Icon
                  className="mt-0.5 h-7 w-7 shrink-0 text-[#E5E7EB] transition-transform duration-300 group-hover:scale-110"
                  strokeWidth={1.6}
                />
                <div>
                  <h3
                    className="banner-text-glide silver-chrome-text animate-text-drift font-display text-3xl font-black tracking-wide uppercase leading-[0.95]"
                    style={{ animationDelay: `${idx * 90}ms` }}
                  >
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-[13px] leading-relaxed text-[#D1D5DB]">
                    {item.text}
                  </p>
                </div>
              </div>

              <span className="relative z-10 mt-6 inline-flex w-fit items-center justify-center rounded-full bg-[#DC2626] px-4 py-2 font-mono text-[10px] font-bold tracking-[0.16em] text-white uppercase shadow-[0_6px_18px_rgba(220,38,38,0.35)] transition-colors duration-200 group-hover:bg-[#B91C1C]">
                {item.cta}
              </span>
            </a>
          );
        })}
      </div>
    </section>
  );
}
