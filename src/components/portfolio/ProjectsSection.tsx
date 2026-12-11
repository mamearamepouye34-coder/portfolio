import { ArrowUpRight } from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';
import type { ProjectItem } from '../../data/portfolio';
import { SplitWordReveal } from './AnimatedText';
import { useInViewReveal, useParallax } from './useScrollMotion';
import VisualSlot from './VisualSlot';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

function getProjectLayout(project: ProjectItem, index: number) {
  const isOddPairSecond = index % 2 === 1;
  if (project.aspect === 'portrait') {
    return {
      colClass: isOddPairSecond ? 'lg:col-span-5 lg:mt-24' : 'lg:col-span-5',
      aspectClass: 'aspect-[4/5]',
      parallaxSpeed: 28,
    };
  }
  if (project.aspect === 'square') {
    return {
      colClass: isOddPairSecond ? 'lg:col-span-6 lg:mt-20' : 'lg:col-span-6',
      aspectClass: 'aspect-square',
      parallaxSpeed: 22,
    };
  }
  return {
    colClass: isOddPairSecond ? 'lg:col-span-7 lg:mt-20' : 'lg:col-span-7',
    aspectClass: 'aspect-[16/11]',
    parallaxSpeed: 18,
  };
}

function ProjectCard({
  project,
  onSelect,
  index,
}: {
  project: ProjectItem;
  onSelect: (project: ProjectItem) => void;
  index: number;
}) {
  const layout = getProjectLayout(project, index);
  const { ref: revealRef, isVisible } = useInViewReveal<HTMLElement>(0.12);
  const { ref: parallaxRef, offset } = useParallax<HTMLDivElement>(layout.parallaxSpeed);

  return (
    <article
      ref={revealRef}
      className={`${layout.colClass} transition-all duration-1000`}
      style={{
        transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
        transitionDelay: `${(index % 2) * 120}ms`,
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translate3d(0, 0, 0)' : 'translate3d(0, 40px, 0)',
      }}
    >
      <div
        ref={parallaxRef}
        className="will-change-transform"
        style={{ transform: `translate3d(0, ${offset.toFixed(2)}px, 0)` }}
      >
        <button
          type="button"
          onClick={() => onSelect(project)}
          data-cursor="project"
          className="group block w-full text-left focus-visible:outline-none"
        >
          <div
            className={`relative w-full overflow-hidden border border-[var(--pf-border)] ${layout.aspectClass}`}
          >
            <div
              className="h-full w-full transition-transform duration-700 will-change-transform group-hover:scale-[1.045]"
              style={{ transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)' }}
            >
              <VisualSlot
                src={project.image}
                alt={`${project.title} — ${project.category}`}
                variant={project.id}
                label={project.title}
              />
            </div>

            <div className="pointer-events-none absolute right-4 top-4 rounded-full bg-[var(--pf-bg)]/90 px-3 py-1 font-[family-name:var(--font-heading)] text-[11px] font-bold tracking-[0.16em] text-[var(--pf-fg)] backdrop-blur-sm transition-colors duration-300 group-hover:bg-[var(--pf-accent)] group-hover:text-[var(--pf-accent-fg)]">
              {project.index}
            </div>
          </div>

          <div className="mt-5 flex items-start justify-between gap-4 border-b border-[var(--pf-border)] pb-5 transition-colors duration-300 group-hover:border-[var(--pf-accent)]">
            <div>
              <div className="mb-1.5 flex items-center gap-2.5">
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-[var(--pf-accent)]" />
                <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-[var(--pf-muted)]">
                  {project.category}
                </span>
              </div>
              <h3 className="font-[family-name:var(--font-heading)] text-2xl font-bold tracking-[-0.02em] text-[var(--pf-display)] transition-colors duration-300 group-hover:text-[var(--pf-fg)] sm:text-3xl">
                {project.title}
              </h3>
              <p className="mt-2 max-w-md text-sm font-light leading-relaxed text-[var(--pf-fg)]/75 sm:text-base">
                {project.shortDescription}
              </p>
            </div>

            <span
              aria-hidden="true"
              className="mt-2 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--pf-border)] text-[var(--pf-fg)] transition-all duration-300 group-hover:border-[var(--pf-accent)] group-hover:bg-[var(--pf-accent)] group-hover:text-[var(--pf-accent-fg)]"
            >
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </div>
        </button>
      </div>
    </article>
  );
}

export default function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const { state } = usePortfolio();
  const { projects } = state;

  return (
    <section
      id="projets"
      className="relative bg-[var(--pf-bg)] py-24 sm:py-32 lg:py-44"
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-16">
        <div className="mb-16 flex flex-col justify-between gap-6 sm:mb-24 lg:flex-row lg:items-end">
          <div>
            <div className="mb-5 flex items-center gap-3">
              <span className="h-[1px] w-8 bg-[var(--pf-accent)]" />
              <span className="text-xs font-medium uppercase tracking-[0.24em] text-[var(--pf-muted)]">
                Projets sélectionnés
              </span>
            </div>
            <SplitWordReveal
              as="h2"
              text="Univers & réalisations"
              className="font-[family-name:var(--font-heading)] text-[clamp(2.2rem,5.5vw,4.8rem)] font-extrabold leading-[0.95] tracking-[-0.03em] text-[var(--pf-display)]"
            />
          </div>

          <p className="max-w-xs text-xs font-light uppercase leading-relaxed tracking-[0.18em] text-[var(--pf-muted)]">
            Sélection de projets d&apos;identité visuelle et de création digitale.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-x-10 gap-y-20 lg:grid-cols-12 lg:gap-x-14 lg:gap-y-24">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              onSelect={onSelectProject}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
