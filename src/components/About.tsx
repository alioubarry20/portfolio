import { Briefcase, GraduationCap, Languages, Sparkles, Target } from 'lucide-react';
import { PROFILE, TIMELINE } from '../data/portfolio';
import { Reveal } from './Reveal';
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
        <Reveal>
          <SectionHeader
            index="01"
            eyebrow="À propos & Parcours"
            title="Construire, superviser et sécuriser des"
            accentWord="infrastructures fiables."
          />
        </Reveal>

        <div className="grid gap-10 lg:grid-cols-12">
          {/* Left: Bio + Objective + Languages/Qualities */}
          <div className="space-y-6 lg:col-span-5">
            <Reveal delay={80}>
              <div className="space-y-4 rounded-2xl border border-slate-800 bg-obsidian-900/75 p-6 transition duration-300 hover:border-slate-700">
                {PROFILE.aboutParagraphs.map((paragraph, idx) => (
                  <p
                    key={idx}
                    className="text-sm leading-relaxed text-slate-300 sm:text-[15px]"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </Reveal>

            {/* Objectif Stage */}
            <Reveal delay={160}>
              <div className="rounded-2xl border border-sky-500/25 bg-sky-500/[0.06] p-5 transition duration-300 hover:border-sky-400/45">
                <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-sky-300">
                  <Target className="h-4 w-4" />
                  <span>Objectif actuel</span>
                </div>
                <p className="text-sm leading-relaxed text-slate-300">
                  Recherche active d’un{' '}
                  <strong className="font-semibold text-slate-100">
                    stage en administration réseaux, systèmes ou cybersécurité défensive (Blue Team)
                  </strong>{' '}
                  pour contribuer à l’exploitation, la supervision et la sécurisation d’infrastructures IT.
                </p>
              </div>
            </Reveal>

            {/* Languages & Qualities */}
            <Reveal delay={220}>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-slate-800 bg-obsidian-900/75 p-5 transition duration-300 hover:-translate-y-1 hover:border-slate-700">
                  <div className="mb-3 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-slate-400">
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

                <div className="rounded-2xl border border-slate-800 bg-obsidian-900/75 p-5 transition duration-300 hover:-translate-y-1 hover:border-slate-700">
                  <div className="mb-3 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-slate-400">
                    <Sparkles className="h-3.5 w-3.5 text-sky-400" />
                    <span>Qualités</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {PROFILE.qualities.map((quality) => (
                      <span
                        key={quality}
                        className="rounded-md border border-slate-800 bg-obsidian-950 px-2.5 py-1 text-xs font-medium text-slate-300 transition hover:border-sky-500/40 hover:text-sky-200"
                      >
                        {quality}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right: Experiences & Education */}
          <div className="space-y-8 lg:col-span-7">
            {/* Experiences */}
            <Reveal delay={100} direction="right">
              <div>
                <h3 className="mb-4 flex items-center gap-2.5 font-display text-lg font-semibold text-slate-100">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-sky-500/30 bg-sky-500/10 text-sky-400">
                    <Briefcase className="h-4 w-4" />
                  </span>
                  <span>Expériences professionnelles</span>
                </h3>

                <div className="relative space-y-4 border-l border-slate-800 pl-6">
                  {experiences.map((exp, idx) => (
                    <Reveal key={exp.id} delay={140 + idx * 100}>
                      <article className="relative rounded-2xl border border-slate-800 bg-obsidian-900/75 p-5 transition duration-300 hover:-translate-y-1 hover:border-sky-500/35 hover:shadow-lg hover:shadow-sky-500/[0.06]">
                        <span
                          className="absolute -left-[31px] top-6 h-2.5 w-2.5 rounded-full border-2 border-sky-400 bg-obsidian-950 shadow-[0_0_8px_rgba(56,189,248,0.7)]"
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
                    </Reveal>
                  ))}
                </div>
              </div>
            </Reveal>

            {/* Education */}
            <Reveal delay={200} direction="right">
              <div>
                <h3 className="mb-4 flex items-center gap-2.5 font-display text-lg font-semibold text-slate-100">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-emerald-500/30 bg-emerald-500/10 text-emerald-400">
                    <GraduationCap className="h-4 w-4" />
                  </span>
                  <span>Formations académiques</span>
                </h3>

                <div className="relative space-y-4 border-l border-slate-800 pl-6">
                  {education.map((edu, idx) => (
                    <Reveal key={edu.id} delay={220 + idx * 100}>
                      <article className="relative rounded-2xl border border-slate-800 bg-obsidian-900/75 p-5 transition duration-300 hover:-translate-y-1 hover:border-emerald-500/35 hover:shadow-lg hover:shadow-emerald-500/[0.06]">
                        <span
                          className="absolute -left-[31px] top-6 h-2.5 w-2.5 rounded-full border-2 border-emerald-400 bg-obsidian-950 shadow-[0_0_8px_rgba(16,185,129,0.7)]"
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
                    </Reveal>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
