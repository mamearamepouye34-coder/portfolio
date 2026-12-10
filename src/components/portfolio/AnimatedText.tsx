import type { CSSProperties } from 'react';
import { useInViewReveal, useScrollProgress } from './useScrollMotion';

interface SplitWordRevealProps {
  text: string;
  className?: string;
  delayStepMs?: number;
  baseDelayMs?: number;
  as?: 'p' | 'h2' | 'h3' | 'blockquote' | 'div';
}

/**
 * Reveals words smoothly upward out of line masks when the element enters the viewport.
 */
export function SplitWordReveal({
  text,
  className = '',
  delayStepMs = 38,
  baseDelayMs = 0,
  as: Tag = 'p',
}: SplitWordRevealProps) {
  const { ref, isVisible } = useInViewReveal<HTMLDivElement>(0.15);
  const words = text.split(' ');

  return (
    <Tag ref={ref as never} className={className}>
      {words.map((word, index) => (
        <span
          key={`${word}-${index}`}
          className="inline-block overflow-hidden align-top mr-[0.26em] last:mr-0"
        >
          <span
            className="inline-block transition-all duration-700"
            style={{
              transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
              transitionDelay: `${baseDelayMs + index * delayStepMs}ms`,
              transform: isVisible ? 'translate3d(0, 0, 0)' : 'translate3d(0, 110%, 0)',
              opacity: isVisible ? 1 : 0,
            }}
          >
            {word}
          </span>
        </span>
      ))}
    </Tag>
  );
}

interface ScrollScrubPhraseProps {
  text: string;
  className?: string;
  dimOpacity?: number;
}

/**
 * Progressively illuminates and subtly lifts each word according to scroll progress.
 */
export function ScrollScrubPhrase({
  text,
  className = '',
  dimOpacity = 0.18,
}: ScrollScrubPhraseProps) {
  const { ref, progress } = useScrollProgress<HTMLParagraphElement>();
  const words = text.split(' ');

  return (
    <p ref={ref} className={className} aria-label={text}>
      {words.map((word, index) => {
        const start = index / words.length;
        const end = Math.min(1, start + 1.5 / words.length);
        const localProgress = Math.max(
          0,
          Math.min(1, (progress - start * 0.72) / (end - start * 0.72 || 0.25))
        );
        const opacity = dimOpacity + (1 - dimOpacity) * localProgress;
        const translateY = (1 - localProgress) * 14;

        const style: CSSProperties = {
          opacity,
          transform: `translate3d(0, ${translateY.toFixed(2)}px, 0)`,
          transition: 'opacity 140ms linear, transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
        };

        return (
          <span
            key={`${word}-${index}`}
            className="inline-block mr-[0.25em] last:mr-0 will-change-transform"
            style={style}
          >
            {word}
          </span>
        );
      })}
    </p>
  );
}

interface SplitLetterLineProps {
  text: string;
  className?: string;
  baseDelayMs?: number;
  letterStepMs?: number;
}

/**
 * Staggered character-by-character entrance for Hero display typography.
 */
export function SplitLetterLine({
  text,
  className = '',
  baseDelayMs = 80,
  letterStepMs = 34,
}: SplitLetterLineProps) {
  return (
    <span className={`inline-block overflow-hidden align-top ${className}`} aria-label={text}>
      {Array.from(text).map((char, index) => (
        <span
          key={`${char}-${index}`}
          aria-hidden="true"
          className="inline-block animate-reveal-up"
          style={{
            animationDelay: `${baseDelayMs + index * letterStepMs}ms`,
          }}
        >
          {char === ' ' ? '\u00A0' : char}
        </span>
      ))}
    </span>
  );
}
