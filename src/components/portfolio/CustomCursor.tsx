import { useEffect, useRef, useState } from 'react';
import { prefersReducedMotion } from './useScrollMotion';

type CursorMode = 'default' | 'link' | 'project' | 'accent-area';

/**
 * Discreet desktop-only editorial cursor adapting to active portfolio theme colors.
 */
export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState<CursorMode>('default');
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    if (!finePointer.matches || prefersReducedMotion()) {
      return;
    }

    setEnabled(true);
    document.body.classList.add('has-custom-cursor');

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX;
    let ringY = mouseY;
    let rafId = 0;

    const tick = () => {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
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

    const handleLeave = () => setVisible(false);
    const handleEnter = () => setVisible(true);

    rafId = window.requestAnimationFrame(tick);
    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    document.addEventListener('mouseenter', handleEnter);

    return () => {
      document.body.classList.remove('has-custom-cursor');
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', handleMove);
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
      <div
        ref={dotRef}
        className="fixed top-0 left-0 rounded-full transition-all duration-200"
        style={{
          width: isProject ? '0px' : isLink ? '6px' : '7px',
          height: isProject ? '0px' : isLink ? '6px' : '7px',
          backgroundColor: isAccentSurface ? 'var(--pf-accent-fg)' : 'var(--pf-fg)',
          opacity: isProject ? 0 : 1,
        }}
      />

      <div
        ref={ringRef}
        className="fixed top-0 left-0 flex items-center justify-center rounded-full transition-[width,height,background-color,border-color] duration-300"
        style={{
          transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
          width: isProject ? '88px' : isLink ? '46px' : '30px',
          height: isProject ? '88px' : isLink ? '46px' : '30px',
          backgroundColor: isProject
            ? 'var(--pf-accent)'
            : isLink
              ? 'color-mix(in srgb, var(--pf-accent) 18%, transparent)'
              : 'transparent',
          border: isProject
            ? '1px solid var(--pf-accent)'
            : isAccentSurface
              ? '1.5px solid var(--pf-accent-fg)'
              : '1.5px solid var(--pf-accent)',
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
