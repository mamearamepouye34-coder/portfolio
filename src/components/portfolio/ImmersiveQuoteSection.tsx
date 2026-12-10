import { usePortfolio } from '../../context/PortfolioContext';
import { ScrollScrubPhrase } from './AnimatedText';
import { useParallax } from './useScrollMotion';

export default function ImmersiveQuoteSection() {
  const { state } = usePortfolio();
  const { settings } = state;
  const { ref: driftRef, offset } = useParallax<HTMLDivElement>(18);

  return (
    <section
      data-surface="accent"
      aria-label="Vision créative"
      className="relative overflow-hidden bg-[var(--pf-accent)] py-28 text-[var(--pf-accent-fg)] sm:py-40 lg:py-52"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-1/2 h-[420px] w-[420px] -translate-y-1/2 rounded-full border border-current/15 sm:h-[580px] sm:w-[580px]"
      />

      <div className="relative mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-16">
        <div className="mb-10 flex items-center justify-between border-b border-current/15 pb-5 text-[11px] font-medium uppercase tracking-[0.24em] opacity-75">
          <span>Approche créative</span>
          <span>05</span>
        </div>

        <div
          ref={driftRef}
          className="py-6 will-change-transform sm:py-10"
          style={{
            transform: `translate3d(0, ${offset.toFixed(2)}px, 0)`,
          }}
        >
          <ScrollScrubPhrase
            text={`« ${settings.statementQuote} »`}
            dimOpacity={0.22}
            className="max-w-6xl font-[family-name:var(--font-heading)] text-[clamp(2.3rem,6.5vw,5.75rem)] font-extrabold leading-[1.02] tracking-[-0.03em] text-[var(--pf-accent-fg)]"
          />
        </div>

        <div className="mt-10 flex items-center justify-end gap-3 text-xs font-medium uppercase tracking-[0.2em] opacity-75">
          <span className="inline-block h-2 w-2 rounded-full bg-white" />
          <span>Design &amp; Sens</span>
        </div>
      </div>
    </section>
  );
}
