import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Award,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Terminal,
} from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { Reveal } from './Reveal';

function useTypewriter(words: string[], typingMs = 55, deletingMs = 32, pauseMs = 1900) {
  const [wordIdx, setWordIdx] = useState(0);
  const [text, setText] = useState(words[0] ?? '');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion || words.length === 0) return;

    const currentWord = words[wordIdx % words.length];

    const timer = window.setTimeout(
      () => {
        if (!isDeleting) {
          if (text.length < currentWord.length) {
            setText(currentWord.slice(0, text.length + 1));
          } else {
            setIsDeleting(true);
          }
        } else {
          if (text.length > 0) {
            setText(currentWord.slice(0, text.length - 1));
          } else {
            setIsDeleting(false);
            setWordIdx((prev) => (prev + 1) % words.length);
          }
        }
      },
      !isDeleting && text.length === currentWord.length
        ? pauseMs
        : isDeleting
        ? deletingMs
        : typingMs
    );

    return () => window.clearTimeout(timer);
  }, [text, isDeleting, wordIdx, words, typingMs, deletingMs, pauseMs]);

  return text;
}

const TERMINAL_LINES = [
  { key: 'reseaux:', value: 'FortiGate · Cisco IOS · pfSense · EVE-NG', color: 'text-slate-200' },
  { key: 'cyber:', value: 'Wazuh SIEM · Zabbix · Wireshark · Nmap', color: 'text-slate-200' },
  { key: 'systemes:', value: 'Windows Server AD · Linux (Fedora/Ubuntu)', color: 'text-slate-200' },
  { key: 'objectif:', value: 'Stage Admin Réseaux, Systèmes & Blue Team', color: 'text-emerald-300' },
];

export function Hero() {
  const typedRole = useTypewriter(PROFILE.heroRoles);
  const [visibleLines, setVisibleLines] = useState(0);

  useEffect(() => {
    const timers = TERMINAL_LINES.map((_, idx) =>
      window.setTimeout(() => setVisibleLines(idx + 1), 350 + idx * 240)
    );
    return () => timers.forEach((t) => window.clearTimeout(t));
  }, []);

  return (
    <section
      id="accueil"
      className="relative overflow-hidden pb-16 pt-28 sm:pb-24 sm:pt-36"
    >
      {/* Subtle animated ambient glow */}
      <div
        className="pointer-events-none absolute inset-x-0 -top-40 -z-10 mx-auto h-[480px] max-w-4xl rounded-full bg-sky-500/[0.08] blur-3xl animate-glow-pulse"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left column: Identity & CTAs */}
          <div className="lg:col-span-7">
            <Reveal delay={0}>
              <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-medium text-emerald-300">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                <span>{PROFILE.availability}</span>
              </div>
            </Reveal>

            <Reveal delay={80}>
              <p className="mb-3 font-mono text-xs uppercase tracking-[0.18em] text-sky-400">
                {PROFILE.headline}
              </p>

              <h1 className="font-display text-4xl font-bold tracking-tight text-slate-50 sm:text-5xl lg:text-[3.5rem] lg:leading-[1.06]">
                Mamadou Aliou{' '}
                <span className="bg-gradient-to-r from-sky-300 via-cyan-300 to-sky-400 bg-clip-text text-transparent">
                  Barry
                </span>
              </h1>
            </Reveal>

            {/* Animated typewriter tagline */}
            <Reveal delay={160}>
              <div className="mt-4 inline-flex min-h-[2.25rem] items-center rounded-lg border border-sky-500/20 bg-obsidian-900/80 px-3.5 py-1.5 font-mono text-sm font-medium text-sky-300 sm:text-base">
                <span className="mr-2 text-slate-500">&gt;</span>
                <span>{typedRole}</span>
                <span
                  className="ml-1 inline-block h-4 w-[2px] bg-sky-400 animate-cursor"
                  aria-hidden="true"
                />
              </div>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-400">
                {PROFILE.intro}
              </p>
            </Reveal>

            <Reveal delay={240}>
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href={PROFILE.cvUrl}
                  download={PROFILE.cvFilename}
                  className="inline-flex items-center gap-2 rounded-xl bg-sky-500 px-5 py-3 text-sm font-semibold text-slate-950 shadow-md shadow-sky-500/20 transition duration-200 hover:-translate-y-0.5 hover:bg-sky-400 hover:shadow-lg hover:shadow-sky-500/30"
                >
                  <Download className="h-4 w-4" />
                  <span>Télécharger mon CV</span>
                </a>

                <a
                  href="#projets"
                  className="group inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-obsidian-900/90 px-5 py-3 text-sm font-semibold text-slate-100 transition duration-200 hover:-translate-y-0.5 hover:border-sky-500/50 hover:bg-obsidian-800"
                >
                  <span>Voir mes labs &amp; projets</span>
                  <ArrowRight className="h-4 w-4 text-sky-400 transition-transform duration-200 group-hover:translate-x-1" />
                </a>

                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-800 px-4 py-3 text-sm font-medium text-slate-300 transition duration-200 hover:-translate-y-0.5 hover:border-slate-700 hover:text-white"
                >
                  <span>Me contacter</span>
                </a>
              </div>

              {/* Social / profile links */}
              <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-slate-800/80 pt-6">
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-obsidian-900/70 px-3 py-2 text-xs font-medium text-slate-300 transition duration-200 hover:-translate-y-0.5 hover:border-sky-500/40 hover:text-white"
                >
                  <Github className="h-4 w-4 text-slate-400" />
                  <span>GitHub</span>
                </a>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-obsidian-900/70 px-3 py-2 text-xs font-medium text-slate-300 transition duration-200 hover:-translate-y-0.5 hover:border-sky-500/40 hover:text-white"
                >
                  <Linkedin className="h-4 w-4 text-sky-400" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={PROFILE.credlyUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-obsidian-900/70 px-3 py-2 text-xs font-medium text-slate-300 transition duration-200 hover:-translate-y-0.5 hover:border-emerald-500/40 hover:text-white"
                >
                  <Award className="h-4 w-4 text-emerald-400" />
                  <span>Credly (6 badges Cisco)</span>
                </a>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-obsidian-900/70 px-3 py-2 text-xs font-medium text-slate-300 transition duration-200 hover:-translate-y-0.5 hover:border-sky-500/40 hover:text-white"
                >
                  <Mail className="h-4 w-4 text-slate-400" />
                  <span className="font-mono">{PROFILE.email}</span>
                </a>
              </div>
            </Reveal>
          </div>

          {/* Right column: Floating Portrait + Animated Terminal Card */}
          <div className="lg:col-span-5">
            <Reveal delay={180} direction="right">
              <div className="mx-auto max-w-md space-y-4">
                {/* Portrait Card */}
                <div className="animate-float-slow overflow-hidden rounded-2xl border border-slate-800 bg-obsidian-900/90 p-2.5 shadow-xl shadow-black/40 transition duration-300 hover:border-sky-500/40 hover:shadow-sky-500/10">
                  <div className="group relative overflow-hidden rounded-xl bg-obsidian-950">
                    <img
                      src={PROFILE.photoUrl}
                      alt={`${PROFILE.fullName} en laboratoire réseau`}
                      className="aspect-[4/3] w-full object-cover object-center transition duration-500 group-hover:scale-[1.03]"
                    />
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-obsidian-950/85 via-obsidian-950/25 to-transparent" />
                    <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-md border border-slate-700/80 bg-obsidian-950/85 px-2.5 py-1 font-mono text-[11px] text-slate-200 backdrop-blur-sm">
                        <MapPin className="h-3 w-3 text-sky-400" />
                        Dakar, Sénégal
                      </span>
                      <span className="rounded-md border border-sky-500/30 bg-sky-500/15 px-2.5 py-1 font-mono text-[11px] font-medium text-sky-300 backdrop-blur-sm">
                        L3 RSS · SUPDECO
                      </span>
                    </div>
                  </div>
                  <div className="mt-2.5 flex items-center justify-between px-1.5 font-mono text-[11px] text-slate-400">
                    <span>{PROFILE.coordinates}</span>
                    <span className="inline-flex items-center gap-1.5 text-emerald-400">
                      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                      Blue Team
                    </span>
                  </div>
                </div>

                {/* Animated Technical Terminal Summary */}
                <div className="rounded-2xl border border-slate-800 bg-obsidian-900/90 p-4 font-mono text-xs shadow-lg shadow-black/30 transition duration-300 hover:border-sky-500/35">
                  <div className="mb-3 flex items-center justify-between border-b border-slate-800 pb-2.5">
                    <div className="flex items-center gap-2 text-slate-300">
                      <Terminal className="h-3.5 w-3.5 text-sky-400" />
                      <span>aliou@supdeco:~</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-slate-700" />
                      <span className="h-2 w-2 rounded-full bg-slate-700" />
                      <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500/90" />
                    </div>
                  </div>
                  <div className="space-y-1.5 text-[11.5px] leading-relaxed">
                    <p className="text-slate-400">
                      <span className="text-sky-400">$</span> whoami --focus
                    </p>
                    {TERMINAL_LINES.map((line, idx) => (
                      <p
                        key={line.key}
                        className={`transition-all duration-500 ${line.color} ${
                          idx < visibleLines
                            ? 'translate-x-0 opacity-100'
                            : '-translate-x-2 opacity-0'
                        }`}
                      >
                        <span className="text-slate-500">{line.key}</span> {line.value}
                      </p>
                    ))}
                    <p className="pt-0.5 text-slate-400">
                      <span className="text-sky-400">$</span>{' '}
                      <span
                        className="inline-block h-3.5 w-2 translate-y-0.5 bg-sky-400/80 animate-cursor"
                        aria-hidden="true"
                      />
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
