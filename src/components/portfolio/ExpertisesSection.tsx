import { ArrowUpRight } from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';
import { useInViewReveal } from './useScrollMotion';

export default function ExpertisesSection() {
  const { state } = usePortfolio();
  const { expertises } = state;
  const { ref, isVisible } = useInViewReveal<HTMLDivElement>(0.12);

  return (
    <section
      id="expertises"
      className="relative border-t border-[var(--pf-border)] bg-[var(--pf-bg)] py-24 sm:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-16">
        <div className="mb-14 flex flex-col justify-between gap-4 sm:mb-20 sm:flex-row sm:items-end">
          <div className="flex items-center gap-3">
            <span className="h-[1px] w-8 bg-[var(--pf-accent)]" />
            <span className="text-xs font-medium uppercase tracking-[0.24em] text-[var(--pf-muted)]">
              Expertises
            </span>
          </div>
          <p className="text-xs uppercase tracking-[0.2em] text-[var(--pf-muted)]">
            Savoir-faire &amp; champs de création
          </p>
        </div>

        <div ref={ref} className="divide-y divide-[var(--pf-border)] border-y border-[var(--pf-border)]">
          {expertises.map((item, idx) => (
            <div
              key={item.id}
              data-cursor="link"
              className="group relative flex flex-col justify-between gap-3 py-7 transition-colors duration-500 sm:flex-row sm:items-center sm:py-10"
              style={{
                transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
                transitionDelay: `${idx * 75}ms`,
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'translate3d(0, 0, 0)' : 'translate3d(0, 28px, 0)',
              }}
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 w-1 origin-left scale-y-0 bg-[var(--pf-accent)] transition-transform duration-500 group-hover:scale-y-100"
                style={{ transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)' }}
              />

              <div className="flex items-baseline gap-5 transition-transform duration-500 group-hover:translate-x-4 sm:gap-10">
                <span className="font-[family-name:var(--font-heading)] text-xs font-bold tracking-[0.2em] text-[var(--pf-accent)] sm:text-sm">
                  {item.index}
                </span>
                <h2 className="font-[family-name:var(--font-heading)] text-[clamp(1.75rem,4.8vw,4.25rem)] font-bold leading-none tracking-[-0.03em] text-[var(--pf-display)] transition-colors duration-300 group-hover:text-[var(--pf-fg)]">
                  {item.title}
                </h2>
              </div>

              <div className="flex items-center justify-between gap-6 pl-9 sm:justify-end sm:pl-0">
                <span className="text-xs font-normal uppercase tracking-[0.18em] text-[var(--pf-muted)] transition-colors duration-300 group-hover:text-[var(--pf-fg)]">
                  {item.tag}
                </span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="h-5 w-5 text-[var(--pf-fg)]/35 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--pf-accent)]"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
