interface VisualSlotProps {
  src?: string;
  alt: string;
  variant: string;
  label?: string;
  className?: string;
  imgClassName?: string;
}

/**
 * Renders the user's real image when `src` is provided,
 * or an art-directed editorial slot adapting to the active color theme.
 */
export default function VisualSlot({
  src,
  alt,
  variant,
  label,
  className = '',
  imgClassName = '',
}: VisualSlotProps) {
  if (src) {
    return (
      <img
        src={src}
        alt={alt}
        loading="lazy"
        className={`h-full w-full object-cover ${imgClassName}`}
      />
    );
  }

  const isDarkVariant = variant === 'lolli' || variant === 'mon-jewelry';

  return (
    <div
      role="img"
      aria-label={alt}
      className={`relative flex h-full w-full flex-col justify-between overflow-hidden p-6 sm:p-8 select-none ${className}`}
      style={{
        backgroundColor: isDarkVariant
          ? 'var(--pf-fg)'
          : 'color-mix(in srgb, var(--pf-accent) 15%, var(--pf-bg))',
        color: isDarkVariant ? 'var(--pf-bg)' : 'var(--pf-fg)',
      }}
    >
      {variant === 'portrait' && (
        <svg
          aria-hidden="true"
          viewBox="0 0 400 500"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-90"
          preserveAspectRatio="xMidYMid slice"
        >
          <circle cx="200" cy="185" r="78" fill="var(--pf-accent)" fillOpacity="0.28" />
          <circle
            cx="200"
            cy="185"
            r="112"
            fill="none"
            stroke="currentColor"
            strokeOpacity="0.16"
            strokeWidth="1"
          />
          <path
            d="M84 460 C84 352 316 352 316 460"
            fill="none"
            stroke="currentColor"
            strokeOpacity="0.22"
            strokeWidth="1.2"
          />
        </svg>
      )}

      {variant === 'pharma-plus' && (
        <svg
          aria-hidden="true"
          viewBox="0 0 600 420"
          className="pointer-events-none absolute inset-0 h-full w-full"
          preserveAspectRatio="xMidYMid slice"
        >
          <rect
            x="275"
            y="105"
            width="50"
            height="210"
            rx="25"
            fill="var(--pf-accent)"
            fillOpacity="0.58"
          />
          <rect
            x="195"
            y="185"
            width="210"
            height="50"
            rx="25"
            fill="var(--pf-accent)"
            fillOpacity="0.58"
          />
          <circle
            cx="300"
            cy="210"
            r="145"
            fill="none"
            stroke="currentColor"
            strokeOpacity="0.14"
            strokeWidth="1"
          />
          <circle cx="445" cy="115" r="8" fill="currentColor" fillOpacity="0.8" />
        </svg>
      )}

      {variant === 'lolli' && (
        <svg
          aria-hidden="true"
          viewBox="0 0 500 620"
          className="pointer-events-none absolute inset-0 h-full w-full"
          preserveAspectRatio="xMidYMid slice"
        >
          <circle
            cx="250"
            cy="280"
            r="130"
            fill="none"
            stroke="var(--pf-accent)"
            strokeWidth="1.5"
            strokeOpacity="0.7"
          />
          <circle cx="250" cy="280" r="68" fill="var(--pf-accent)" fillOpacity="0.9" />
          <circle
            cx="250"
            cy="280"
            r="185"
            fill="none"
            stroke="currentColor"
            strokeOpacity="0.16"
            strokeDasharray="4 8"
            strokeWidth="1"
          />
          <line
            x1="250"
            y1="280"
            x2="250"
            y2="540"
            stroke="currentColor"
            strokeOpacity="0.35"
            strokeWidth="1.5"
          />
        </svg>
      )}

      {variant === 'fruvita' && (
        <svg
          aria-hidden="true"
          viewBox="0 0 500 620"
          className="pointer-events-none absolute inset-0 h-full w-full"
          preserveAspectRatio="xMidYMid slice"
        >
          <circle cx="250" cy="310" r="135" fill="var(--pf-accent)" fillOpacity="0.65" />
          <path
            d="M250 175 C295 105 375 115 360 190 C345 245 280 225 250 175 Z"
            fill="currentColor"
            fillOpacity="0.85"
          />
          <circle
            cx="250"
            cy="310"
            r="175"
            fill="none"
            stroke="currentColor"
            strokeOpacity="0.14"
            strokeWidth="1"
          />
        </svg>
      )}

      {variant === 'mon-jewelry' && (
        <svg
          aria-hidden="true"
          viewBox="0 0 600 420"
          className="pointer-events-none absolute inset-0 h-full w-full"
          preserveAspectRatio="xMidYMid slice"
        >
          <polygon
            points="300,72 415,210 300,348 185,210"
            fill="none"
            stroke="var(--pf-accent)"
            strokeWidth="1.5"
            strokeOpacity="0.85"
          />
          <polygon
            points="300,124 372,210 300,296 228,210"
            fill="var(--pf-accent)"
            fillOpacity="0.22"
          />
          <circle
            cx="300"
            cy="210"
            r="165"
            fill="none"
            stroke="currentColor"
            strokeOpacity="0.14"
            strokeWidth="1"
          />
        </svg>
      )}

      {variant !== 'portrait' &&
        variant !== 'pharma-plus' &&
        variant !== 'lolli' &&
        variant !== 'fruvita' &&
        variant !== 'mon-jewelry' && (
          <svg
            aria-hidden="true"
            viewBox="0 0 600 400"
            className="pointer-events-none absolute inset-0 h-full w-full"
            preserveAspectRatio="xMidYMid slice"
          >
            <rect
              x="48"
              y="48"
              width="504"
              height="304"
              fill="none"
              stroke="currentColor"
              strokeOpacity="0.14"
              strokeWidth="1"
            />
            <circle cx="300" cy="200" r="80" fill="var(--pf-accent)" fillOpacity="0.34" />
          </svg>
        )}

      <div className="relative z-10 flex items-center justify-between text-[11px] uppercase tracking-[0.2em] opacity-70">
        <span>{label ?? 'Emplacement visuel'}</span>
        <span
          className="inline-block h-2 w-2 rounded-full"
          style={{ backgroundColor: 'var(--pf-accent)' }}
        />
      </div>

      <div className="relative z-10 flex items-end justify-between border-t border-current/15 pt-3 text-xs opacity-70">
        <span className="font-light tracking-wide">Visuel prêt à intégrer</span>
        <span className="font-[family-name:var(--font-heading)] text-[11px] uppercase tracking-[0.16em]">
          01
        </span>
      </div>
    </div>
  );
}
