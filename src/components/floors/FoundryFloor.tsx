import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Cpu } from 'lucide-react';
import { FloorId, SKILL_CLUSTERS } from '../../data/portfolioData';
import { SpatialCard } from '../ui/SpatialCard';

interface FoundryFloorProps {
  activeClusterIndex: number;
  onChangeClusterIndex: (idx: number) => void;
  onSelectFloor: (floorId: FloorId) => void;
}

const tierBadgeStyles = {
  Core: 'bg-sky-400/15 text-sky-300 border-sky-400/35',
  Production: 'bg-emerald-400/15 text-emerald-300 border-emerald-400/35',
  Specialized: 'bg-amber-400/15 text-amber-300 border-amber-400/35',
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
      className="relative min-h-screen flex items-center py-24 px-4 sm:px-8"
    >
      <div className="w-full max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left side gives breathing room for the 3D TechClusterMesh */}
        <div className="lg:col-span-5 space-y-5">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
            className="space-y-3"
          >
            <div className="font-mono text-xs tracking-widest text-amber-400 uppercase">
              03 // ENGINE FOUNDRY
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-slate-50">
              Production Capability Matrix
            </h2>
            <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
              Select a cluster node to inspect the stack and see where each capability is deployed in production—no arbitrary percentage sliders.
            </p>
          </motion.div>

          {/* Interactive Cluster Selector synced with 3D orbital nodes */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 gap-2.5 pt-2">
            {SKILL_CLUSTERS.map((cluster, idx) => {
              const isSelected = idx === activeClusterIndex;
              return (
                <button
                  key={cluster.id}
                  type="button"
                  onMouseEnter={() => onChangeClusterIndex(idx)}
                  onClick={() => onChangeClusterIndex(idx)}
                  className={`text-left p-3.5 rounded-xl border transition-all ${
                    isSelected
                      ? 'obsidian-glass border-amber-400/50 shadow-amber-glow'
                      : 'bg-white/[0.025] border-white/10 hover:border-white/25'
                  }`}
                >
                  <div className="font-mono text-[10px] text-slate-500">{cluster.code}</div>
                  <div
                    className={`font-display text-sm font-semibold mt-0.5 ${
                      isSelected ? 'text-amber-200' : 'text-slate-200'
                    }`}
                  >
                    {cluster.title}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Detail Panel */}
        <div className="lg:col-span-7">
          <SpatialCard className="p-6 sm:p-8 min-h-[430px] flex flex-col justify-between">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCluster.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.22 }}
                className="space-y-6"
              >
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/10 pb-5">
                  <div className="space-y-1.5">
                    <div className="inline-flex items-center gap-2 font-mono text-[11px] text-amber-300">
                      <Cpu className="w-3.5 h-3.5" />
                      <span>{activeCluster.code}</span>
                    </div>
                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-slate-50">
                      {activeCluster.title}
                    </h3>
                    <p className="text-sm text-slate-400">{activeCluster.summary}</p>
                  </div>
                </div>

                {/* Production Proof Banner */}
                <div className="rounded-xl bg-white/[0.03] border border-white/10 px-4 py-3 font-mono text-xs text-sky-300">
                  PROOF // {activeCluster.productionProof}
                </div>

                {/* Capabilities Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {activeCluster.items.map((item) => (
                    <div
                      key={item.name}
                      className="rounded-xl bg-white/[0.025] border border-white/[0.08] p-3.5 space-y-1.5 hover:border-sky-400/35 transition-colors"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-semibold text-slate-100">{item.name}</span>
                        <span
                          className={`px-2 py-0.5 rounded font-mono text-[10px] border shrink-0 ${
                            tierBadgeStyles[item.tier]
                          }`}
                        >
                          {item.tier}
                        </span>
                      </div>
                      <p className="text-xs text-slate-400 leading-relaxed">{item.context}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="pt-6 mt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
              <span className="font-mono text-[11px] text-slate-500">
                SYNCED WITH 3D FOUNDRY CLUSTER
              </span>
              <button
                type="button"
                onClick={() => onSelectFloor('works')}
                className="inline-flex items-center gap-2 text-xs font-mono text-sky-300 hover:text-sky-200 transition-colors"
              >
                <span>INSPECT DEPLOYED SYSTEMS</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </SpatialCard>
        </div>
      </div>
    </section>
  );
};
