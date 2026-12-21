interface SignatureMarkProps {
  variant?: 'compact' | 'hero' | 'footer';
  showText?: boolean;
  className?: string;
}

/**
 * Bespoke monochrome personal signature mark of Tuhin Das:
 * A fine, deliberately incomplete circular stroke paired with δS = 0.
 * Inherits currentColor strictly — charcoal/ink in light theme, ivory in dark theme.
 */
export function SignatureMark({
  variant = 'compact',
  showText = true,
  className = '',
}: SignatureMarkProps) {
  const sizes = {
    compact: { svg: 28, stroke: 1.45, text: 'text-[13px] tracking-[0.06em]' },
    hero: { svg: 42, stroke: 1.2, text: 'text-base tracking-[0.08em]' },
    footer: { svg: 38, stroke: 1.25, text: 'text-sm tracking-[0.08em]' },
  }[variant];

  return (
    <span className={`inline-flex shrink-0 items-center gap-3 text-fg ${className}`}>
      <svg
        width={sizes.svg}
        height={sizes.svg}
        viewBox="0 0 48 48"
        fill="none"
        aria-hidden="true"
        className="shrink-0 overflow-visible"
      >
        {/* Deliberately incomplete circular outline (~58° intentional gap at upper right) */}
        <path
          d="M 35.6 10.6 A 18 18 0 1 0 41.6 21.8"
          stroke="currentColor"
          strokeWidth={sizes.stroke}
          strokeLinecap="round"
        />
      </svg>
      {showText && (
        <span
          className={`whitespace-nowrap font-reading italic leading-none text-fg ${sizes.text}`}
        >
          δS = 0
        </span>
      )}
    </span>
  );
}
