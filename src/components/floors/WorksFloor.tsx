import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Github } from 'lucide-react';
import { ProjectCategory, ProjectItem, PROJECTS } from '../../data/portfolioData';
import { SpatialCard } from '../ui/SpatialCard';
import { ProjectPreviewGraphic } from '../ui/ProjectPreviewGraphic';
import { KineticHeading } from '../ui/KineticHeading';

interface WorksFloorProps {
  onSelectProject: (project: ProjectItem) => void;
}

const FILTERS: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'enterprise', label: 'Enterprise' },
  { id: 'ai', label: 'AI Systems' },
  { id: 'web', label: 'Web Apps' },
];

const badgeToneClasses = {
  emerald: 'bg-emerald-400/15 text-emerald-200 border-emerald-400/40',
  amber: 'bg-amber-400/15 text-amber-200 border-amber-400/40',
  ice: 'bg-cyan-400/15 text-cyan-200 border-cyan-400/40',
} as const;

export const WorksFloor: React.FC<WorksFloorProps> = ({ onSelectProject }) => {
  const [filter, setFilter] = useState<ProjectCategory>('all');

  const visibleProjects = useMemo(() => {
    if (filter === 'all') return PROJECTS;
    return PROJECTS.filter((p) => p.category === filter);
  }, [filter]);

  const featuredTopThree = visibleProjects.slice(0, 3);
  const additionalProjects = visibleProjects.slice(3);

  return (
    <section
      id="floor-works"
      data-floor="works"
      className="relative min-h-screen py-20 pb-24 lg:pb-20 px-4 sm:px-8 scroll-mt-16"
    >
      <div className="w-full max-w-6xl mx-auto space-y-9">
        {/* Header & Single-Row Scrollable Filter Strip */}
        <div className="space-y-5">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="space-y-1.5"
          >
            <div className="font-mono text-xs tracking-widest text-emerald-300 uppercase">
              04 // FLOOR 04 · 3D PROJECT SHOWCASE
            </div>
            <KineticHeading
              text="Selected Works"
              accentWord="Works"
              className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-slate-50"
            />
          </motion.div>

          <div className="flex flex-nowrap overflow-x-auto scrollbar-none gap-2 pb-1">
            {FILTERS.map((f) => {
              const isActive = f.id === filter;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setFilter(f.id)}
                  className={`px-4 py-1.5 rounded-full text-xs font-medium whitespace-nowrap shrink-0 transition-all ${
                    isActive
                      ? 'bg-gradient-to-r from-cyan-400/20 to-violet-400/20 text-cyan-100 border border-cyan-400/60 shadow-cyan-glow'
                      : 'bg-white/[0.04] text-slate-300 border border-white/10 hover:text-white'
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3D Perspective Stage for Top 3 Featured Works (no text truncation!) */}
        <div
          className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch"
          style={{ perspective: '1400px' }}
        >
          {featuredTopThree.map((project, idx) => {
            const isCenterStage = featuredTopThree.length === 3 && idx === 1;
            const stageTransform =
              featuredTopThree.length === 3
                ? idx === 0
                  ? 'lg:[transform:rotateY(6deg)_scale(0.98)] lg:hover:[transform:rotateY(0deg)_scale(1)]'
                  : idx === 2
                    ? 'lg:[transform:rotateY(-6deg)_scale(0.98)] lg:hover:[transform:rotateY(0deg)_scale(1)]'
                    : 'lg:scale-[1.02] z-10'
                : '';

            return (
              <motion.div
                key={project.id}
                layoutId={`project-card-${project.id}`}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.48, delay: idx * 0.08 }}
                className={`transition-transform duration-500 ease-out ${stageTransform}`}
              >
                <SpatialCard
                  className={`h-full p-5 sm:p-6 flex flex-col justify-between gap-4 ${
                    isCenterStage ? 'border-amber-400/45 shadow-amber-glow' : ''
                  }`}
                >
                  <div className="space-y-3.5">
                    <div className="space-y-1">
                      <h3 className="font-display text-xl font-bold text-slate-50 leading-snug">
                        {project.shortTitle}
                      </h3>
                      <p className="text-xs text-cyan-200/80 font-mono">{project.scope}</p>
                    </div>

                    <span
                      className={`inline-block px-3 py-1 rounded-full font-mono text-[10px] border ${
                        badgeToneClasses[project.badgeTone]
                      }`}
                    >
                      {project.badge}
                    </span>

                    <ProjectPreviewGraphic type={project.visualType} />

                    <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                      {project.summary}
                    </p>
                  </div>

                  <div className="space-y-3 pt-2">
                    <div className="flex flex-wrap gap-1.5">
                      {project.tech.slice(0, 3).map((t) => (
                        <span
                          key={t}
                          className="px-2.5 py-1 rounded-full bg-white/[0.05] border border-white/10 font-mono text-[10px] text-slate-200"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center justify-between gap-3 pt-3 border-t border-white/10">
                      <button
                        type="button"
                        onClick={() => onSelectProject(project)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-300 hover:text-violet-300 transition-colors"
                      >
                        <span>Inspect Architecture</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>

                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`View ${project.shortTitle} on GitHub`}
                        className="p-2 rounded-lg bg-white/[0.05] hover:bg-white/15 border border-white/10 text-slate-200 hover:text-white transition-colors"
                      >
                        <Github className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                </SpatialCard>
              </motion.div>
            );
          })}
        </div>

        {/* Remaining Production Works Grid (complete descriptions, no truncation) */}
        {additionalProjects.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
            {additionalProjects.map((project, idx) => (
              <motion.div
                key={project.id}
                layoutId={`project-card-${project.id}`}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
              >
                <SpatialCard enableTilt className="h-full p-5 flex flex-col justify-between gap-4">
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
                    <div className="sm:col-span-5">
                      <ProjectPreviewGraphic type={project.visualType} />
                    </div>
                    <div className="sm:col-span-7 space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`px-2.5 py-0.5 rounded-full font-mono text-[10px] border ${
                            badgeToneClasses[project.badgeTone]
                          }`}
                        >
                          {project.badge}
                        </span>
                        <span className="font-mono text-[11px] text-slate-400">{project.year}</span>
                      </div>
                      <h3 className="font-display text-lg font-bold text-slate-50">
                        {project.shortTitle}
                      </h3>
                      <p className="text-xs text-slate-200 leading-relaxed">{project.summary}</p>
                      <div className="flex flex-wrap gap-1.5">
                        {project.tech.slice(0, 3).map((t) => (
                          <span
                            key={t}
                            className="px-2 py-0.5 rounded-full bg-white/[0.05] border border-white/10 font-mono text-[10px] text-slate-200"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-3 pt-3 border-t border-white/10">
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-300 hover:text-violet-300 transition-colors"
                    >
                      <span>Inspect Architecture</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>

                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`View ${project.shortTitle} on GitHub`}
                      className="p-2 rounded-lg bg-white/[0.05] hover:bg-white/15 border border-white/10 text-slate-200 hover:text-white transition-colors"
                    >
                      <Github className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </SpatialCard>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
