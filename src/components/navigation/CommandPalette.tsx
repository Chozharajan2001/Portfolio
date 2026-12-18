import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ArrowRight, Github, Linkedin, Mail, Layers, FolderGit2, X } from 'lucide-react';
import { CONTACT_INFO, FLOORS, FloorId, PROJECTS, ProjectItem } from '../../data/portfolioData';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectFloor: (floorId: FloorId) => void;
  onSelectProject: (project: ProjectItem) => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  isOpen,
  onClose,
  onSelectFloor,
  onSelectProject,
}) => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen) setQuery('');
  }, [isOpen]);

  const q = query.trim().toLowerCase();

  const matchedFloors = useMemo(
    () =>
      FLOORS.filter(
        (f) =>
          !q ||
          f.label.toLowerCase().includes(q) ||
          f.subtitle.toLowerCase().includes(q) ||
          f.code.toLowerCase().includes(q)
      ),
    [q]
  );

  const matchedProjects = useMemo(
    () =>
      PROJECTS.filter(
        (p) =>
          !q ||
          p.title.toLowerCase().includes(q) ||
          p.tech.some((t) => t.toLowerCase().includes(q)) ||
          p.category.toLowerCase().includes(q)
      ),
    [q]
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-start justify-center pt-20 px-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            role="dialog"
            aria-modal="true"
            aria-label="Command Palette"
            onClick={(e) => e.stopPropagation()}
            className="obsidian-glass w-full max-w-xl rounded-2xl overflow-hidden shadow-2xl"
          >
            {/* Search Input */}
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-white/10">
              <Search className="w-4 h-4 text-sky-400 shrink-0" />
              <input
                autoFocus
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to floor, project, or stack (e.g. ZATCA, Next.js)..."
                className="w-full bg-transparent text-sm text-slate-100 placeholder-slate-500 focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close command palette"
                className="p-1 rounded-lg text-slate-400 hover:text-slate-100 hover:bg-white/10"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="max-h-[60vh] overflow-y-auto p-3 space-y-4">
              {/* Floors */}
              {matchedFloors.length > 0 && (
                <div>
                  <div className="px-2 pb-1.5 font-mono text-[10px] uppercase tracking-widest text-slate-500">
                    Elevator Floors
                  </div>
                  <div className="space-y-1">
                    {matchedFloors.map((floor) => (
                      <button
                        key={floor.id}
                        type="button"
                        onClick={() => {
                          onSelectFloor(floor.id);
                          onClose();
                        }}
                        className="w-full flex items-center justify-between px-3 py-2 rounded-xl hover:bg-sky-400/10 text-left group transition-colors"
                      >
                        <div className="flex items-center gap-3">
                          <Layers className="w-4 h-4 text-sky-400" />
                          <span className="font-mono text-xs text-slate-400">{floor.index}</span>
                          <span className="text-sm text-slate-100 font-medium">{floor.label}</span>
                          <span className="text-xs text-slate-500 hidden sm:inline">
                            — {floor.subtitle}
                          </span>
                        </div>
                        <ArrowRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-sky-300" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Projects */}
              {matchedProjects.length > 0 && (
                <div>
                  <div className="px-2 pb-1.5 font-mono text-[10px] uppercase tracking-widest text-slate-500">
                    Case Studies
                  </div>
                  <div className="space-y-1">
                    {matchedProjects.map((project) => (
                      <button
                        key={project.id}
                        type="button"
                        onClick={() => {
                          onSelectFloor('works');
                          onSelectProject(project);
                          onClose();
                        }}
                        className="w-full flex items-center justify-between px-3 py-2 rounded-xl hover:bg-emerald-400/10 text-left group transition-colors"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <FolderGit2 className="w-4 h-4 text-emerald-400 shrink-0" />
                          <span className="text-sm text-slate-100 truncate">{project.shortTitle}</span>
                          <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-white/5 text-slate-400 shrink-0">
                            {project.badge}
                          </span>
                        </div>
                        <ArrowRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-emerald-300 shrink-0" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Direct Actions */}
              <div>
                <div className="px-2 pb-1.5 font-mono text-[10px] uppercase tracking-widest text-slate-500">
                  Direct Links
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-1.5">
                  <a
                    href={CONTACT_INFO.github}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-xs text-slate-200"
                  >
                    <Github className="w-3.5 h-3.5 text-sky-400" />
                    GitHub
                  </a>
                  <a
                    href={CONTACT_INFO.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-xs text-slate-200"
                  >
                    <Linkedin className="w-3.5 h-3.5 text-sky-400" />
                    LinkedIn
                  </a>
                  <a
                    href={`mailto:${CONTACT_INFO.email}`}
                    className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-xs text-slate-200"
                  >
                    <Mail className="w-3.5 h-3.5 text-amber-400" />
                    Email
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
