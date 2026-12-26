import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Github,
  Maximize2,
  X,
} from 'lucide-react';
import type { Project } from '../data/portfolio';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [zoomed, setZoomed] = useState(false);

  useEffect(() => {
    setActiveImageIdx(0);
    setZoomed(false);
  }, [project]);

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (zoomed) {
          setZoomed(false);
        } else {
          onClose();
        }
      } else if (e.key === 'ArrowRight' && project.images.length > 1) {
        setActiveImageIdx((i) => (i + 1) % project.images.length);
      } else if (e.key === 'ArrowLeft' && project.images.length > 1) {
        setActiveImageIdx((i) => (i - 1 + project.images.length) % project.images.length);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, zoomed, onClose]);

  if (!project) return null;

  const currentImage = project.images[activeImageIdx] ?? project.images[0];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      onClick={onClose}
    >
      <div
        className="animate-modal-in relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-slate-700/80 bg-obsidian-900 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-slate-800 bg-obsidian-900/95 px-5 py-4 backdrop-blur-md sm:px-6">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="rounded-md border border-sky-500/30 bg-sky-500/10 px-2 py-0.5 font-mono text-xs font-semibold text-sky-300">
              {project.index}
            </span>
            <span className="font-mono text-xs text-slate-400">
              {project.category} · {project.period}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-800 bg-obsidian-950 text-slate-400 transition hover:border-slate-700 hover:text-white"
            aria-label="Fermer la fenêtre"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-6 p-5 sm:p-6">
          {/* Header */}
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-sky-400">
              {project.context}
            </p>
            <h3
              id="modal-project-title"
              className="mt-1.5 font-display text-2xl font-bold text-slate-50 sm:text-3xl"
            >
              {project.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-[15px]">
              {project.description}
            </p>
          </div>

          {/* Image gallery */}
          {currentImage && (
            <div className="space-y-3">
              <div className="group relative overflow-hidden rounded-xl border border-slate-800 bg-obsidian-950">
                <img
                  src={currentImage.src}
                  alt={currentImage.caption}
                  className="max-h-[420px] w-full cursor-zoom-in object-contain bg-obsidian-950"
                  onClick={() => setZoomed(true)}
                />
                <button
                  type="button"
                  onClick={() => setZoomed(true)}
                  className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-lg border border-slate-700/80 bg-obsidian-950/85 px-2.5 py-1.5 font-mono text-[11px] text-slate-200 backdrop-blur-sm transition hover:border-sky-500/50 hover:text-white"
                >
                  <Maximize2 className="h-3.5 w-3.5 text-sky-400" />
                  <span>Agrandir</span>
                </button>

                {project.images.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveImageIdx(
                          (i) => (i - 1 + project.images.length) % project.images.length
                        )
                      }
                      className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full border border-slate-700/80 bg-obsidian-950/85 p-2 text-slate-200 transition hover:border-sky-500/50 hover:text-white"
                      aria-label="Capture précédente"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveImageIdx((i) => (i + 1) % project.images.length)
                      }
                      className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full border border-slate-700/80 bg-obsidian-950/85 p-2 text-slate-200 transition hover:border-sky-500/50 hover:text-white"
                      aria-label="Capture suivante"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
                <span>{currentImage.caption}</span>
                {project.images.length > 1 && (
                  <span className="font-mono text-slate-500">
                    Capture {activeImageIdx + 1} / {project.images.length}
                  </span>
                )}
              </div>

              {project.images.length > 1 && (
                <div className="flex gap-2.5 overflow-x-auto pb-1">
                  {project.images.map((img, idx) => (
                    <button
                      key={img.src}
                      type="button"
                      onClick={() => setActiveImageIdx(idx)}
                      className={`h-16 w-28 shrink-0 overflow-hidden rounded-lg border transition ${
                        idx === activeImageIdx
                          ? 'border-sky-400 ring-2 ring-sky-400/25'
                          : 'border-slate-800 opacity-65 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={img.src}
                        alt={img.caption}
                        className="h-full w-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Key technical points */}
          <div className="rounded-xl border border-slate-800 bg-obsidian-950/70 p-5">
            <h4 className="mb-3 font-mono text-xs font-semibold uppercase tracking-wider text-sky-400">
              Architecture &amp; réalisations clés
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-300">
              {project.highlights.map((item, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Stack & Footer CTA */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-800 pt-5">
            <div className="flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-slate-800 bg-obsidian-950 px-2.5 py-1 font-mono text-xs text-slate-300"
                >
                  {tech}
                </span>
              ))}
            </div>

            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-sky-500 px-4 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-sky-400"
              >
                <Github className="h-4 w-4" />
                <span>Voir sur GitHub</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Fullscreen Lightbox */}
      {zoomed && currentImage && (
        <div
          className="fixed inset-0 z-[60] flex flex-col items-center justify-center bg-black/95 p-4"
          onClick={(e) => {
            e.stopPropagation();
            setZoomed(false);
          }}
        >
          <button
            type="button"
            onClick={() => setZoomed(false)}
            className="absolute right-5 top-5 inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-700 bg-obsidian-900 text-slate-200 hover:text-white"
            aria-label="Fermer le zoom"
          >
            <X className="h-5 w-5" />
          </button>
          <img
            src={currentImage.src}
            alt={currentImage.caption}
            className="max-h-[85vh] max-w-[95vw] rounded-lg border border-slate-800 object-contain"
            onClick={(e) => e.stopPropagation()}
          />
          <p className="mt-3 max-w-3xl text-center text-xs text-slate-300">
            {currentImage.caption}
          </p>
        </div>
      )}
    </div>
  );
}
