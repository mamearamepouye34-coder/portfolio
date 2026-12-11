import { useEffect, useRef } from 'react';
import { usePortfolio } from '../../context/PortfolioContext';
import { SplitLetterLine } from './AnimatedText';
import InkPoolCanvas from './InkPoolCanvas';
import { prefersReducedMotion } from './useScrollMotion';

export default function HeroSection() {
  const { state } = usePortfolio();
  const { settings } = state;
  const words = settings.marqueeWords.length > 0 ? settings.marqueeWords : ['DESIGN GRAPHIQUE'];
  const marqueeTrack = [...words, ...words, ...words, ...words];
  const trackRef = useRef<HTMLDivElement | null>(null);
  const hoveredRef = useRef(false);

  const isDark =
    settings.paletteId === 'nuit-champagne' ||
    settings.paletteId === 'noir-studio' ||
    settings.colorBg.toLowerCase() === '#0f0f11' ||
    settings.colorBg.toLowerCase() === '#121212';

  // Scroll-reactive marquee: drifts smoothly and accelerates / flips with scroll direction
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const track = trackRef.current;
    if (!track) return;

    let x = 0;
    let lastScrollY = window.scrollY;
    let boost = 0;
    let dir = 1;
    let rafId = 0;

    const tick = () => {
      const y = window.scrollY;
      const dy = y - lastScrollY;
      lastScrollY = y;

      if (Math.abs(dy) > 0.5) {
        dir = dy > 0 ? 1 : -1;
      }

      boost += (Math.min(Math.abs(dy), 80) * 0.22 - boost) * 0.1;

      if (!hoveredRef.current) {
        x -= (0.65 + boost) * dir;
      }

      const half = track.scrollWidth / 2;
      if (half > 0) {
        if (-x >= half) x += half;
        if (x > 0) x -= half;
      }

      track.style.transform = `translate3d(${x.toFixed(2)}px, 0, 0)`;
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [words.length]);

  return (
    <section
      id="accueil"
      className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-[var(--pf-bg)] pt-24 sm:pt-28"
    >
      {/* Interactive Ink Pool Stage */}
      <div className="relative flex flex-1 flex-col justify-between">
        <InkPoolCanvas isDark={isDark} accentColor={settings.colorAccent} />

        {/* Stacked uppercase typography centered over the Ink Pool */}
        <div className="pointer-events-none relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col items-center justify-center px-6 py-12 text-center sm:px-10 lg:px-16">
          <div
            className="animate-fade-soft mb-5 flex items-center gap-3 sm:mb-7"
            style={{ animationDelay: '60ms' }}
          >
            <span className="h-[1px] w-6 bg-[var(--pf-fg)]/45" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[var(--pf-fg)]/80">
              {settings.roleLabel}
            </span>
            <span className="h-[1px] w-6 bg-[var(--pf-fg)]/45" />
          </div>

          <h1 className="font-[family-name:var(--font-heading)] font-extrabold uppercase leading-[0.88] tracking-[-0.04em] text-[var(--pf-display)]">
            <span className="block text-[clamp(2.6rem,9.5vw,8.2rem)]">
              <SplitLetterLine text={settings.firstName} baseDelayMs={120} letterStepMs={30} />
            </span>
            <span className="mt-1 block text-[clamp(2.6rem,9.5vw,8.2rem)]">
              <SplitLetterLine text={settings.lastName} baseDelayMs={320} letterStepMs={30} />
              <span
                className="animate-fade-soft inline-block text-[var(--pf-accent)]"
                style={{ animationDelay: '560ms' }}
                aria-hidden="true"
              >
                .
              </span>
            </span>
          </h1>

          {/* Stacked uppercase subtitle lines */}
          <div
            className="animate-fade-soft mt-6 space-y-1 text-xs font-semibold uppercase tracking-[0.22em] text-[var(--pf-fg)]/85 sm:mt-8 sm:text-sm"
            style={{ animationDelay: '620ms' }}
          >
            <p>Design graphique &bull; UI/UX Design</p>
            <p className="text-[var(--pf-muted)]">Création digitale &amp; Identité visuelle</p>
          </div>

          {/* Interactive ink / glitter hint */}
          <p
            className="animate-fade-soft mt-8 inline-flex items-center gap-2 rounded-full border border-[var(--pf-border)] bg-[var(--pf-bg)]/80 px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.18em] text-[var(--pf-fg)]/75 backdrop-blur-sm"
            style={{ animationDelay: '760ms' }}
          >
            <span className="inline-block h-2 w-2 rounded-full bg-[var(--pf-accent)]" />
            <span>
              {isDark
                ? "Bougez pour agiter les paillettes · Cliquez pour en déposer"
                : "Bougez pour agiter l'encre · Cliquez pour en déposer"}
            </span>
          </p>
        </div>

        {/* Bottom hero row: Scroll cue + short presentation */}
        <div className="pointer-events-none relative z-10 mx-auto grid w-full max-w-[1440px] grid-cols-1 items-end gap-8 px-6 pb-8 sm:px-10 md:grid-cols-12 lg:px-16">
          <div
            className="animate-fade-soft pointer-events-auto order-2 flex items-center gap-4 md:order-1 md:col-span-5"
            style={{ animationDelay: '800ms' }}
          >
            <a
              href="#a-propos"
              aria-label="Défiler vers la section À propos"
              className="group inline-flex items-center gap-4 text-xs font-medium uppercase tracking-[0.2em] text-[var(--pf-muted)] transition-colors hover:text-[var(--pf-fg)]"
            >
              <span className="relative flex h-11 w-[1.5px] overflow-hidden bg-[var(--pf-border)]">
                <span className="animate-scroll-line h-1/2 w-full bg-[var(--pf-accent)]" />
              </span>
              <span className="transition-transform duration-300 group-hover:translate-x-1">
                Défiler
              </span>
            </a>
          </div>

          <p
            className="animate-fade-soft order-1 max-w-xl text-sm font-light leading-relaxed text-[var(--pf-fg)]/80 sm:text-base md:order-2 md:col-span-7 md:justify-self-end md:text-right"
            style={{ animationDelay: '700ms' }}
          >
            {settings.heroHeadline}
          </p>
        </div>
      </div>

      {/* Scroll-reactive horizontal marquee */}
      <div
        className="animate-fade-soft relative z-10 w-full overflow-hidden border-y border-[var(--pf-border)] bg-[var(--pf-bg)] py-5 sm:py-6"
        style={{ animationDelay: '840ms' }}
        onMouseEnter={() => {
          hoveredRef.current = true;
        }}
        onMouseLeave={() => {
          hoveredRef.current = false;
        }}
      >
        <div ref={trackRef} className="flex w-max items-center will-change-transform">
          {marqueeTrack.map((word, index) => (
            <div key={`${word}-${index}`} className="flex items-center">
              <span className="px-6 font-[family-name:var(--font-heading)] text-sm font-bold uppercase tracking-[0.22em] text-[var(--pf-fg)] sm:px-8 sm:text-base">
                {word}
              </span>
              <span
                aria-hidden="true"
                className="inline-block h-2 w-2 rotate-45 bg-[var(--pf-accent)]"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
