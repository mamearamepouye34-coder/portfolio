import { useEffect, useRef, useState } from 'react';
import { prefersReducedMotion } from './useScrollMotion';

type CursorMode = 'default' | 'link' | 'project' | 'accent-area';

const TRAIL_COUNT = 6;

/**
 * Liquid gooey trailing cursor in #F28C82 / #171717 inspired by editorial ink physics.
 * Active only on fine pointer desktop devices; respects reduced motion.
 */
export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState<CursorMode>('default');
  const dotRef = useRef<HTMLDivElement | null>(null);
  const pillRef = useRef<HTMLDivElement | null>(null);
  const circlesRef = useRef<Array<SVGCircleElement | null>>([]);

  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    if (!finePointer.matches || prefersReducedMotion()) {
      return;
    }

    setEnabled(true);
    document.body.classList.add('has-custom-cursor');

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let pressScale = 0;

    const trail = Array.from({ length: TRAIL_COUNT }, () => ({
      x: mouseX,
      y: mouseY,
    }));

    let rafId = 0;

    const tick = () => {
      pressScale *= 0.85;

      // Head follows mouse smoothly; subsequent drops follow predecessor
      trail[0].x += (mouseX - trail[0].x) * 0.28;
      trail[0].y += (mouseY - trail[0].y) * 0.28;

      for (let i = 1; i < TRAIL_COUNT; i++) {
        const prev = trail[i - 1];
        const curr = trail[i];
        const ease = 0.26 - i * 0.025;
        curr.x += (prev.x - curr.x) * ease;
        curr.y += (prev.y - curr.y) * ease;
      }

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
      }

      if (pillRef.current) {
        pillRef.current.style.transform = `translate3d(${trail[0].x}px, ${trail[0].y}px, 0) translate(-50%, -50%)`;
      }

      for (let i = 0; i < TRAIL_COUNT; i++) {
        const el = circlesRef.current[i];
        if (!el) continue;
        el.setAttribute('cx', trail[i].x.toFixed(1));
        el.setAttribute('cy', trail[i].y.toFixed(1));
        const baseR = 11 - i * 1.45;
        const r = Math.max(2, baseR + (i === 0 ? pressScale * 6 : 0));
        el.setAttribute('r', r.toFixed(2));
      }

      rafId = window.requestAnimationFrame(tick);
    };

    const handleMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      setVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) return;

      const cursorTrigger = target.closest('[data-cursor]') as HTMLElement | null;
      if (cursorTrigger) {
        const attr = cursorTrigger.getAttribute('data-cursor') as CursorMode | null;
        setMode(attr ?? 'link');
        return;
      }

      if (target.closest('a, button, [role="button"]')) {
        setMode('link');
        return;
      }

      if (target.closest('[data-surface="accent"]')) {
        setMode('accent-area');
        return;
      }

      setMode('default');
    };

    const handleDown = () => {
      pressScale = 1;
    };
    const handleLeave = () => setVisible(false);
    const handleEnter = () => setVisible(true);

    rafId = window.requestAnimationFrame(tick);
    window.addEventListener('mousemove', handleMove, { passive: true });
    window.addEventListener('mousedown', handleDown, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    document.addEventListener('mouseenter', handleEnter);

    return () => {
      document.body.classList.remove('has-custom-cursor');
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('mousedown', handleDown);
      document.removeEventListener('mouseleave', handleLeave);
      document.removeEventListener('mouseenter', handleEnter);
    };
  }, []);

  if (!enabled) return null;

  const isProject = mode === 'project';
  const isLink = mode === 'link';
  const isAccentSurface = mode === 'accent-area';

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[90] transition-opacity duration-300"
      style={{ opacity: visible ? 1 : 0 }}
    >
      {/* Liquid gooey trail */}
      <svg
        className="fixed inset-0 h-screen w-screen transition-opacity duration-300"
        style={{
          opacity: isProject ? 0 : isAccentSurface ? 0.55 : 0.72,
        }}
      >
        <defs>
          <filter id="cursor-goo">
            <feGaussianBlur in="SourceGraphic" stdDeviation="5" result="blur" />
            <feColorMatrix
              in="blur"
              mode="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -8"
              result="goo"
            />
          </filter>
        </defs>
        <g
          filter="url(#cursor-goo)"
          fill={isAccentSurface ? 'var(--pf-accent-fg)' : 'var(--pf-accent)'}
        >
          {Array.from({ length: TRAIL_COUNT }).map((_, i) => (
            <circle
              key={i}
              ref={(el) => {
                circlesRef.current[i] = el;
              }}
              cx={-100}
              cy={-100}
              r={10}
            />
          ))}
        </g>
      </svg>

      {/* Precision center dot */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 rounded-full transition-all duration-200"
        style={{
          width: isProject ? '0px' : isLink ? '7px' : '5px',
          height: isProject ? '0px' : isLink ? '7px' : '5px',
          backgroundColor: isAccentSurface ? 'var(--pf-accent-fg)' : 'var(--pf-fg)',
          opacity: isProject ? 0 : 1,
        }}
      />

      {/* Project hover pill ("Voir") */}
      <div
        ref={pillRef}
        className="fixed top-0 left-0 flex items-center justify-center rounded-full transition-[width,height,opacity,background-color] duration-300"
        style={{
          transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
          width: isProject ? '86px' : isLink ? '42px' : '0px',
          height: isProject ? '86px' : isLink ? '42px' : '0px',
          opacity: isProject || isLink ? 1 : 0,
          backgroundColor: isProject ? 'var(--pf-accent)' : 'transparent',
          border: isProject
            ? '1px solid var(--pf-accent)'
            : isLink
              ? '1.5px solid var(--pf-fg)'
              : 'none',
        }}
      >
        {isProject && (
          <span
            className="font-[family-name:var(--font-heading)] text-[11px] font-bold uppercase tracking-[0.14em]"
            style={{ color: 'var(--pf-accent-fg)' }}
          >
            Voir
          </span>
        )}
      </div>
    </div>
  );
}
