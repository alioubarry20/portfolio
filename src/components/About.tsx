import { Briefcase, GraduationCap, Languages, Sparkles, Target } from 'lucide-react';
import { PROFILE, TIMELINE } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';

export function About() {
  const experiences = TIMELINE.filter((item) => item.type === 'experience');
  const education = TIMELINE.filter((item) => item.type === 'education');

  return (
    <section
      id="apropos"
      className="border-t border-slate-800/70 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="01"
          eyebrow="À propos & Parcours"
          title="Construire, superviser et sécuriser des"
          accentWord="infrastructures fiables."
        />

        <div className="grid gap-10 lg:grid-cols-12">
          {/* Left: Bio + Objective + Languages/Qualities */}
          <div className="space-y-6 lg:col-span-5">
            <div className="space-y-4 rounded-2xl border border-slate-800 bg-obsidian-900/75 p-6">
              {PROFILE.aboutParagraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="text-sm leading-relaxed text-slate-300 sm:text-[15px]"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Objectif Stage & Master */}
            <div className="rounded-2xl border border-sky-500/25 bg-sky-500/[0.06] p-5">
              <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-sky-300">
                <Target className="h-4 w-4" />
                <span>Objectif actuel</span>
              </div>
              <p className="text-sm leading-relaxed text-slate-300">
                Recherche active d’un{' '}
                <strong className="font-semibold text-slate-100">
                  stage en administration réseaux, systèmes ou cybersécurité (Blue Team)
                </strong>{' '}
                et préparation de mon intégration en{' '}
                <strong className="font-semibold text-slate-100">
                  Master en France
                </strong>
                .
              </p>
            </div>

            {/* Languages & Qualities */}
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-slate-800 bg-obsidian-900/75 p-5">
                <div className="mb-3 flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-slate-400">
                  <Languages className="h-3.5 w-3.5 text-sky-400" />
                  <span>Langues</span>
                </div>
                <ul className="space-y-2 text-sm">
                  {PROFILE.languages.map((lang) => (
                    <li
                      key={lang.name}
                      className="flex items-center justify-between text-slate-200"
                    >
                      <span>{lang.name}</span>
                      <span className="font-mono text-xs text-slate-400">
                        {lang.level}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-slate-800 bg-obsidian-900/75 p-5">
                <div className="mb-3 flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-slate-400">
                  <Sparkles className="h-3.5 w-3.5 text-sky-400" />
                  <span>Qualités</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {PROFILE.qualities.map((quality) => (
                    <span
                      key={quality}
                      className="rounded-md border border-slate-800 bg-obsidian-950 px-2.5 py-1 text-xs font-medium text-slate-300"
                    >
                      {quality}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right: Experiences & Education */}
          <div className="space-y-8 lg:col-span-7">
            {/* Experiences */}
            <div>
              <h3 className="mb-4 flex items-center gap-2.5 font-display text-lg font-semibold text-slate-100">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-sky-500/30 bg-sky-500/10 text-sky-400">
                  <Briefcase className="h-4 w-4" />
                </span>
                <span>Expériences professionnelles</span>
              </h3>

              <div className="relative space-y-4 border-l border-slate-800 pl-6">
                {experiences.map((exp) => (
                  <article
                    key={exp.id}
                    className="relative rounded-2xl border border-slate-800 bg-obsidian-900/75 p-5 transition hover:border-slate-700"
                  >
                    <span
                      className="absolute -left-[31px] top-6 h-2.5 w-2.5 rounded-full border-2 border-sky-400 bg-obsidian-950"
                      aria-hidden="true"
                    />
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <h4 className="font-display text-base font-semibold text-slate-100">
                          {exp.role}
                        </h4>
                        <p className="text-sm font-medium text-sky-400">
                          {exp.organization}
                        </p>
                      </div>
                      <span className="rounded-md border border-slate-800 bg-obsidian-950 px-2.5 py-1 font-mono text-xs text-slate-400">
                        {exp.period}
                      </span>
                    </div>
                    <ul className="mt-3 space-y-1.5 text-sm text-slate-300">
                      {exp.details.map((detail, i) => (
                        <li key={i} className="flex gap-2">
                          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-sky-400" />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </div>

            {/* Education */}
            <div>
              <h3 className="mb-4 flex items-center gap-2.5 font-display text-lg font-semibold text-slate-100">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-emerald-500/30 bg-emerald-500/10 text-emerald-400">
                  <GraduationCap className="h-4 w-4" />
                </span>
                <span>Formations académiques</span>
              </h3>

              <div className="relative space-y-4 border-l border-slate-800 pl-6">
                {education.map((edu) => (
                  <article
                    key={edu.id}
                    className="relative rounded-2xl border border-slate-800 bg-obsidian-900/75 p-5 transition hover:border-slate-700"
                  >
                    <span
                      className="absolute -left-[31px] top-6 h-2.5 w-2.5 rounded-full border-2 border-emerald-400 bg-obsidian-950"
                      aria-hidden="true"
                    />
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <h4 className="font-display text-base font-semibold text-slate-100">
                          {edu.role}
                        </h4>
                        <p className="text-sm font-medium text-emerald-400">
                          {edu.organization}
                        </p>
                      </div>
                      <span className="rounded-md border border-slate-800 bg-obsidian-950 px-2.5 py-1 font-mono text-xs text-slate-400">
                        {edu.period}
                      </span>
                    </div>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                      {edu.details[0]}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
