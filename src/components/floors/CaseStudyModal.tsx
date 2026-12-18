import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Github, ExternalLink, CheckCircle2, Layers } from 'lucide-react';
import { ProjectItem } from '../../data/portfolioData';
import { ProjectPreviewGraphic } from '../ui/ProjectPreviewGraphic';

interface CaseStudyModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export const CaseStudyModal: React.FC<CaseStudyModalProps> = ({ project, onClose }) => {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && project) onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          onClick={onClose}
        >
          <motion.div
            layoutId={`project-card-${project.id}`}
            role="dialog"
            aria-modal="true"
            aria-label={project.title}
            onClick={(e) => e.stopPropagation()}
            className="obsidian-glass w-full max-w-2xl rounded-3xl overflow-hidden shadow-2xl my-auto"
          >
            <div className="p-5 sm:p-7 space-y-6">
              {/* Top Bar */}
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 font-mono text-[11px] text-sky-400">
                    <Layers className="w-3.5 h-3.5" />
                    <span>CASE STUDY // {project.year}</span>
                  </div>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-slate-50">
                    {project.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close case study"
                  className="p-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 hover:text-white transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Architecture Visual */}
              <ProjectPreviewGraphic type={project.visualType} />

              {/* Metadata Strip (unique per project) */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="rounded-xl bg-white/[0.03] border border-white/10 p-3">
                  <div className="font-mono text-[10px] text-slate-500 uppercase">Role</div>
                  <div className="text-xs font-medium text-slate-100 mt-1">{project.role}</div>
                </div>
                <div className="rounded-xl bg-white/[0.03] border border-white/10 p-3">
                  <div className="font-mono text-[10px] text-slate-500 uppercase">Stage</div>
                  <div className="text-xs font-medium text-slate-100 mt-1">{project.timeline}</div>
                </div>
                <div className="rounded-xl bg-white/[0.03] border border-white/10 p-3">
                  <div className="font-mono text-[10px] text-slate-500 uppercase">Scope</div>
                  <div className="text-xs font-medium text-slate-100 mt-1">{project.scope}</div>
                </div>
              </div>

              {/* Summary & Architecture Highlights */}
              <div className="space-y-3">
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                  {project.summary}
                </p>
                <div className="space-y-2 pt-1">
                  <div className="font-mono text-[11px] text-slate-400 uppercase tracking-wider">
                    Architecture &amp; Engineering Outcomes
                  </div>
                  {project.architectureHighlights.map((point) => (
                    <div key={point} className="flex items-start gap-2.5 text-sm text-slate-200">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tech Stack */}
              <div className="flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="px-2.5 py-1 rounded-lg bg-white/[0.04] border border-white/10 font-mono text-xs text-sky-200"
                  >
                    {t}
                  </span>
                ))}
              </div>

              {/* Footer Links */}
              <div className="flex flex-wrap items-center justify-end gap-3 pt-2 border-t border-white/10">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-medium text-slate-100 transition-colors"
                >
                  <Github className="w-4 h-4" />
                  <span>
                    {project.githubUrl === 'https://github.com/Chozharajan2001'
                      ? 'GitHub Profile (Proprietary)'
                      : 'View Source Repo'}
                  </span>
                </a>
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-sky-400 hover:bg-sky-300 text-slate-950 text-xs font-semibold transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>Open Live App</span>
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
