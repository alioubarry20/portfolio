import { useState, type FormEvent } from 'react';
import {
  Award,
  Check,
  Copy,
  Download,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

export function Contact() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const mailSubject = encodeURIComponent(
      subject.trim() || `Contact portfolio — ${name.trim() || 'Opportunité'}`
    );
    const mailBody = encodeURIComponent(
      `Bonjour Mamadou Aliou,\n\n${message.trim()}\n\n---\nNom : ${name.trim()}\nEmail : ${email.trim()}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${mailSubject}&body=${mailBody}`;
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      className="border-t border-slate-800/70 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            index="05"
            eyebrow="Contact"
            title="Échangeons sur un stage ou un"
            accentWord="projet IT."
            description="Je suis disponible pour échanger autour d’un stage en administration réseaux, systèmes ou cybersécurité défensive (Blue Team), ou d’une collaboration technique."
          />
        </Reveal>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left: Direct contact channels */}
          <div className="min-w-0 space-y-4 lg:col-span-5">
            <Reveal delay={80} className="min-w-0">
              <div className="space-y-4">
                {/* Email card with copy */}
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-800 bg-obsidian-900/75 p-4 transition duration-200 hover:-translate-y-0.5 hover:border-sky-500/40 sm:flex-nowrap">
                  <div className="flex min-w-0 items-center gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-sky-500/30 bg-sky-500/10 text-sky-400">
                      <Mail className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                        Email
                      </p>
                      <a
                        href={`mailto:${PROFILE.email}`}
                        className="block truncate font-mono text-sm font-medium text-slate-100 hover:text-sky-300"
                      >
                        {PROFILE.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-slate-800 bg-obsidian-950 px-3 py-1.5 font-mono text-xs text-slate-300 transition hover:border-sky-500/40 hover:text-white"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                        <span className="text-emerald-300">Copié</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copier</span>
                      </>
                    )}
                  </button>
                </div>

                {/* LinkedIn */}
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between gap-3 rounded-2xl border border-slate-800 bg-obsidian-900/75 p-4 transition duration-200 hover:-translate-y-0.5 hover:border-sky-500/40"
                >
                  <div className="flex items-center gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-sky-500/30 bg-sky-500/10 text-sky-400">
                      <Linkedin className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                        LinkedIn
                      </p>
                      <p className="text-sm font-medium text-slate-100">
                        Mamadou Aliou Barry
                      </p>
                    </div>
                  </div>
                  <ExternalLink className="h-4 w-4 text-slate-500" />
                </a>

                {/* GitHub */}
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between gap-3 rounded-2xl border border-slate-800 bg-obsidian-900/75 p-4 transition duration-200 hover:-translate-y-0.5 hover:border-sky-500/40"
                >
                  <div className="flex items-center gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-700 bg-obsidian-950 text-slate-200">
                      <Github className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                        GitHub
                      </p>
                      <p className="font-mono text-sm font-medium text-slate-100">
                        github.com/{PROFILE.githubHandle}
                      </p>
                    </div>
                  </div>
                  <ExternalLink className="h-4 w-4 text-slate-500" />
                </a>

                {/* Credly */}
                <a
                  href={PROFILE.credlyUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between gap-3 rounded-2xl border border-slate-800 bg-obsidian-900/75 p-4 transition duration-200 hover:-translate-y-0.5 hover:border-emerald-500/40"
                >
                  <div className="flex items-center gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-emerald-500/30 bg-emerald-500/10 text-emerald-400">
                      <Award className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                        Credly
                      </p>
                      <p className="text-sm font-medium text-slate-100">
                        6 badges Cisco vérifiés
                      </p>
                    </div>
                  </div>
                  <ExternalLink className="h-4 w-4 text-slate-500" />
                </a>

                {/* Location + CV */}
                <div className="flex items-center justify-between gap-3 rounded-2xl border border-slate-800 bg-obsidian-900/75 p-4">
                  <div className="flex items-center gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-700 bg-obsidian-950 text-sky-400">
                      <MapPin className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                        Localisation
                      </p>
                      <p className="text-sm font-medium text-slate-100">
                        {PROFILE.location}
                      </p>
                    </div>
                  </div>
                  <a
                    href={PROFILE.cvUrl}
                    download={PROFILE.cvFilename}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-sky-500/35 bg-sky-500/10 px-3 py-1.5 text-xs font-semibold text-sky-300 transition hover:bg-sky-500/20"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>CV</span>
                  </a>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right: Contact Form */}
          <div className="min-w-0 lg:col-span-7">
            <Reveal delay={140} direction="right" className="min-w-0">
              <form
                onSubmit={handleSubmit}
                className="rounded-2xl border border-slate-800 bg-obsidian-900/75 p-6 shadow-md shadow-black/20 sm:p-8"
              >
                <h3 className="font-display text-lg font-semibold text-slate-100">
                  Envoyer un message direct
                </h3>
                <p className="mt-1 text-sm text-slate-400">
                  Le formulaire prépare automatiquement un e-mail pré-rempli vers{' '}
                  <span className="font-mono text-slate-300">{PROFILE.email}</span>.
                </p>

                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block font-mono text-xs uppercase tracking-wider text-slate-400"
                    >
                      Nom / Organisation
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Ex. Responsable DSI / Recruteur"
                      className="w-full rounded-xl border border-slate-800 bg-obsidian-950 px-4 py-2.5 text-sm text-slate-100 placeholder-slate-500 outline-none transition focus:border-sky-500"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-1.5 block font-mono text-xs uppercase tracking-wider text-slate-400"
                    >
                      Votre email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="nom@entreprise.com"
                      className="w-full rounded-xl border border-slate-800 bg-obsidian-950 px-4 py-2.5 text-sm text-slate-100 placeholder-slate-500 outline-none transition focus:border-sky-500"
                    />
                  </div>
                </div>

                <div className="mt-4">
                  <label
                    htmlFor="contact-subject"
                    className="mb-1.5 block font-mono text-xs uppercase tracking-wider text-slate-400"
                  >
                    Objet
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    required
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Ex. Proposition de stage Réseaux / Cybersécurité"
                    className="w-full rounded-xl border border-slate-800 bg-obsidian-950 px-4 py-2.5 text-sm text-slate-100 placeholder-slate-500 outline-none transition focus:border-sky-500"
                  />
                </div>

                <div className="mt-4">
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block font-mono text-xs uppercase tracking-wider text-slate-400"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Décrivez votre besoin, mission ou opportunité..."
                    className="w-full resize-none rounded-xl border border-slate-800 bg-obsidian-950 px-4 py-2.5 text-sm text-slate-100 placeholder-slate-500 outline-none transition focus:border-sky-500"
                  />
                </div>

                {submitted && (
                  <div className="mt-4 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-xs text-emerald-300">
                    Votre messagerie devrait s’ouvrir avec le message pré-rempli. Si ce n’est pas le cas, vous pouvez copier l’adresse{' '}
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="font-mono underline hover:text-emerald-200"
                    >
                      {PROFILE.email}
                    </button>
                    .
                  </div>
                )}

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-xl bg-sky-500 px-5 py-3 text-sm font-semibold text-slate-950 shadow-md shadow-sky-500/20 transition duration-200 hover:-translate-y-0.5 hover:bg-sky-400"
                  >
                    <Send className="h-4 w-4" />
                    <span>Ouvrir dans ma messagerie</span>
                  </button>
                  <span className="font-mono text-[11px] text-slate-500">
                    Réponse rapide · Dakar (UTC+0)
                  </span>
                </div>
              </form>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
