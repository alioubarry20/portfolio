import { useState } from 'react';
import {
  ArrowUpRight,
  Eye,
  Github,
  Images,
  Star,
} from 'lucide-react';
import {
  PROFILE,
  PROJECTS,
  type Project,
  type ProjectCategory,
} from '../data/portfolio';
import { ProjectModal } from './ProjectModal';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

const CATEGORIES: Array<'Tous' | ProjectCategory> = [
  'Tous',
  'Réseaux & Infra',
  'Cybersécurité',
  'Systèmes',
  'Développement & IT',
];

export function Projects() {
  const [selectedCategory, setSelectedCategory] = useState<'Tous' | ProjectCategory>('Tous');
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  const filteredProjects =
    selectedCategory === 'Tous'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === selectedCategory);

  const countFor = (cat: 'Tous' | ProjectCategory) =>
    cat === 'Tous'
      ? PROJECTS.length
      : PROJECTS.filter((p) => p.category === cat).length;

  return (
    <section
      id="projets"
      className="border-t border-slate-800/70 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            index="03"
            eyebrow="Projets & Labs"
            title="Réalisations techniques et"
            accentWord="laboratoires documentés."
            description="Clique sur n’importe quelle carte pour explorer l’architecture détaillée et visualiser les captures de mes labs en plein écran."
          />
        </Reveal>

        {/* Category Filters */}
        <Reveal delay={80}>
          <div
            className="mb-10 flex flex-wrap items-center gap-2"
            role="tablist"
            aria-label="Filtrer les projets par domaine"
          >
            {CATEGORIES.map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedCategory(category)}
                  className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2 text-xs font-semibold transition duration-200 sm:text-sm ${
                    isSelected
                      ? 'border-sky-500/50 bg-sky-500/15 text-sky-300 shadow-sm shadow-sky-500/15'
                      : 'border-slate-800 bg-obsidian-900/70 text-slate-400 hover:-translate-y-0.5 hover:border-slate-700 hover:text-slate-200'
                  }`}
                >
                  <span>{category}</span>
                  <span
                    className={`rounded-md px-1.5 py-0.5 font-mono text-[11px] ${
                      isSelected
                        ? 'bg-sky-500/20 text-sky-200'
                        : 'bg-obsidian-950 text-slate-500'
                    }`}
                  >
                    {countFor(category)}
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Projects Grid */}
        <div className="grid gap-6 md:grid-cols-2">
          {filteredProjects.map((project, idx) => {
            const cover = project.images[0];
            return (
              <article
                key={`${selectedCategory}-${project.id}`}
                style={{ animationDelay: `${Math.min(idx, 5) * 65}ms` }}
                className="animate-card-in group flex flex-col overflow-hidden rounded-2xl border border-slate-800 bg-obsidian-900/80 shadow-md shadow-black/25 transition duration-300 hover:-translate-y-1.5 hover:border-sky-500/45 hover:bg-obsidian-900 hover:shadow-xl hover:shadow-sky-500/[0.08]"
              >
                {/* Preview area */}
                <button
                  type="button"
                  onClick={() => setActiveProject(project)}
                  className="relative block aspect-video w-full overflow-hidden border-b border-slate-800 bg-obsidian-950 text-left focus:outline-none"
                  aria-label={`Ouvrir les détails de ${project.title}`}
                >
                  {cover && (
                    <img
                      src={cover.src}
                      alt={cover.caption}
                      loading="lazy"
                      className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-105"
                    />
                  )}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian-950/80 via-obsidian-950/15 to-transparent" />

                  <div className="absolute left-3.5 top-3.5 flex items-center gap-2">
                    <span className="rounded-lg border border-slate-700/80 bg-obsidian-950/85 px-2.5 py-1 font-mono text-xs font-semibold text-slate-200 backdrop-blur-sm">
                      {project.index}
                    </span>
                    {project.featured && (
                      <span className="inline-flex items-center gap-1 rounded-lg border border-sky-500/35 bg-sky-500/15 px-2.5 py-1 font-mono text-[11px] font-medium text-sky-300 backdrop-blur-sm">
                        <Star className="h-3 w-3 fill-sky-400/40" />
                        Phare
                      </span>
                    )}
                  </div>

                  <div className="absolute right-3.5 top-3.5 flex items-center gap-2">
                    {project.images.length > 1 && (
                      <span className="inline-flex items-center gap-1 rounded-lg border border-slate-700/80 bg-obsidian-950/85 px-2 py-1 font-mono text-[11px] text-slate-300 backdrop-blur-sm">
                        <Images className="h-3 w-3 text-sky-400" />
                        {project.images.length}
                      </span>
                    )}
                    <span className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-700/80 bg-obsidian-950/85 text-slate-200 backdrop-blur-sm transition duration-300 group-hover:rotate-12 group-hover:border-sky-400 group-hover:text-sky-300">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                </button>

                {/* Card body */}
                <div className="flex flex-1 flex-col p-6">
                  <div className="mb-2 flex items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-wider">
                    <span className="text-sky-400">{project.category}</span>
                    <span className="text-slate-500">{project.period}</span>
                  </div>

                  <h3 className="font-display text-xl font-semibold text-slate-50 transition group-hover:text-sky-300">
                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      className="text-left focus:outline-none"
                    >
                      {project.title}
                    </button>
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                    {project.summary}
                  </p>

                  {/* Tech stack */}
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {project.stack.slice(0, 5).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-slate-800 bg-obsidian-950 px-2.5 py-1 font-mono text-[11px] text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.stack.length > 5 && (
                      <span className="rounded-md border border-slate-800 bg-obsidian-950 px-2 py-1 font-mono text-[11px] text-slate-500">
                        +{project.stack.length - 5}
                      </span>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="mt-auto flex items-center justify-between gap-3 border-t border-slate-800/80 pt-4 mt-6">
                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-400 transition hover:text-sky-300"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      <span>Détails &amp; captures</span>
                    </button>

                    {project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-obsidian-950 px-3 py-1.5 font-mono text-xs text-slate-300 transition hover:border-sky-500/40 hover:text-white"
                      >
                        <Github className="h-3.5 w-3.5" />
                        <span>Dépôt GitHub</span>
                      </a>
                    ) : (
                      <span className="font-mono text-[11px] text-slate-500">
                        Lab / Prestation locale
                      </span>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Link to all GitHub repos */}
        <Reveal delay={160}>
          <div className="mt-10 text-center">
            <a
              href={`${PROFILE.githubUrl}?tab=repositories`}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-2 rounded-xl border border-slate-800 bg-obsidian-900 px-5 py-3 text-sm font-medium text-slate-300 transition duration-200 hover:-translate-y-0.5 hover:border-sky-500/40 hover:text-white"
            >
              <Github className="h-4 w-4 text-sky-400" />
              <span>Voir tous mes dépôts publics sur GitHub (@{PROFILE.githubHandle})</span>
              <ArrowUpRight className="h-4 w-4 text-slate-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-sky-300" />
            </a>
          </div>
        </Reveal>
      </div>

      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </section>
  );
}
