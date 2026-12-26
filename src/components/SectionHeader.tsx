interface SectionHeaderProps {
  index: string;
  eyebrow: string;
  title: string;
  accentWord?: string;
  description?: string;
}

export function SectionHeader({
  index,
  eyebrow,
  title,
  accentWord,
  description,
}: SectionHeaderProps) {
  return (
    <div className="mb-12 max-w-3xl">
      <div className="mb-3 inline-flex items-center gap-2.5 font-mono text-xs font-medium uppercase tracking-[0.18em] text-sky-400">
        <span>{index}</span>
        <span className="h-px w-6 bg-sky-400/50" aria-hidden="true" />
        <span>{eyebrow}</span>
      </div>
      <h2 className="font-display text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl">
        {title}{' '}
        {accentWord && <span className="text-sky-400">{accentWord}</span>}
      </h2>
      {description && (
        <p className="mt-3 text-base leading-relaxed text-slate-400">
          {description}
        </p>
      )}
    </div>
  );
}
