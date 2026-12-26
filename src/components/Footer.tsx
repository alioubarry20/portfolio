import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export function Footer() {
  return (
    <footer className="border-t border-slate-800/80 bg-obsidian-950 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 sm:flex-row sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-sky-500/35 bg-sky-500/10 font-mono text-xs font-bold text-sky-300">
            {PROFILE.initials}
          </span>
          <div className="text-center sm:text-left">
            <p className="font-display text-sm font-semibold text-slate-200">
              {PROFILE.fullName}
            </p>
            <p className="font-mono text-[11px] text-slate-500">
              © {new Date().getFullYear()} · Réseaux, Systèmes &amp; Cybersécurité · Dakar
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 bg-obsidian-900 text-slate-400 transition hover:border-slate-700 hover:text-white"
            aria-label="GitHub"
          >
            <Github className="h-4 w-4" />
          </a>
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 bg-obsidian-900 text-slate-400 transition hover:border-slate-700 hover:text-sky-400"
            aria-label="LinkedIn"
          >
            <Linkedin className="h-4 w-4" />
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 bg-obsidian-900 text-slate-400 transition hover:border-slate-700 hover:text-white"
            aria-label="Email"
          >
            <Mail className="h-4 w-4" />
          </a>
          <a
            href="#accueil"
            className="ml-2 inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-800 bg-obsidian-900 px-3 font-mono text-xs text-slate-300 transition hover:border-sky-500/40 hover:text-sky-300"
            aria-label="Retour en haut de page"
          >
            <ArrowUp className="h-3.5 w-3.5" />
            <span>Haut</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
