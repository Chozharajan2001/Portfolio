import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowDown } from 'lucide-react';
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
        {/* Left Hero Editorial Column (matching hero_3d_ui clean layout) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7 space-y-5 mt-36 sm:mt-44 lg:mt-0"
        >
          {/* Status Pill */}
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full obsidian-glass">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-signal-dot" />
            <span className="font-mono text-[11px] tracking-[0.15em] text-slate-300 uppercase">
              Available for Work · RegTech &amp; AI
            </span>
          </div>

          {/* Crisp Editorial Title */}
          <div className="space-y-3">
            <h1 className="font-display text-4xl sm:text-6xl xl:text-[64px] font-bold tracking-tight text-slate-50 leading-[1.03]">
              CHOZHARAJAN M
            </h1>
            <p className="text-base sm:text-xl text-slate-300 max-w-xl leading-relaxed font-normal">
              Architecting AI-Integrated &amp; Enterprise Compliance Systems
            </p>
          </div>

          {/* Clean Dual Pill CTAs */}
          <div className="flex flex-wrap items-center gap-3.5 pt-1">
            <button
              type="button"
              onClick={() => onSelectFloor('origin')}
              className="group inline-flex items-center gap-2.5 px-6 py-3 sm:px-7 sm:py-3.5 rounded-full bg-slate-100 hover:bg-white text-slate-950 font-semibold text-sm transition-all shadow-ice-glow hover:scale-[1.02] active:scale-[0.98]"
            >
              <span>Enter World</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
            </button>

            <button
              type="button"
              onClick={() => onSelectFloor('works')}
              className="inline-flex items-center gap-2 px-6 py-3 sm:px-7 sm:py-3.5 rounded-full obsidian-glass text-slate-100 hover:border-sky-400/45 font-medium text-sm transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <span>View Works</span>
            </button>
          </div>

          {/* Technical Sub-Caption */}
          <div className="pt-2 font-mono text-[11px] tracking-[0.18em] text-slate-500 uppercase">
            01 // FULL STACK · DISTRIBUTED ARCHITECTURE · AI SYSTEMS
          </div>
        </motion.div>

        {/* Right column reserved for 3D Core Monolith */}
        <div className="hidden lg:block lg:col-span-5 h-96 pointer-events-none" aria-hidden="true" />
      </div>

      {/* Bottom-Left Version Signature (Desktop) */}
      <div className="hidden lg:block absolute bottom-7 left-8 font-mono text-[10px] tracking-[0.15em] text-slate-500 uppercase leading-relaxed">
        <div>©2026 CHOZHARAJAN M · ALL RIGHTS RESERVED</div>
        <div>PORTFOLIO // V3.0</div>
      </div>

      {/* Bottom-Center Scroll Pill */}
      <button
        type="button"
        onClick={() => onSelectFloor('origin')}
        className="hidden sm:flex flex-col items-center gap-2 absolute bottom-6 left-1/2 -translate-x-1/2 group"
      >
        <span className="w-7 h-10 rounded-full obsidian-glass flex items-center justify-center text-slate-400 group-hover:text-sky-300 group-hover:border-sky-400/40 transition-colors">
          <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
        </span>
        <span className="font-mono text-[10px] tracking-[0.18em] text-slate-500 group-hover:text-sky-300 transition-colors">
          SCROLL TO EXPLORE
        </span>
      </button>
    </section>
  );
};
