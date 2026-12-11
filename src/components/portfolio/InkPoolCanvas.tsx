import { useEffect, useRef } from 'react';
import { prefersReducedMotion } from './useScrollMotion';

interface InkPoolCanvasProps {
  isDark: boolean;
  accentColor: string;
}

interface InkBlob {
  x: number;
  y: number;
  vx: number;
  vy: number;
  baseX: number;
  baseY: number;
  r: number;
  targetR: number;
  phase: number;
  speed: number;
}

interface SparkleParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  baseX: number;
  baseY: number;
  size: number;
  alpha: number;
  twinkleSpeed: number;
  phase: number;
  isAccent: boolean;
  isStar: boolean;
}

/**
 * Interactive liquid ink pool (light mode) & champagne-salmon glitter pool (dark mode).
 * Reacts to pointer movement (stirring) and clicks/taps (dropping new ink/sparkles).
 */
export default function InkPoolCanvas({ isDark, accentColor }: InkPoolCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduced = prefersReducedMotion();
    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const blobs: InkBlob[] = [];
    const sparkles: SparkleParticle[] = [];

    const pointer = {
      x: -9999,
      y: -9999,
      vx: 0,
      vy: 0,
      active: false,
    };

    const initParticles = () => {
      blobs.length = 0;
      sparkles.length = 0;

      const cx = width / 2;
      const cy = height / 2;
      const poolRadius = Math.min(width, height) * 0.28;

      // Core organic ink blobs clustered in the center
      const blobCount = 26;
      for (let i = 0; i < blobCount; i++) {
        const angle = (i / blobCount) * Math.PI * 2 + (Math.random() - 0.5) * 0.4;
        const dist = (i < 6 ? 0.18 : 0.45 + Math.random() * 0.55) * poolRadius;
        const bx = cx + Math.cos(angle) * dist * 1.15;
        const by = cy + Math.sin(angle) * dist * 0.85;
        const r = i < 6 ? poolRadius * 0.42 : poolRadius * (0.16 + Math.random() * 0.22);

        blobs.push({
          x: bx,
          y: by,
          vx: 0,
          vy: 0,
          baseX: bx,
          baseY: by,
          r,
          targetR: r,
          phase: Math.random() * Math.PI * 2,
          speed: 0.4 + Math.random() * 0.6,
        });
      }

      // Glitter particles for dark mode
      const sparkleCount = 95;
      for (let i = 0; i < sparkleCount; i++) {
        const angle = Math.random() * Math.PI * 2;
        const dist = Math.pow(Math.random(), 0.65) * poolRadius * 1.45;
        const sx = cx + Math.cos(angle) * dist * 1.2;
        const sy = cy + Math.sin(angle) * dist * 0.9;
        sparkles.push({
          x: sx,
          y: sy,
          vx: 0,
          vy: 0,
          baseX: sx,
          baseY: sy,
          size: 1.2 + Math.random() * 3.2,
          alpha: 0.35 + Math.random() * 0.65,
          twinkleSpeed: 1.5 + Math.random() * 2.5,
          phase: Math.random() * Math.PI * 2,
          isAccent: Math.random() > 0.3,
          isStar: Math.random() > 0.72,
        });
      }
    };

    const resize = () => {
      const rect = container.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initParticles();
    };

    resize();

    const dropAt = (x: number, y: number) => {
      if (isDark) {
        for (let i = 0; i < 16; i++) {
          const ang = Math.random() * Math.PI * 2;
          const spd = 1.5 + Math.random() * 4.5;
          sparkles.push({
            x,
            y,
            vx: Math.cos(ang) * spd,
            vy: Math.sin(ang) * spd,
            baseX: x + Math.cos(ang) * (25 + Math.random() * 70),
            baseY: y + Math.sin(ang) * (25 + Math.random() * 70),
            size: 1.5 + Math.random() * 3.8,
            alpha: 0.95,
            twinkleSpeed: 2 + Math.random() * 2,
            phase: Math.random() * Math.PI * 2,
            isAccent: Math.random() > 0.25,
            isStar: Math.random() > 0.55,
          });
        }
        if (sparkles.length > 160) {
          sparkles.splice(0, sparkles.length - 160);
        }
      } else {
        const poolR = Math.min(width, height) * 0.14;
        for (let i = 0; i < 4; i++) {
          const ang = Math.random() * Math.PI * 2;
          const spd = 1.2 + Math.random() * 3.2;
          const r = poolR * (0.28 + Math.random() * 0.35);
          blobs.push({
            x,
            y,
            vx: Math.cos(ang) * spd,
            vy: Math.sin(ang) * spd,
            baseX: x + Math.cos(ang) * 24,
            baseY: y + Math.sin(ang) * 24,
            r: 4,
            targetR: r,
            phase: Math.random() * Math.PI * 2,
            speed: 0.5 + Math.random() * 0.5,
          });
        }
        if (blobs.length > 42) {
          blobs.splice(6, blobs.length - 42);
        }
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const nx = e.clientX - rect.left;
      const ny = e.clientY - rect.top;
      pointer.vx = nx - (pointer.active ? pointer.x : nx);
      pointer.vy = ny - (pointer.active ? pointer.y : ny);
      pointer.x = nx;
      pointer.y = ny;
      pointer.active = true;
    };

    const handlePointerDown = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const nx = e.clientX - rect.left;
      const ny = e.clientY - rect.top;
      pointer.x = nx;
      pointer.y = ny;
      pointer.active = true;
      if (!reduced) {
        dropAt(nx, ny);
      }
    };

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    container.addEventListener('pointermove', handlePointerMove, { passive: true });
    container.addEventListener('pointerdown', handlePointerDown, { passive: true });
    container.addEventListener('pointerleave', handlePointerLeave);
    window.addEventListener('resize', resize);

    let rafId = 0;
    const startTime = performance.now();

    const drawStar = (x: number, y: number, r: number) => {
      ctx.beginPath();
      ctx.moveTo(x, y - r);
      ctx.quadraticCurveTo(x, y, x + r, y);
      ctx.quadraticCurveTo(x, y, x, y + r);
      ctx.quadraticCurveTo(x, y, x - r, y);
      ctx.quadraticCurveTo(x, y, x, y - r);
      ctx.closePath();
      ctx.fill();
    };

    const render = (now: number) => {
      const t = (now - startTime) * 0.001;
      ctx.clearRect(0, 0, width, height);

      if (!isDark) {
        ctx.fillStyle = accentColor;
        const influenceR = Math.min(width, height) * 0.24;

        for (let i = 0; i < blobs.length; i++) {
          const b = blobs[i];
          if (!reduced) {
            b.r += (b.targetR - b.r) * 0.08;
            const driftX = Math.sin(t * b.speed + b.phase) * 10;
            const driftY = Math.cos(t * b.speed * 0.8 + b.phase) * 10;

            if (pointer.active) {
              const dx = b.x - pointer.x;
              const dy = b.y - pointer.y;
              const dist = Math.hypot(dx, dy);
              if (dist < influenceR && dist > 0.01) {
                const force = (1 - dist / influenceR) * 2.4;
                b.vx += (dx / dist) * force + pointer.vx * 0.05;
                b.vy += (dy / dist) * force + pointer.vy * 0.05;
              }
            }

            // Gentle spring back to organic home
            b.vx += (b.baseX + driftX - b.x) * 0.018;
            b.vy += (b.baseY + driftY - b.y) * 0.018;
            b.vx *= 0.88;
            b.vy *= 0.88;
            b.x += b.vx;
            b.y += b.vy;
          }

          ctx.beginPath();
          ctx.arc(b.x, b.y, Math.max(1, b.r), 0, Math.PI * 2);
          ctx.fill();
        }
      } else {
        const influenceR = Math.min(width, height) * 0.22;

        for (let i = 0; i < sparkles.length; i++) {
          const s = sparkles[i];
          let twinkle = 1;
          if (!reduced) {
            twinkle = 0.45 + 0.55 * Math.sin(t * s.twinkleSpeed + s.phase);

            if (pointer.active) {
              const dx = s.x - pointer.x;
              const dy = s.y - pointer.y;
              const dist = Math.hypot(dx, dy);
              if (dist < influenceR && dist > 0.01) {
                const force = (1 - dist / influenceR) * 2.2;
                s.vx += (dx / dist) * force + pointer.vx * 0.06;
                s.vy += (dy / dist) * force + pointer.vy * 0.06;
              }
            }

            s.vx += (s.baseX - s.x) * 0.016;
            s.vy += (s.baseY - s.y) * 0.016;
            s.vx *= 0.9;
            s.vy *= 0.9;
            s.x += s.vx;
            s.y += s.vy;
          }

          ctx.globalAlpha = s.alpha * twinkle;
          ctx.fillStyle = s.isAccent ? accentColor : '#F5F5F4';
          if (s.isStar) {
            drawStar(s.x, s.y, s.size * 2.1);
          } else {
            ctx.beginPath();
            ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
            ctx.fill();
          }
        }
        ctx.globalAlpha = 1;
      }

      pointer.vx *= 0.75;
      pointer.vy *= 0.75;

      if (!reduced) {
        rafId = window.requestAnimationFrame(render);
      }
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      container.removeEventListener('pointermove', handlePointerMove);
      container.removeEventListener('pointerdown', handlePointerDown);
      container.removeEventListener('pointerleave', handlePointerLeave);
      window.removeEventListener('resize', resize);
    };
  }, [isDark, accentColor]);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* SVG Gooey Filter for liquid salmon ink in light mode */}
      <svg className="pointer-events-none absolute h-0 w-0" aria-hidden="true">
        <defs>
          <filter id="ink-pool-goo">
            <feGaussianBlur in="SourceGraphic" stdDeviation="14" result="blur" />
            <feColorMatrix
              in="blur"
              mode="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 26 -10"
              result="goo"
            />
          </filter>
        </defs>
      </svg>

      <canvas
        ref={canvasRef}
        className="h-full w-full"
        style={{
          filter: isDark ? 'none' : 'url(#ink-pool-goo)',
          opacity: isDark ? 0.92 : 0.88,
        }}
      />
    </div>
  );
}
