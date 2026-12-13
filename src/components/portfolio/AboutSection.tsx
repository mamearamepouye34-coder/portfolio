import { useState, type MouseEvent } from 'react';
import { Download } from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';
import { downloadFile } from '../../lib/downloadFile';
import { ScrollScrubPhrase, SplitWordReveal } from './AnimatedText';
import { useInViewReveal, useParallax } from './useScrollMotion';
import VisualSlot from './VisualSlot';

export default function AboutSection() {
  const { state } = usePortfolio();
  const { settings } = state;
  const { ref: parallaxRef, offset } = useParallax<HTMLDivElement>(26);
  const { ref: bioRef, isVisible: bioVisible } = useInViewReveal<HTMLDivElement>(0.2);
  const [cvNotice, setCvNotice] = useState(false);

  return (
    <section
      id="a-propos"
      className="relative bg-[var(--pf-bg)] py-24 sm:py-32 lg:py-44"
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-16">
        <div className="mb-10 flex items-center gap-3 sm:mb-14">
          <span className="h-[1px] w-8 bg-[var(--pf-accent)]" />
          <span className="text-xs font-medium uppercase tracking-[0.24em] text-[var(--pf-muted)]">
            À propos
          </span>
        </div>

        <div className="mb-16 max-w-5xl sm:mb-24">
          <ScrollScrubPhrase
            text={settings.aboutStatement}
            className="font-[family-name:var(--font-heading)] text-[clamp(1.85rem,4.5vw,3.9rem)] font-bold leading-[1.08] tracking-[-0.025em] text-[var(--pf-display)]"
          />
        </div>

        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5 lg:col-start-1">
            <div
              ref={parallaxRef}
              className="group relative mx-auto max-w-md will-change-transform lg:mx-0 lg:max-w-none"
              style={{
                transform: `translate3d(0, ${offset.toFixed(2)}px, 0)`,
              }}
            >
              {/* Decorative accent circle behind top-left corner */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-5 -top-5 h-24 w-24 rounded-full bg-[var(--pf-accent)] transition-transform duration-700 group-hover:scale-105 sm:-left-8 sm:-top-8 sm:h-32 sm:w-32"
                style={{ transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)' }}
              />

              {/* Offset architectural rectangle outline behind bottom-right corner */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-4 -right-4 left-6 top-6 border-[1.5px] border-[var(--pf-fg)] transition-transform duration-700 group-hover:translate-x-1 group-hover:translate-y-1 sm:-bottom-5 sm:-right-5"
                style={{ transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)' }}
              />

              {/* Framed portrait */}
              <div className="relative z-10 border border-[var(--pf-border)] bg-[var(--pf-bg)] p-2.5 sm:p-3.5">
                <div className="relative aspect-[4/5] w-full overflow-hidden">
                  <VisualSlot
                    src={settings.portraitImage}
                    alt={`Portrait de ${settings.firstName} ${settings.lastName}`}
                    variant="portrait"
                    label={settings.portraitCaption}
                    imgClassName="object-top transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </div>
              </div>

              <div className="relative z-10 mt-6 flex items-center justify-between text-[11px] uppercase tracking-[0.2em] text-[var(--pf-muted)]">
                <span>{settings.portraitCaption}</span>
                <span className="h-2.5 w-2.5 rounded-full bg-[var(--pf-accent)]" />
              </div>
            </div>
          </div>

          <div ref={bioRef} className="lg:col-span-6 lg:col-start-7">
            <div className="max-w-xl space-y-6">
              <div className="flex items-center gap-3">
                <span className="h-[1px] w-6 bg-[var(--pf-accent)]" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[var(--pf-accent)]">
                  Qui suis-je ?
                </span>
              </div>

              <SplitWordReveal
                as="h3"
                text="Je crée, j'explore, j'imagine."
                className="font-[family-name:var(--font-heading)] text-[clamp(1.75rem,3.4vw,2.75rem)] font-bold leading-[1.08] tracking-[-0.025em] text-[var(--pf-fg)]"
                delayStepMs={22}
              />

              <div className="space-y-4 pt-1">
                {settings.bioParagraphs.slice(0, -1).map((paragraph, idx) => (
                  <p
                    key={idx}
                    className={`leading-[1.75] transition-all duration-700 ${
                      idx === 0
                        ? 'text-base font-normal text-[var(--pf-fg)] sm:text-lg'
                        : 'text-base font-light text-[var(--pf-fg)]/75'
                    }`}
                    style={{
                      transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
                      transitionDelay: `${180 + idx * 100}ms`,
                      opacity: bioVisible ? 1 : 0,
                      transform: bioVisible ? 'translate3d(0, 0, 0)' : 'translate3d(0, 16px, 0)',
                    }}
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              {settings.bioParagraphs.length > 1 && (
                <div
                  className="relative overflow-hidden border-y border-[var(--pf-border)] py-3 transition-opacity duration-700"
                  style={{
                    transitionDelay: '420ms',
                    opacity: bioVisible ? 1 : 0,
                  }}
                >
                  <div className="animate-marquee flex w-max items-center gap-8 whitespace-nowrap">
                    {[0, 1].map((dup) => (
                      <div key={dup} className="flex items-center gap-8">
                        <span className="text-xs font-medium uppercase tracking-[0.18em] text-[var(--pf-fg)]/85">
                          {settings.bioParagraphs[settings.bioParagraphs.length - 1]}
                        </span>
                        <span className="h-1.5 w-1.5 rounded-full bg-[var(--pf-accent)]" />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div
                className="flex flex-wrap items-center gap-5 pt-2 transition-all duration-700"
                style={{
                  transitionDelay: '480ms',
                  opacity: bioVisible ? 1 : 0,
                }}
              >
                {settings.cvUrl ? (
                  <a
                    href={settings.cvUrl}
                    download="CV-Mame-Arame-Pouye.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e: MouseEvent<HTMLAnchorElement>) => {
                      e.preventDefault();
                      void downloadFile(settings.cvUrl, 'CV-Mame-Arame-Pouye.pdf');
                    }}
                    className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full border border-[var(--pf-fg)] bg-[var(--pf-fg)] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--pf-bg)] transition-colors duration-300 hover:border-[var(--pf-accent)] hover:text-[var(--pf-accent-fg)]"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 translate-y-full bg-[var(--pf-accent)] transition-transform duration-500 group-hover:translate-y-0"
                      style={{ transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)' }}
                    />
                    <Download className="relative z-10 h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
                    <span className="relative z-10">
                      {settings.cvLabel || 'Télécharger mon CV'}
                    </span>
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setCvNotice(true);
                      window.setTimeout(() => setCvNotice(false), 3000);
                    }}
                    className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full border border-[var(--pf-fg)] bg-[var(--pf-fg)] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--pf-bg)] transition-colors duration-300 hover:border-[var(--pf-accent)] hover:text-[var(--pf-accent-fg)]"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 translate-y-full bg-[var(--pf-accent)] transition-transform duration-500 group-hover:translate-y-0"
                      style={{ transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)' }}
                    />
                    <Download className="relative z-10 h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
                    <span className="relative z-10">
                      {settings.cvLabel || 'Télécharger mon CV'}
                    </span>
                  </button>
                )}

                {cvNotice && (
                  <span className="text-xs text-[var(--pf-muted)]">
                    Importez votre CV dans l&apos;espace Admin (/admin).
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
