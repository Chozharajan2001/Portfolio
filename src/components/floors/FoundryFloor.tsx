import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Cpu } from 'lucide-react';
import { FloorId, SKILL_CLUSTERS } from '../../data/portfolioData';
import { SpatialCard } from '../ui/SpatialCard';
import { KineticHeading } from '../ui/KineticHeading';

interface FoundryFloorProps {
  activeClusterIndex: number;
  onChangeClusterIndex: (idx: number) => void;
  onSelectFloor: (floorId: FloorId) => void;
}

const tierBadgeStyles = {
  Core: 'bg-cyan-400/15 text-cyan-200 border-cyan-400/40',
  Production: 'bg-emerald-400/15 text-emerald-200 border-emerald-400/40',
  Specialized: 'bg-amber-400/15 text-amber-200 border-amber-400/40',
} as const;

export const FoundryFloor: React.FC<FoundryFloorProps> = ({
  activeClusterIndex,
  onChangeClusterIndex,
  onSelectFloor,
}) => {
  const activeCluster = SKILL_CLUSTERS[activeClusterIndex] || SKILL_CLUSTERS[0];

  return (
    <section
      id="floor-foundry"
      data-floor="foundry"
      className="relative lg:min-h-screen flex items-center py-16 lg:py-20 pb-24 lg:pb-16 px-4 sm:px-8 scroll-mt-16"
    >
      <div className="w-full max-w-6xl mx-auto space-y-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="space-y-1.5"
        >
          <div className="font-mono text-xs tracking-widest text-violet-300 uppercase">
            03 // ENGINE FOUNDRY
          </div>
          <KineticHeading
            text="Production Capability Matrix"
            accentWord="Matrix"
            className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-slate-50"
          />
          <p className="text-slate-300 text-sm sm:text-base max-w-2xl">
            Select a capability node to rotate the 3D Foundry reactor and inspect production proof.
          </p>
        </motion.div>

        {/* Full-width 6-Node Selector Strip (eliminates text wrapping & 3D overlap) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
          {SKILL_CLUSTERS.map((cluster, idx) => {
            const isSelected = idx === activeClusterIndex;
            return (
              <button
                key={cluster.id}
                type="button"
                onMouseEnter={() => onChangeClusterIndex(idx)}
                onClick={() => onChangeClusterIndex(idx)}
                className={`text-left p-3 rounded-xl border transition-all ${
                  isSelected
                    ? 'obsidian-glass border-amber-400/65 shadow-amber-glow'
                    : 'bg-white/[0.035] border-white/10 hover:border-cyan-400/40'
                }`}
              >
                <div className="font-mono text-[10px] text-slate-400">{cluster.code}</div>
                <div
                  className={`font-display text-xs sm:text-[13px] font-semibold mt-0.5 leading-snug ${
                    isSelected ? 'text-amber-300' : 'text-slate-100'
                  }`}
                >
                  {cluster.title}
                </div>
              </button>
            );
          })}
        </div>

        {/* Dedicated 3D Reactor Stage (left 4 cols) + Capability Detail Panel (right 8 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Open 3D Stage Frame on Desktop — zero foreground text behind the 3D mesh */}
          <div className="hidden lg:flex lg:col-span-4 rounded-2xl border border-violet-400/20 bg-white/[0.015] p-4 flex-col justify-between min-h-[430px] pointer-events-none">
            <div className="flex items-center justify-between font-mono text-[10px] text-slate-400">
              <span className="text-cyan-300">REACTOR // {activeCluster.code}</span>
              <span className="text-emerald-300">LIVE 3D</span>
            </div>
            <div className="flex items-center justify-between font-mono text-[10px] text-slate-400 border-t border-white/10 pt-3">
              <span>6 ORBITAL NODES</span>
              <span className="text-amber-300">SYNCED</span>
            </div>
          </div>

          <div className="lg:col-span-8">
            <SpatialCard className="p-5 sm:p-7 h-full min-h-[430px] flex flex-col justify-between">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeCluster.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.22 }}
                  className="space-y-5"
                >
                  <div className="space-y-1.5 border-b border-white/10 pb-4">
                    <div className="inline-flex items-center gap-2 font-mono text-[11px] text-amber-300">
                      <Cpu className="w-3.5 h-3.5" />
                      <span>{activeCluster.code}</span>
                    </div>
                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-slate-50">
                      {activeCluster.title}
                    </h3>
                    <p className="text-sm text-slate-300">{activeCluster.summary}</p>
                  </div>

                  <div className="rounded-xl bg-cyan-400/[0.07] border border-cyan-400/25 px-4 py-2.5 font-mono text-xs text-cyan-200">
                    PROOF // {activeCluster.productionProof}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {activeCluster.items.map((item) => (
                      <div
                        key={item.name}
                        className="rounded-xl bg-white/[0.035] border border-white/10 p-3.5 space-y-1.5 hover:border-cyan-400/45 transition-colors"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <span className="text-sm font-semibold text-slate-50">{item.name}</span>
                          <span
                            className={`px-2 py-0.5 rounded font-mono text-[10px] border shrink-0 ${
                              tierBadgeStyles[item.tier]
                            }`}
                          >
                            {item.tier}
                          </span>
                        </div>
                        <p className="text-xs text-slate-300 leading-relaxed">{item.context}</p>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>

              <div className="pt-5 mt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                <span className="font-mono text-[11px] text-slate-400">
                  PRODUCTION-VERIFIED STACK
                </span>
                <button
                  type="button"
                  onClick={() => onSelectFloor('works')}
                  className="inline-flex items-center gap-2 text-xs font-mono text-cyan-300 hover:text-violet-300 transition-colors"
                >
                  <span>INSPECT DEPLOYED SYSTEMS</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </SpatialCard>
          </div>
        </div>
      </div>
    </section>
  );
};
