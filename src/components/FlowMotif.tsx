import { type PublishedBook } from '../content/publications';

/**
 * Subtle continuous fluid-stream SVG line drawn across the hero seam.
 * Pure inline SVG + CSS stroke-dashoffset animation. Zero JS loops.
 */
export function HeroFlowLine() {
  return (
    <svg
      viewBox="0 0 1200 180"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
      className="pointer-events-none h-24 w-full sm:h-32 md:h-40"
    >
      <path
        d="M -20 126 C 140 124, 210 38, 390 54 C 570 70, 620 144, 820 112 C 980 86, 1080 34, 1220 48"
        stroke="var(--theme-accent)"
        strokeWidth="1.15"
        strokeOpacity="0.7"
        className="flow-path"
      />
      <path
        d="M -20 144 C 160 132, 260 66, 460 76 C 650 86, 700 156, 900 122 C 1040 98, 1120 56, 1220 62"
        stroke="var(--theme-accent-secondary)"
        strokeWidth="1"
        strokeOpacity="0.9"
        className="flow-path-secondary"
      />
    </svg>
  );
}

/**
 * Orbital fine-line SVG diagram for Beyond the Syllabus & Archive Preview Stage.
 * Supports inverted polarity backgrounds cleanly via CSS custom properties.
 */
export function OrbitalDiagram({ inverted = false }: { inverted?: boolean }) {
  const line = inverted ? 'var(--diagram-line, rgba(243,239,232,0.3))' : 'var(--theme-border)';
  const accent = inverted ? 'var(--diagram-accent, #D9B9B3)' : 'var(--theme-accent)';
  const text = inverted ? 'var(--diagram-text, #F3EFE8)' : 'var(--theme-text)';
  const muted = inverted ? 'var(--diagram-muted, rgba(243,239,232,0.72))' : 'var(--theme-text-muted)';

  return (
    <svg
      viewBox="0 0 420 260"
      fill="none"
      aria-hidden="true"
      className="h-auto w-full max-w-md"
    >
      <ellipse
        cx="210"
        cy="130"
        rx="185"
        ry="58"
        transform="rotate(-14 210 130)"
        stroke={line}
        strokeWidth="1"
      />
      <ellipse
        cx="210"
        cy="130"
        rx="132"
        ry="92"
        transform="rotate(24 210 130)"
        stroke={line}
        strokeWidth="1"
        strokeDasharray="3 5"
      />
      <circle
        cx="210"
        cy="130"
        r="52"
        stroke={accent}
        strokeOpacity="0.72"
        strokeWidth="1"
      />
      <g className="orbit-drift" style={{ transformOrigin: '210px 130px' }}>
        <circle cx="386" cy="86" r="3.2" fill={accent} />
        <circle cx="62" cy="184" r="2.2" fill={muted} />
      </g>
      <g className="orbit-drift-reverse" style={{ transformOrigin: '210px 130px' }}>
        <circle cx="210" cy="78" r="2.4" fill={text} />
      </g>
      <circle cx="210" cy="130" r="2.8" fill={text} />
      <text
        x="222"
        y="128"
        fill={muted}
        fontSize="10"
        fontFamily="JetBrains Mono, monospace"
      >
        r(t)
      </text>
      <text
        x="24"
        y="246"
        fill={muted}
        fontSize="9.5"
        fontFamily="JetBrains Mono, monospace"
      >
        F = G · m₁m₂ / r²
      </text>
    </svg>
  );
}

/**
 * Olfactory pyramid & concentration hairline diagram for O⁶ Atelier.
 * Optionally highlights an active phase when paired with interactive tier controls.
 */
export function OlfactoryDiagram({ activeTier }: { activeTier?: number }) {
  const isTop = activeTier === 0;
  const isHeart = activeTier === 1;
  const isBase = activeTier === 2;

  return (
    <svg
      viewBox="0 0 360 280"
      fill="none"
      aria-hidden="true"
      className="h-auto w-full max-w-sm"
    >
      <polygon
        points="180,22 332,248 28,248"
        stroke="var(--theme-border)"
        strokeWidth="1"
      />
      {isTop && (
        <polygon
          points="180,22 232,100 128,100"
          fill="var(--theme-accent)"
          fillOpacity="0.12"
        />
      )}
      {isHeart && (
        <polygon
          points="128,100 232,100 282,176 78,176"
          fill="var(--theme-accent)"
          fillOpacity="0.12"
        />
      )}
      {isBase && (
        <polygon
          points="78,176 282,176 332,248 28,248"
          fill="var(--theme-accent)"
          fillOpacity="0.12"
        />
      )}
      <line
        x1="128"
        y1="100"
        x2="232"
        y2="100"
        stroke="var(--theme-accent)"
        strokeOpacity={isTop || isHeart ? '0.9' : '0.55'}
        strokeWidth={isTop || isHeart ? '1.3' : '1'}
      />
      <line
        x1="78"
        y1="176"
        x2="282"
        y2="176"
        stroke="var(--theme-accent)"
        strokeOpacity={isHeart || isBase ? '0.9' : '0.55'}
        strokeWidth={isHeart || isBase ? '1.3' : '1'}
      />
      <circle
        cx="180"
        cy="176"
        r="96"
        stroke="var(--theme-accent)"
        strokeOpacity="0.18"
        strokeWidth="1"
      />
      <text
        x="180"
        y="76"
        textAnchor="middle"
        fill={isTop ? 'var(--theme-accent)' : 'var(--theme-text-secondary)'}
        fontSize="9.5"
        letterSpacing="2"
        fontFamily="DM Sans, sans-serif"
      >
        TOP · OPENING
      </text>
      <text
        x="180"
        y="144"
        textAnchor="middle"
        fill={isHeart ? 'var(--theme-accent)' : 'var(--theme-text)'}
        fontSize="9.5"
        letterSpacing="2"
        fontFamily="DM Sans, sans-serif"
      >
        HEART · EVOLUTION
      </text>
      <text
        x="180"
        y="218"
        textAnchor="middle"
        fill={isBase ? 'var(--theme-accent)' : 'var(--theme-text-secondary)'}
        fontSize="9.5"
        letterSpacing="2"
        fontFamily="DM Sans, sans-serif"
      >
        BASE · SETTLING
      </text>
    </svg>
  );
}

/**
 * Museum-matted book cover presentation for authentic publisher artwork,
 * with a clean typographic plate fallback when coverImageUrl is absent.
 */
export function TypographicBookCover({
  book,
  matTone = 'surface',
}: {
  book: PublishedBook;
  matTone?: 'surface' | 'bg' | 'bare';
}) {
  if (book.coverImageUrl) {
    const wrapperClass =
      matTone === 'bare'
        ? 'aspect-[2/3] w-full overflow-hidden'
        : matTone === 'bg'
          ? 'aspect-[2/3] w-full overflow-hidden border border-rule bg-bg p-2.5 transition-colors duration-300 group-hover:border-accent/65'
          : 'aspect-[2/3] w-full overflow-hidden border border-rule bg-surface p-2.5 transition-colors duration-300 group-hover:border-accent/65';

    return (
      <div className={wrapperClass}>
        <img
          src={book.coverImageUrl}
          alt={`${book.title} — ${book.author}`}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          className="h-full w-full object-contain transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.025]"
        />
      </div>
    );
  }

  return (
    <div className="relative flex aspect-[3/4.2] w-full flex-col justify-between border border-rule bg-surface p-6 transition-colors duration-300 group-hover:border-accent/65 sm:p-7">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-3 border border-accent-rose/60 transition-colors duration-300 group-hover:border-accent/40"
      />

      <div className="relative flex items-center justify-between text-[10px] font-mono text-muted">
        <span className="text-accent/85">{book.index}</span>
        <span>{book.language}</span>
      </div>

      <div className="relative my-auto py-4 text-center">
        <h3 className="font-bengali text-3xl font-medium leading-snug text-fg sm:text-[2rem]">
          {book.title}
        </h3>
        <div
          aria-hidden="true"
          className="mx-auto my-4 h-px w-8 bg-accent/65"
        />
        <p className="font-bengali text-xs leading-relaxed text-fg-soft">
          {book.subtitle}
        </p>
      </div>

      <div className="relative text-center font-display text-xs tracking-wide text-muted">
        {book.author}
      </div>
    </div>
  );
}
