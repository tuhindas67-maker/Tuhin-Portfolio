interface SectionHeaderProps {
  index: string;
  label?: string;
  title: string;
  subtitle?: string;
}

export function SectionHeader({ index, label, title, subtitle }: SectionHeaderProps) {
  return (
    <header className="border-b border-rule pb-10 pt-12 hero-reveal md:pb-14 md:pt-16">
      <div className="flex flex-wrap items-center gap-2.5 text-xs text-muted">
        <span className="font-mono tabular-nums">{index}</span>
        {label && (
          <>
            <span aria-hidden="true">—</span>
            <span>{label}</span>
          </>
        )}
      </div>
      <h1 className="mt-4 max-w-4xl font-display text-4xl font-normal leading-[1.08] tracking-tight text-fg sm:text-5xl lg:text-[3.75rem]">
        {title}
      </h1>
      {subtitle && (
        <p className="mt-5 max-w-2xl font-reading text-xl leading-relaxed text-fg-soft md:text-[1.375rem]">
          {subtitle}
        </p>
      )}
    </header>
  );
}
