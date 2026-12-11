import { useEffect, useRef } from 'react';
import { usePortfolio } from '../../context/PortfolioContext';
import { SplitLetterLine } from './AnimatedText';
import { prefersReducedMotion } from './useScrollMotion';

export default function HeroSection() {
  const { state } = usePortfolio();
  const { settings } = state;
  const words = settings.marqueeWords.length > 0 ? settings.marqueeWords : ['DESIGN GRAPHIQUE'];
  const marqueeTrack = [...words, ...words, ...words, ...words];
  const trackRef = useRef<HTMLDivElement | null>(null);
  const hoveredRef = useRef(false);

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
      className="relative flex min-h-screen flex-col justify-between bg-[var(--pf-bg)] pt-28 sm:pt-32"
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-center px-6 py-10 sm:px-10 lg:px-16">
        <div
          className="animate-fade-soft mb-8 flex items-center gap-3 sm:mb-12"
          style={{ animationDelay: '60ms' }}
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--pf-accent)] opacity-70" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[var(--pf-accent)]" />
          </span>
          <span className="text-xs font-medium uppercase tracking-[0.22em] text-[var(--pf-muted)]">
            {settings.roleLabel}
          </span>
        </div>

        <h1 className="font-[family-name:var(--font-heading)] font-extrabold uppercase leading-[0.88] tracking-[-0.04em] text-[var(--pf-fg)]">
          <span className="block text-[clamp(2.7rem,10.2vw,8.5rem)]">
            <SplitLetterLine text={settings.firstName} baseDelayMs={120} letterStepMs={32} />
          </span>
          <span className="mt-1 block text-[clamp(2.7rem,10.2vw,8.5rem)] sm:ml-[10%] lg:ml-[14%]">
            <SplitLetterLine text={settings.lastName} baseDelayMs={340} letterStepMs={32} />
            <span
              className="animate-fade-soft inline-block text-[var(--pf-accent)]"
              style={{ animationDelay: '580ms' }}
              aria-hidden="true"
            >
              .
            </span>
          </span>
        </h1>

        <div className="mt-14 grid grid-cols-1 items-end gap-10 md:mt-20 md:grid-cols-12">
          <div
            className="animate-fade-soft order-2 flex items-center gap-4 md:order-1 md:col-span-5"
            style={{ animationDelay: '720ms' }}
          >
            <a
              href="#a-propos"
              aria-label="Défiler vers la section À propos"
              className="group inline-flex items-center gap-4 text-xs font-medium uppercase tracking-[0.2em] text-[var(--pf-muted)] transition-colors hover:text-[var(--pf-fg)]"
            >
              <span className="relative flex h-12 w-[1.5px] overflow-hidden bg-[var(--pf-border)]">
                <span className="animate-scroll-line h-1/2 w-full bg-[var(--pf-accent)]" />
              </span>
              <span className="transition-transform duration-300 group-hover:translate-x-1">
                Défiler
              </span>
            </a>
          </div>

          <p
            className="animate-fade-soft order-1 max-w-xl text-base font-light leading-relaxed text-[var(--pf-fg)]/80 sm:text-lg md:order-2 md:col-span-7 md:justify-self-end md:text-xl"
            style={{ animationDelay: '560ms' }}
          >
            {settings.heroHeadline}
          </p>
        </div>
      </div>

      {/* Scroll-reactive horizontal marquee */}
      <div
        className="animate-fade-soft w-full overflow-hidden border-y border-[var(--pf-border)] bg-[var(--pf-bg)] py-5 sm:py-6"
        style={{ animationDelay: '780ms' }}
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
