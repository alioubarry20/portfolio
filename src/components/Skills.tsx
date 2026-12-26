import {
  Code2,
  ExternalLink,
  Network,
  Server,
  ShieldCheck,
} from 'lucide-react';
import { PROFILE, SKILL_GROUPS, type SkillGroup } from '../data/portfolio';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

const ICON_MAP: Record<string, typeof Network> = {
  reseaux: Network,
  cyber: ShieldCheck,
  systemes: Server,
  dev: Code2,
};

const ACCENT_STYLES: Record<
  SkillGroup['accent'],
  { iconBox: string; badgeHover: string; cardHover: string; dot: string }
> = {
  sky: {
    iconBox: 'border-sky-500/30 bg-sky-500/10 text-sky-400',
    badgeHover: 'hover:border-sky-500/40 hover:text-sky-200',
    cardHover: 'hover:border-sky-500/35 hover:shadow-sky-500/[0.06]',
    dot: 'bg-sky-400',
  },
  emerald: {
    iconBox: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-400',
    badgeHover: 'hover:border-emerald-500/40 hover:text-emerald-200',
    cardHover: 'hover:border-emerald-500/35 hover:shadow-emerald-500/[0.06]',
    dot: 'bg-emerald-400',
  },
  indigo: {
    iconBox: 'border-indigo-500/30 bg-indigo-500/10 text-indigo-400',
    badgeHover: 'hover:border-indigo-500/40 hover:text-indigo-200',
    cardHover: 'hover:border-indigo-500/35 hover:shadow-indigo-500/[0.06]',
    dot: 'bg-indigo-400',
  },
  amber: {
    iconBox: 'border-amber-500/30 bg-amber-500/10 text-amber-400',
    badgeHover: 'hover:border-amber-500/40 hover:text-amber-200',
    cardHover: 'hover:border-amber-500/35 hover:shadow-amber-500/[0.06]',
    dot: 'bg-amber-400',
  },
};

export function Skills() {
  return (
    <section
      id="competences"
      className="border-t border-slate-800/70 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            index="02"
            eyebrow="Compétences Techniques"
            title="Une approche complète de"
            accentWord="l’infrastructure à la défense."
            description="Compétences construites à travers mes cours en Licence 3 RSS, mon stage au service informatique de SUPDECO et mes laboratoires virtualisés."
          />
        </Reveal>

        <div className="grid gap-6 md:grid-cols-2">
          {SKILL_GROUPS.map((group, idx) => {
            const Icon = ICON_MAP[group.id] ?? Network;
            const styles = ACCENT_STYLES[group.accent];

            return (
              <Reveal key={group.id} delay={idx * 90}>
                <div
                  className={`group flex h-full flex-col rounded-2xl border border-slate-800 bg-obsidian-900/75 p-6 shadow-md shadow-black/20 transition duration-300 hover:-translate-y-1.5 hover:shadow-xl ${styles.cardHover}`}
                >
                  <div className="mb-4 flex items-start gap-3.5">
                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border transition duration-300 group-hover:scale-105 ${styles.iconBox}`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-semibold text-slate-100">
                        {group.title}
                      </h3>
                      <p className="mt-0.5 text-sm text-slate-400">
                        {group.subtitle}
                      </p>
                    </div>
                  </div>

                  <div className="mt-2 flex flex-wrap gap-2">
                    {group.items.map((skill) => (
                      <span
                        key={skill}
                        className={`inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-obsidian-950/90 px-3 py-1.5 text-xs font-medium text-slate-300 transition duration-200 hover:-translate-y-0.5 ${styles.badgeHover}`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${styles.dot}`}
                          aria-hidden="true"
                        />
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Verified Credly Skills Banner */}
        <Reveal delay={260}>
          <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-slate-800 bg-obsidian-900/60 px-6 py-4 transition duration-300 hover:border-emerald-500/35 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-emerald-500/30 bg-emerald-500/10 font-mono text-xs font-bold text-emerald-300">
                {PROFILE.credlyVerifiedSkillsCount}
              </span>
              <p className="text-sm text-slate-300">
                <strong className="font-semibold text-slate-100">
                  {PROFILE.credlyVerifiedSkillsCount} compétences techniques vérifiées
                </strong>{' '}
                (Cisco IOS, TCP/IP, Subnetting, Threat Detection, DHCP/DNS, Network Troubleshooting…) consultables sur mon portefeuille Credly.
              </p>
            </div>
            <a
              href={PROFILE.credlyUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex shrink-0 items-center gap-1.5 font-mono text-xs font-semibold text-sky-400 transition hover:text-sky-300"
            >
              <span>Voir sur Credly</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
