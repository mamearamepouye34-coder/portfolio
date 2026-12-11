import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';
import type { ProjectItem } from '../../data/portfolio';
import VisualSlot from './VisualSlot';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onSelectProject: (project: ProjectItem) => void;
}

export default function ProjectModal({
  project,
  onClose,
  onSelectProject,
}: ProjectModalProps) {
  const { state } = usePortfolio();
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    if (!project) {
      setEntered(false);
      return;
    }

    const frame = window.requestAnimationFrame(() => setEntered(true));
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.cancelAnimationFrame(frame);
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const items = state.projects;
  const currentIndex = items.findIndex((item) => item.id === project.id);
  const prevProject = items[(currentIndex - 1 + items.length) % items.length];
  const nextProject = items[(currentIndex + 1) % items.length];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-[80] flex items-end justify-center sm:items-center"
    >
      <div
        onClick={onClose}
        className={`fixed inset-0 bg-[#171717]/65 backdrop-blur-sm transition-opacity duration-500 ${
          entered ? 'opacity-100' : 'opacity-0'
        }`}
      />

      <div
        className={`relative z-10 max-h-[92vh] w-full max-w-5xl overflow-y-auto bg-[var(--pf-bg)] text-[var(--pf-fg)] shadow-2xl transition-all duration-500 sm:mx-6 ${
          entered
            ? 'translate-y-0 scale-100 opacity-100'
            : 'translate-y-10 scale-[0.98] opacity-0'
        }`}
        style={{ transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)' }}
      >
        <div className="sticky top-0 z-20 flex items-center justify-between border-b border-[var(--pf-border)] bg-[var(--pf-bg)]/92 px-6 py-4 backdrop-blur-md sm:px-10">
          <div className="flex items-center gap-3">
            <span className="font-[family-name:var(--font-heading)] text-xs font-bold tracking-[0.2em] text-[var(--pf-accent)]">
              {project.index}
            </span>
            <span className="text-xs uppercase tracking-[0.2em] text-[var(--pf-muted)]">
              {project.category}
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer la fiche projet"
            className="group inline-flex items-center gap-2 rounded-full border border-[var(--pf-border)] px-4 py-1.5 text-xs font-medium uppercase tracking-[0.16em] text-[var(--pf-fg)] transition-colors hover:border-[var(--pf-accent)] hover:bg-[var(--pf-accent)] hover:text-[var(--pf-accent-fg)]"
          >
            <span>Fermer</span>
            <X className="h-3.5 w-3.5 transition-transform duration-300 group-hover:rotate-90" />
          </button>
        </div>

        <div className="px-6 py-10 sm:px-10 sm:py-14">
          <h2
            id="project-modal-title"
            className="font-[family-name:var(--font-heading)] text-[clamp(2.2rem,6vw,4.5rem)] font-extrabold leading-[0.95] tracking-[-0.03em] text-[var(--pf-display)]"
          >
            {project.title}
          </h2>
          <p className="mt-4 max-w-2xl text-lg font-light leading-relaxed text-[var(--pf-fg)]/80">
            {project.shortDescription}
          </p>

          <div className="mt-10 aspect-[16/10] w-full overflow-hidden border border-[var(--pf-border)]">
            <VisualSlot
              src={project.image}
              alt={`${project.title} — visuel principal`}
              variant={project.id}
              label={`${project.title} — Visuel principal`}
            />
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 border-b border-[var(--pf-border)] pb-10 md:grid-cols-12">
            <div className="md:col-span-7">
              <p className="mb-2 text-[11px] font-medium uppercase tracking-[0.22em] text-[var(--pf-accent)]">
                Note de projet
              </p>
              <p className="text-base font-light leading-relaxed text-[var(--pf-fg)]/80">
                {project.editorialNote}
              </p>
            </div>

            <div className="space-y-5 md:col-span-5 md:border-l md:border-[var(--pf-border)] md:pl-8">
              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[var(--pf-muted)]">
                  Contexte
                </p>
                <p className="mt-1 text-sm font-medium text-[var(--pf-fg)]">
                  {project.meta.context}
                </p>
              </div>
              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[var(--pf-muted)]">
                  Champs explorés
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {project.meta.deliverables.map((item) => (
                    <span
                      key={item}
                      className="border border-[var(--pf-border)] px-3 py-1 text-xs text-[var(--pf-fg)]/80"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {project.gallery.map((imgSrc, idx) => (
              <div
                key={idx}
                className="aspect-[4/3] overflow-hidden border border-[var(--pf-border)]"
              >
                <VisualSlot
                  src={imgSrc}
                  alt={`${project.title} — visuel complémentaire ${idx + 1}`}
                  variant="gallery"
                  label={`${project.title} — Visuel 0${idx + 2}`}
                  imgClassName="object-contain bg-white p-2"
                />
              </div>
            ))}
          </div>

          {items.length > 1 && (
            <div className="mt-12 flex items-center justify-between border-t border-[var(--pf-border)] pt-8">
              <button
                type="button"
                onClick={() => onSelectProject(prevProject)}
                className="group inline-flex items-center gap-3 text-xs font-medium uppercase tracking-[0.18em] text-[var(--pf-muted)] transition-colors hover:text-[var(--pf-fg)]"
              >
                <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1 group-hover:text-[var(--pf-accent)]" />
                <span>{prevProject.title}</span>
              </button>

              <button
                type="button"
                onClick={() => onSelectProject(nextProject)}
                className="group inline-flex items-center gap-3 text-xs font-medium uppercase tracking-[0.18em] text-[var(--pf-muted)] transition-colors hover:text-[var(--pf-fg)]"
              >
                <span>{nextProject.title}</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-[var(--pf-accent)]" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
