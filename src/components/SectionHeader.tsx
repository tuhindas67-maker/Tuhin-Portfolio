interface SectionHeaderProps {
  index: string;
  label?: string;
  title: string;
  subtitle?: string;
}

export function SectionHeader({ index, label, title, subtitle }: SectionHeaderProps) {
  return (
    <header className="relative pb-12 pt-12 hero-reveal md:pb-16 md:pt-18">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3 text-xs text-muted">
          <span className="font-mono tabular-nums text-accent">{index}</span>
          {label && (
            <>
              <span aria-hidden="true" className="inline-block h-px w-5 bg-accent-rose" />
              <span>{label}</span>
            </>
          )}
        </div>
        <span
          aria-hidden="true"
          className="hidden h-1.5 w-1.5 rotate-45 bg-accent-rose/80 sm:inline-block"
        />
      </div>

      <h1 className="mt-5 max-w-4xl font-display text-4xl font-normal leading-[1.08] tracking-tight text-fg sm:text-5xl lg:text-[3.75rem]">
        {title}
      </h1>

      {subtitle && (
        <p className="mt-6 max-w-2xl font-reading text-xl leading-relaxed text-fg-soft md:text-[1.375rem]">
          {subtitle}
        </p>
      )}

      <div aria-hidden="true" className="mt-12 h-px w-full bg-rule rule-draw md:mt-14" />
    </header>
  );
}
