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
  { id: 'all', label: 'All Systems' },
  { id: 'enterprise', label: 'Enterprise & RegTech' },
  { id: 'ai', label: 'AI & LLM' },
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

  return (
    <section
      id="floor-works"
      data-floor="works"
      className="relative min-h-screen py-24 px-4 sm:px-8"
    >
      <div className="w-full max-w-6xl mx-auto space-y-10">
        {/* Header + Filter Bar */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="space-y-2"
          >
            <div className="font-mono text-xs tracking-widest text-emerald-400 uppercase">
              04 // SELECTED WORKS
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-slate-50">
              Deployed Systems
            </h2>
            <p className="text-slate-400 text-sm sm:text-base max-w-xl">
              Production RegTech engines, distributed AI platforms, and offline-first web applications.
            </p>
          </motion.div>

          {/* Clean Scroll-Safe Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {FILTERS.map((f) => {
              const isActive = f.id === filter;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setFilter(f.id)}
                  className={`px-3.5 py-2 rounded-full text-xs font-medium transition-all ${
                    isActive
                      ? 'bg-sky-400/15 text-sky-200 border border-sky-400/45 shadow-ice-glow'
                      : 'bg-white/[0.03] text-slate-400 border border-white/10 hover:text-slate-100'
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Uniform Bento Grid (equal-height cards, clean alignment) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleProjects.map((project, index) => {
            const isFeaturedWide = filter === 'all' && index === 6;

            return (
              <motion.div
                key={project.id}
                layoutId={`project-card-${project.id}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: Math.min(index * 0.05, 0.25) }}
                className={isFeaturedWide ? 'md:col-span-2 lg:col-span-3' : ''}
              >
                <SpatialCard
                  enableTilt
                  className="h-full p-5 flex flex-col justify-between gap-5"
                >
                  <div
                    className={
                      isFeaturedWide
                        ? 'grid grid-cols-1 lg:grid-cols-12 gap-6 items-center'
                        : 'space-y-4'
                    }
                  >
                    {/* Architecture Graphic Preview */}
                    <div className={isFeaturedWide ? 'lg:col-span-5' : ''}>
                      <ProjectPreviewGraphic type={project.visualType} />
                    </div>

                    {/* Text & Metadata */}
                    <div className={isFeaturedWide ? 'lg:col-span-7 space-y-3' : 'space-y-3'}>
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

                      <h3 className="font-display text-lg sm:text-xl font-bold text-slate-50 leading-snug">
                        {project.shortTitle}
                      </h3>

                      <p className="text-xs sm:text-sm text-slate-400 leading-relaxed line-clamp-3">
                        {project.summary}
                      </p>

                      {/* 3 Clean Tech Chips */}
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {project.tech.slice(0, 3).map((t) => (
                          <span
                            key={t}
                            className="px-2 py-0.5 rounded-md bg-white/[0.04] border border-white/10 font-mono text-[10px] text-slate-300"
                          >
                            {t}
                          </span>
                        ))}
                        {project.tech.length > 3 && (
                          <span className="px-2 py-0.5 rounded-md bg-white/[0.02] font-mono text-[10px] text-slate-500">
                            +{project.tech.length - 3}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Working Action Row */}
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
            );
          })}
        </div>
      </div>
    </section>
  );
};
