import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Github } from 'lucide-react';
import { ProjectCategory, ProjectItem, PROJECTS } from '../../data/portfolioData';
import { SpatialCard } from '../ui/SpatialCard';
import { ProjectPreviewGraphic } from '../ui/ProjectPreviewGraphic';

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
  emerald: 'bg-emerald-400/15 text-emerald-300 border-emerald-400/35',
  amber: 'bg-amber-400/15 text-amber-300 border-amber-400/35',
  ice: 'bg-sky-400/15 text-sky-300 border-sky-400/35',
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
      className="relative min-h-screen py-24 px-4 sm:px-8"
    >
      <div className="w-full max-w-6xl mx-auto space-y-10">
        {/* Header & Filter Strip matching projects_3d_ui */}
        <div className="space-y-5">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="space-y-1.5"
          >
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-slate-50">
              <span className="text-slate-400">04 /</span> SELECTED WORKS
            </h2>
            <p className="font-mono text-xs tracking-[0.18em] text-slate-400 uppercase">
              FLOOR 04 · 3D PROJECT SHOWCASE
            </p>
          </motion.div>

          <div className="flex flex-wrap gap-2">
            {FILTERS.map((f) => {
              const isActive = f.id === filter;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setFilter(f.id)}
                  className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all ${
                    isActive
                      ? 'bg-sky-400/15 text-sky-200 border border-sky-400/60 shadow-ice-glow'
                      : 'bg-white/[0.03] text-slate-400 border border-white/10 hover:text-slate-100'
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3D Perspective Stage for Top 3 Featured Works (matching projects_3d_ui) */}
        <div
          className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch"
          style={{ perspective: '1400px' }}
        >
          {featuredTopThree.map((project, idx) => {
            const isCenterStage = featuredTopThree.length === 3 && idx === 1;
            const stageTransform =
              featuredTopThree.length === 3
                ? idx === 0
                  ? 'lg:[transform:rotateY(7deg)_scale(0.97)] lg:hover:[transform:rotateY(0deg)_scale(1)]'
                  : idx === 2
                    ? 'lg:[transform:rotateY(-7deg)_scale(0.97)] lg:hover:[transform:rotateY(0deg)_scale(1)]'
                    : 'lg:scale-[1.03] z-10'
                : '';

            return (
              <motion.div
                key={project.id}
                layoutId={`project-card-${project.id}`}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className={`transition-transform duration-500 ease-out ${stageTransform}`}
              >
                <SpatialCard
                  className={`h-full p-5 sm:p-6 flex flex-col justify-between gap-4 ${
                    isCenterStage ? 'border-amber-400/40 shadow-amber-glow' : ''
                  }`}
                >
                  <div className="space-y-3.5">
                    <div className="space-y-1.5">
                      <h3 className="font-display text-xl font-bold text-slate-50 leading-snug">
                        {project.shortTitle}
                      </h3>
                      <p className="text-xs text-slate-400 line-clamp-1">{project.scope}</p>
                    </div>

                    <span
                      className={`inline-block px-3 py-1 rounded-full font-mono text-[10px] border ${
                        badgeToneClasses[project.badgeTone]
                      }`}
                    >
                      {project.badge}
                    </span>

                    <ProjectPreviewGraphic type={project.visualType} />

                    <p className="text-xs sm:text-sm text-slate-400 leading-relaxed line-clamp-2">
                      {project.summary}
                    </p>
                  </div>

                  <div className="space-y-3 pt-2">
                    <div className="flex flex-wrap gap-1.5">
                      {project.tech.slice(0, 3).map((t) => (
                        <span
                          key={t}
                          className="px-2.5 py-1 rounded-full bg-white/[0.04] border border-white/10 font-mono text-[10px] text-slate-300"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center justify-between gap-3 pt-3 border-t border-white/10">
                      <button
                        type="button"
                        onClick={() => onSelectProject(project)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-300 hover:text-sky-200 transition-colors"
                      >
                        <span>Inspect Architecture</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>

                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`View ${project.shortTitle} on GitHub`}
                        className="p-2 rounded-lg bg-white/[0.04] hover:bg-white/10 border border-white/10 text-slate-300 hover:text-white transition-colors"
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

        {/* Remaining Production Works Grid */}
        {additionalProjects.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
            {additionalProjects.map((project, idx) => (
              <motion.div
                key={project.id}
                layoutId={`project-card-${project.id}`}
                initial={{ opacity: 0, y: 20 }}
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
                        <span className="font-mono text-[11px] text-slate-500">{project.year}</span>
                      </div>
                      <h3 className="font-display text-lg font-bold text-slate-50">
                        {project.shortTitle}
                      </h3>
                      <p className="text-xs text-slate-400 leading-relaxed line-clamp-3">
                        {project.summary}
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {project.tech.slice(0, 3).map((t) => (
                          <span
                            key={t}
                            className="px-2 py-0.5 rounded-full bg-white/[0.04] border border-white/10 font-mono text-[10px] text-slate-300"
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
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-300 hover:text-sky-200 transition-colors"
                    >
                      <span>Inspect Architecture</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>

                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`View ${project.shortTitle} on GitHub`}
                      className="p-2 rounded-lg bg-white/[0.04] hover:bg-white/10 border border-white/10 text-slate-300 hover:text-white transition-colors"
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
