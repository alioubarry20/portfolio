import { useState } from 'react';
import {
  Award,
  Calendar,
  ExternalLink,
  Flag,
  MapPin,
  ShieldCheck,
} from 'lucide-react';
import {
  CERTIFICATIONS,
  EVENTS,
  PROFILE,
  type Certification,
} from '../data/portfolio';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

function BadgeCard({ cert }: { cert: Certification }) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <a
      href={cert.badgeUrl}
      target="_blank"
      rel="noreferrer"
      className="group flex h-full flex-col rounded-2xl border border-slate-800 bg-obsidian-900/75 p-5 shadow-md shadow-black/20 transition duration-300 hover:-translate-y-1.5 hover:border-sky-500/45 hover:bg-obsidian-900 hover:shadow-xl hover:shadow-sky-500/[0.08]"
    >
      <div className="mb-4 flex items-start justify-between gap-3">
        <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-slate-800 bg-obsidian-950 p-1.5 transition duration-300 group-hover:border-sky-500/40">
          {!imgFailed ? (
            <img
              src={cert.imageUrl}
              alt={`Badge officiel ${cert.title}`}
              loading="lazy"
              onError={() => setImgFailed(true)}
              className="h-full w-full object-contain transition duration-300 group-hover:scale-110"
            />
          ) : (
            <Award className="h-8 w-8 text-sky-400" />
          )}
        </div>
        <span className="inline-flex items-center gap-1 rounded-md border border-slate-800 bg-obsidian-950 px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-slate-400">
          {cert.category}
        </span>
      </div>

      <h3 className="font-display text-base font-semibold leading-snug text-slate-100 transition group-hover:text-sky-300">
        {cert.title}
      </h3>
      <p className="mt-1 text-xs font-medium text-sky-400">{cert.issuer}</p>

      <div className="mt-auto flex items-center justify-between border-t border-slate-800/80 pt-3.5 mt-5">
        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-slate-400">
          <Calendar className="h-3.5 w-3.5 text-slate-500" />
          {cert.date}
        </span>
        <span className="inline-flex items-center gap-1 font-mono text-[11px] font-medium text-slate-300 transition group-hover:text-sky-300">
          <span>Credly</span>
          <ExternalLink className="h-3 w-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>
    </a>
  );
}

export function Certifications() {
  return (
    <section
      id="certifications"
      className="border-t border-slate-800/70 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            index="04"
            eyebrow="Certifications & Événements"
            title="Badges vérifiés Cisco &"
            accentWord="engagement cybersécurité."
            description="L’ensemble de mes certifications Cisco Networking Academy sont vérifiables en ligne via Credly."
          />
        </Reveal>

        {/* Credly Badges Grid */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CERTIFICATIONS.map((cert, idx) => (
            <Reveal key={cert.id} delay={idx * 75}>
              <BadgeCard cert={cert} />
            </Reveal>
          ))}
        </div>

        <Reveal delay={200}>
          <div className="mt-6 flex justify-end">
            <a
              href={PROFILE.credlyUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-sky-400 transition hover:text-sky-300"
            >
              <ShieldCheck className="h-4 w-4" />
              <span>Consulter mon profil Credly complet</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </Reveal>

        {/* Events */}
        <div className="mt-14">
          <Reveal>
            <h3 className="mb-5 flex items-center gap-2.5 font-display text-xl font-semibold text-slate-100">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-sky-500/30 bg-sky-500/10 text-sky-400">
                <Flag className="h-4 w-4" />
              </span>
              <span>Événements &amp; Challenges Cybersécurité</span>
            </h3>
          </Reveal>

          <div className="grid gap-6 md:grid-cols-2">
            {EVENTS.map((event, idx) => (
              <Reveal key={event.id} delay={idx * 100}>
                <article className="h-full rounded-2xl border border-slate-800 bg-obsidian-900/75 p-6 shadow-md shadow-black/20 transition duration-300 hover:-translate-y-1.5 hover:border-emerald-500/35 hover:shadow-xl hover:shadow-emerald-500/[0.06]">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-md border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 font-mono text-[11px] font-medium text-emerald-300">
                      {event.role}
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-xs text-slate-400">
                      <MapPin className="h-3.5 w-3.5 text-sky-400" />
                      {event.location}
                    </span>
                  </div>

                  <h4 className="mt-3.5 font-display text-lg font-semibold text-slate-50">
                    {event.title}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    {event.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {event.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-slate-800 bg-obsidian-950 px-2.5 py-1 font-mono text-[11px] text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
