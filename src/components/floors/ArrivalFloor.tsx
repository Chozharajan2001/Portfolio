import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowDown, Sparkles } from 'lucide-react';
import { FloorId } from '../../data/portfolioData';

interface ArrivalFloorProps {
  onSelectFloor: (floorId: FloorId) => void;
}

export const ArrivalFloor: React.FC<ArrivalFloorProps> = ({ onSelectFloor }) => {
  return (
    <section
      id="floor-arrival"
      data-floor="arrival"
      className="relative min-h-screen flex items-center pt-20 lg:pt-24 pb-28 sm:pb-24 px-4 sm:px-8"
    >
      <div className="w-full max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left Hero Editorial Column */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7 space-y-4 lg:space-y-6 mt-36 sm:mt-44 lg:mt-0"
        >
          {/* Status Pill */}
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full obsidian-glass">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-signal-dot" />
            <span className="font-mono text-[11px] tracking-widest text-slate-300 uppercase">
              Available for Work · RegTech &amp; AI Systems
            </span>
          </div>

          {/* Main Title */}
          <div className="space-y-3">
            <h1 className="font-display text-4xl sm:text-6xl xl:text-7xl font-bold tracking-tight text-slate-50 leading-[1.04]">
              CHOZHARAJAN{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-300 via-sky-400 to-amber-300">
                M
              </span>
            </h1>
            <p className="text-lg sm:text-xl text-slate-300 max-w-xl leading-relaxed font-normal">
              Full Stack Engineer architecting{' '}
              <span className="text-slate-100 font-medium">AI-integrated platforms</span>,{' '}
              <span className="text-slate-100 font-medium">ZATCA &amp; LHDN compliance engines</span>,
              and high-throughput enterprise systems.
            </p>
          </div>

          {/* Key Proof Chips */}
          <div className="flex flex-wrap gap-2.5 font-mono text-xs">
            <span className="px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/10 text-sky-300">
              2+ YRS PRODUCTION
            </span>
            <span className="px-3 py-1.5 rounded-lg bg-amber-400/10 border border-amber-400/25 text-amber-300">
              100% ZATCA CLEARANCE
            </span>
            <span className="px-3 py-1.5 rounded-lg bg-emerald-400/10 border border-emerald-400/25 text-emerald-300">
              7+ DEPLOYED SYSTEMS
            </span>
          </div>

          {/* Magnetic CTAs */}
          <div className="flex flex-wrap items-center gap-3 sm:gap-4 pt-1">
            <button
              type="button"
              onClick={() => onSelectFloor('origin')}
              className="group inline-flex items-center gap-2 px-5 py-3 sm:px-6 sm:py-3.5 rounded-full bg-slate-100 hover:bg-white text-slate-950 font-semibold text-sm transition-all shadow-ice-glow hover:scale-[1.02] active:scale-[0.98]"
            >
              <span>Enter World</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
            </button>

            <button
              type="button"
              onClick={() => onSelectFloor('works')}
              className="inline-flex items-center gap-2 px-5 py-3 sm:px-6 sm:py-3.5 rounded-full obsidian-glass text-slate-100 hover:border-sky-400/45 font-medium text-sm transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <Sparkles className="w-4 h-4 text-sky-400" />
              <span>View Selected Works</span>
            </button>
          </div>

          {/* Floor Meta Readout */}
          <div className="pt-4 font-mono text-[11px] tracking-widest text-slate-500 uppercase">
            01 // FULL STACK · DISTRIBUTED ARCHITECTURE · AI &amp; COMPLIANCE
          </div>
        </motion.div>

        {/* Right column reserved for 3D Core Monolith visible through canvas */}
        <div className="hidden lg:block lg:col-span-5 h-80 pointer-events-none" aria-hidden="true" />
      </div>

      {/* Scroll Hint */}
      <button
        type="button"
        onClick={() => onSelectFloor('origin')}
        className="hidden sm:flex items-center gap-2 absolute bottom-8 left-1/2 -translate-x-1/2 font-mono text-[11px] tracking-widest text-slate-500 hover:text-sky-300 transition-colors"
      >
        <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
        <span>SCROLL OR USE ELEVATOR</span>
      </button>
    </section>
  );
};
