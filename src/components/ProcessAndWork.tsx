import { useEffect, useState } from 'react';
import { Github, X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';
import type { LiveProject } from '../lib/portfolioService';

function ProjectCard({
  project,
  index,
  onOpen,
}: {
  project: ProjectItem;
  index: number;
  onOpen: (project: ProjectItem) => void;
}) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div className="group flex flex-col overflow-hidden border border-[#232329] bg-[#0D0D10] text-[#E5E7EB] transition-all duration-300 hover:-translate-y-1 hover:border-[#E5E7EB]/65 hover:shadow-[0_14px_38px_rgba(255,255,255,0.06)]">
      <button
        type="button"
        onClick={() => onOpen(project)}
        data-cursor="expand"
        className="relative block aspect-square w-full overflow-hidden bg-[#060608] text-left focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#E5E7EB]"
      >
        {imgFailed ? (
          <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
            <span className="font-display text-2xl font-black text-[#E5E7EB] uppercase">
              {project.title}
            </span>
          </div>
        ) : (
          <img
            src={project.image}
            alt={`${project.title} cover`}
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="animate-ken-burns h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
          />
        )}
        {index === 0 && (
          <span className="pointer-events-none absolute top-3 left-3 border border-[#E5E7EB]/45 bg-[#060608]/80 px-2.5 py-1 font-mono text-[9px] font-bold tracking-[0.16em] text-[#E5E7EB] uppercase backdrop-blur-sm">
            Featured
          </span>
        )}
      </button>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="banner-text-glide silver-chrome-text font-display text-3xl font-black tracking-wide uppercase leading-none">
          {project.title}
        </h3>
        <p className="mt-1.5 font-mono text-[11px] font-semibold tracking-[0.14em] text-[#9CA3AF] uppercase">
          {project.category} · {project.year}
        </p>
        <p className="mt-3 line-clamp-2 text-[13px] leading-relaxed text-[#9CA3AF]">
          {project.summary}
        </p>

        <div className="mt-auto flex items-center justify-between gap-3 border-t border-[#232329] pt-4">
          <span className="font-mono text-[10px] tracking-[0.14em] text-[#6B7280] uppercase">
            {project.filterGroup}
          </span>
          <button
            type="button"
            onClick={() => onOpen(project)}
            className="inline-flex items-center justify-center rounded-full bg-[#DC2626] px-4 py-1.5 font-mono text-[10px] font-bold tracking-[0.14em] text-white uppercase transition-colors hover:bg-[#B91C1C]"
          >
            View
          </button>
        </div>
      </div>
    </div>
  );
}

function ProjectModal({
  project,
  onClose,
}: {
  project: ProjectItem | null;
  onClose: () => void;
}) {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-[90] flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto border border-[#E5E7EB]/30 bg-[#0D0D10] text-[#E5E7EB]"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="absolute top-3 right-3 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-[#DC2626] text-white transition-colors hover:bg-[#B91C1C]"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="aspect-[4/3] w-full overflow-hidden border-b border-[#232329] bg-[#060608]">
          <img
            src={project.image}
            alt={project.title}
            referrerPolicy="no-referrer"
            className="animate-ken-burns h-full w-full object-cover object-top"
          />
        </div>

        <div className="p-6 md:p-8">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3
              id="project-modal-title"
              className="silver-chrome-text font-display text-4xl font-black tracking-wide uppercase"
            >
              {project.title}
            </h3>
            <span className="font-mono text-xs text-[#9CA3AF]">
              {project.category} · {project.year}
            </span>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-[#E5E7EB]/85">
            {project.summary}
          </p>

          {project.challenge && (
            <div className="mt-5 border-t border-[#232329] pt-4">
              <p className="font-mono text-[10px] font-semibold tracking-[0.16em] text-[#E5E7EB] uppercase">
                Highlight
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-[#9CA3AF]">
                {project.challenge}
              </p>
            </div>
          )}

          {project.stack.length > 0 && (
            <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-[#232329] pt-4 font-mono text-xs text-[#9CA3AF]">
              {project.stack.map((tech, idx) => (
                <span key={tech} className="inline-flex items-center gap-3">
                  <span>{tech}</span>
                  {idx < project.stack.length - 1 && (
                    <span aria-hidden="true" className="text-[#6B7280]">·</span>
                  )}
                </span>
              ))}
            </div>
          )}

          <div className="mt-7 flex flex-wrap items-center gap-3">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center rounded-full bg-[#DC2626] px-6 py-2.5 font-mono text-xs font-bold tracking-[0.12em] text-white uppercase transition-colors hover:bg-[#B91C1C]"
              >
                Open Live
              </a>
            )}
            {project.sourceUrl && (
              <a
                href={project.sourceUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#EF4444]/65 bg-[#DC2626]/15 px-5 py-2.5 font-mono text-xs font-semibold tracking-[0.12em] text-white uppercase transition-colors hover:bg-[#DC2626]"
              >
                Source <Github className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export function ProjectsShowcase({ projects }: { projects: LiveProject[] }) {
  const [filter, setFilter] = useState<'all' | 'web' | 'ui' | 'app'>('all');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const visibleProjects =
    filter === 'all' ? projects : projects.filter((p) => p.filterGroup === filter);

  return (
    <section
      id="projects"
      className="relative z-10 w-full scroll-mt-24 bg-[#060608] py-16 text-[#E5E7EB] md:py-20"
    >
      <div className="mx-auto max-w-[1280px] px-5 md:px-10">
        <div className="reveal-item">
          <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="banner-text-glide animate-tracking-pulse font-mono text-xs font-semibold text-[#9CA3AF] uppercase">
                Selected Work
              </p>
              <h2 className="silver-chrome-text animate-text-drift mt-1 font-display text-5xl font-black tracking-wide uppercase sm:text-6xl">
                Featured Projects
              </h2>
              <div className="silver-hairline-flow mt-2 h-[2px] w-24" />
            </div>

            <div className="flex items-center gap-1 border border-[#232329] bg-[#0D0D10] p-1">
              {(['all', 'web', 'ui', 'app'] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setFilter(tab)}
                  className={`px-4 py-1.5 font-mono text-[10px] font-bold tracking-[0.14em] uppercase whitespace-nowrap shrink-0 transition-colors ${
                    filter === tab
                      ? 'bg-[#DC2626] text-white'
                      : 'text-[#9CA3AF] hover:text-white'
                  }`}
                >
                  {tab === 'all' ? 'All' : tab}
                </button>
              ))}
            </div>
          </div>

          {visibleProjects.length === 0 ? (
            <div className="border border-[#232329] bg-[#0D0D10] p-12 text-center text-sm text-[#9CA3AF]">
              No projects under this category yet.
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {visibleProjects.map((project, idx) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  index={idx}
                  onOpen={setActiveProject}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </section>
  );
}
