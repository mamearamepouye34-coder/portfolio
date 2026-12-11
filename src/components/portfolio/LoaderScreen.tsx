import { useEffect, useState } from 'react';
import { usePortfolio } from '../../context/PortfolioContext';
import { prefersReducedMotion } from './useScrollMotion';

const SESSION_KEY = 'map_portfolio_loaded_v1';

/**
 * Editorial loading curtain inspired by liquid ink drops,
 * rendered strictly in the active portfolio palette (#FFFFFF / #171717 / #F28C82).
 */
export default function LoaderScreen() {
  const { state } = usePortfolio();
  const { settings } = state;

  const [shouldShow, setShouldShow] = useState(() => {
    if (typeof window === 'undefined') return false;
    if (prefersReducedMotion()) return false;
    try {
      return window.sessionStorage.getItem(SESSION_KEY) !== '1';
    } catch {
      return false;
    }
  });

  const [progress, setProgress] = useState(0);
  const [lifting, setLifting] = useState(false);

  useEffect(() => {
    if (!shouldShow) return;

    document.body.style.overflow = 'hidden';
    const start = performance.now();
    const minDuration = 1150;
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / minDuration);
      // Smooth easeOutQuart progression
      const eased = 1 - Math.pow(1 - t, 3);
      const pct = Math.min(100, Math.round(eased * 100));
      setProgress(pct);

      if (t < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        try {
          window.sessionStorage.setItem(SESSION_KEY, '1');
        } catch {
          // Ignore storage errors
        }
        window.setTimeout(() => {
          setLifting(true);
          document.body.style.overflow = '';
          window.setTimeout(() => setShouldShow(false), 750);
        }, 180);
      }
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      document.body.style.overflow = '';
    };
  }, [shouldShow]);

  if (!shouldShow) return null;

  const p = progress / 100;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-between px-6 py-10 transition-transform duration-700 ${
        lifting ? '-translate-y-full' : 'translate-y-0'
      }`}
      style={{
        backgroundColor: 'var(--pf-bg)',
        color: 'var(--pf-fg)',
        transitionTimingFunction: 'cubic-bezier(0.7, 0, 0.2, 1)',
      }}
    >
      {/* Top signature */}
      <div className="flex w-full max-w-[1440px] items-center justify-between text-xs font-medium uppercase tracking-[0.22em]">
        <span>
          {settings.firstName} {settings.lastName}
        </span>
        <span className="text-[var(--pf-muted)]">Portfolio</span>
      </div>

      {/* Center gooey orbiting salmon drops */}
      <div className="relative flex flex-col items-center justify-center">
        <svg viewBox="-100 -100 200 200" className="h-44 w-44 sm:h-52 sm:w-52">
          <defs>
            <filter id="pf-goo" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur in="SourceGraphic" stdDeviation="7" result="blur" />
              <feColorMatrix
                in="blur"
                mode="matrix"
                values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -9"
                result="goo"
              />
            </filter>
          </defs>
          <g filter="url(#pf-goo)" fill="var(--pf-accent)">
            {[0, 1, 2, 3, 4].map((idx) => {
              const angle = idx * ((Math.PI * 2) / 5) + p * Math.PI * 2.2;
              const orbit = (1 - p * 0.85) * 34;
              const cx = Math.cos(angle) * orbit;
              const cy = Math.sin(angle) * orbit;
              const r = 10 + p * 18;
              return <circle key={idx} cx={cx} cy={cy} r={r} />;
            })}
            <circle cx={0} cy={0} r={14 + p * 22} />
          </g>
        </svg>

        <div className="mt-4 font-[family-name:var(--font-heading)] text-4xl font-extrabold tracking-tight tabular-nums sm:text-5xl">
          {String(progress).padStart(2, '0')}
        </div>
      </div>

      {/* Bottom editorial micro-caption */}
      <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.24em] text-[var(--pf-muted)]">
        <span className="inline-block h-2 w-2 rounded-full bg-[var(--pf-accent)]" />
        <span>Chargement de l&apos;expérience</span>
      </div>
    </div>
  );
}
