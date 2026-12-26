import { PROFILE } from '../data/portfolio';

export function TechMarquee() {
  const items = [...PROFILE.techMarquee, ...PROFILE.techMarquee];

  return (
    <div
      className="relative overflow-hidden border-y border-slate-800/70 bg-obsidian-900/50 py-3.5 backdrop-blur-sm"
      aria-label="Technologies et outils maîtrisés"
    >
      {/* Left/Right smooth fade masks */}
      <div
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-obsidian-950 to-transparent sm:w-28"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-obsidian-950 to-transparent sm:w-28"
        aria-hidden="true"
      />

      <div className="flex w-max animate-marquee items-center gap-4">
        {items.map((tech, idx) => (
          <div
            key={`${tech}-${idx}`}
            className="inline-flex shrink-0 items-center gap-3 rounded-full border border-slate-800/90 bg-obsidian-950/80 px-4 py-1.5 font-mono text-xs text-slate-300 transition hover:border-sky-500/50 hover:text-sky-300"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-sky-400" aria-hidden="true" />
            <span>{tech}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
