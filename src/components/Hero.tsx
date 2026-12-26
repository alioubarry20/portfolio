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

export function Hero() {
  return (
    <section
      id="accueil"
      className="relative overflow-hidden pb-20 pt-28 sm:pb-28 sm:pt-36"
    >
      {/* Subtle architectural background glow */}
      <div
        className="pointer-events-none absolute inset-x-0 -top-40 -z-10 mx-auto h-[460px] max-w-4xl rounded-full bg-sky-500/[0.07] blur-3xl"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left column: Identity & CTAs */}
          <div className="lg:col-span-7">
            <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-medium text-emerald-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              <span>{PROFILE.availability}</span>
            </div>

            <p className="mb-3 font-mono text-xs uppercase tracking-[0.18em] text-sky-400">
              Administration Réseaux &amp; Systèmes · Blue Team
            </p>

            <h1 className="font-display text-4xl font-bold tracking-tight text-slate-50 sm:text-5xl lg:text-[3.4rem] lg:leading-[1.08]">
              Mamadou Aliou{' '}
              <span className="bg-gradient-to-r from-sky-300 to-cyan-400 bg-clip-text text-transparent">
                Barry
              </span>
            </h1>

            <p className="mt-4 font-display text-lg font-medium text-slate-300 sm:text-xl">
              {PROFILE.headline}
            </p>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-400">
              {PROFILE.intro}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href={PROFILE.cvUrl}
                download={PROFILE.cvFilename}
                className="inline-flex items-center gap-2 rounded-xl bg-sky-500 px-5 py-3 text-sm font-semibold text-slate-950 shadow-sm shadow-sky-500/20 transition hover:bg-sky-400"
              >
                <Download className="h-4 w-4" />
                <span>Télécharger mon CV</span>
              </a>

              <a
                href="#projets"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-obsidian-900 px-5 py-3 text-sm font-semibold text-slate-100 transition hover:border-sky-500/50 hover:bg-obsidian-800"
              >
                <span>Voir mes labs &amp; projets</span>
                <ArrowRight className="h-4 w-4 text-sky-400" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-800 px-4 py-3 text-sm font-medium text-slate-300 transition hover:border-slate-700 hover:text-white"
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
                className="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-obsidian-900/70 px-3 py-2 text-xs font-medium text-slate-300 transition hover:border-slate-700 hover:text-white"
              >
                <Github className="h-4 w-4 text-slate-400" />
                <span>GitHub</span>
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-obsidian-900/70 px-3 py-2 text-xs font-medium text-slate-300 transition hover:border-slate-700 hover:text-white"
              >
                <Linkedin className="h-4 w-4 text-sky-400" />
                <span>LinkedIn</span>
              </a>
              <a
                href={PROFILE.credlyUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-obsidian-900/70 px-3 py-2 text-xs font-medium text-slate-300 transition hover:border-slate-700 hover:text-white"
              >
                <Award className="h-4 w-4 text-emerald-400" />
                <span>Credly (6 badges Cisco)</span>
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-obsidian-900/70 px-3 py-2 text-xs font-medium text-slate-300 transition hover:border-slate-700 hover:text-white"
              >
                <Mail className="h-4 w-4 text-slate-400" />
                <span className="font-mono">{PROFILE.email}</span>
              </a>
            </div>
          </div>

          {/* Right column: Portrait + Compact Terminal Profile Card */}
          <div className="lg:col-span-5">
            <div className="mx-auto max-w-md space-y-4">
              {/* Portrait Card */}
              <div className="overflow-hidden rounded-2xl border border-slate-800 bg-obsidian-900/90 p-2.5 shadow-xl shadow-black/40">
                <div className="relative overflow-hidden rounded-xl bg-obsidian-950">
                  <img
                    src={PROFILE.photoUrl}
                    alt={`Portrait de ${PROFILE.fullName}`}
                    className="aspect-[4/3] w-full object-cover object-top"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-obsidian-950/90 via-obsidian-950/30 to-transparent" />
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
                  <span className="text-emerald-400">● Blue Team</span>
                </div>
              </div>

              {/* Compact Technical Terminal Summary */}
              <div className="rounded-2xl border border-slate-800 bg-obsidian-900/90 p-4 font-mono text-xs">
                <div className="mb-3 flex items-center justify-between border-b border-slate-800 pb-2.5">
                  <div className="flex items-center gap-2 text-slate-300">
                    <Terminal className="h-3.5 w-3.5 text-sky-400" />
                    <span>aliou@supdeco:~</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-slate-700" />
                    <span className="h-2 w-2 rounded-full bg-slate-700" />
                    <span className="h-2 w-2 rounded-full bg-emerald-500/80" />
                  </div>
                </div>
                <div className="space-y-1.5 text-[11.5px] leading-relaxed">
                  <p className="text-slate-400">
                    <span className="text-sky-400">$</span> whoami --focus
                  </p>
                  <p className="text-slate-200">
                    <span className="text-slate-500">reseaux:</span> FortiGate · Cisco IOS · pfSense · EVE-NG
                  </p>
                  <p className="text-slate-200">
                    <span className="text-slate-500">cyber:</span> Wazuh SIEM · Zabbix · Wireshark · Nmap
                  </p>
                  <p className="text-slate-200">
                    <span className="text-slate-500">systemes:</span> Windows Server AD · Linux (Fedora/Ubuntu)
                  </p>
                  <p className="text-emerald-300">
                    <span className="text-slate-500">objectif:</span> Stage Admin/Cyber &amp; Master France
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
