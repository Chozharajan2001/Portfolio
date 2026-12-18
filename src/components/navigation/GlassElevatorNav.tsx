import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronUp, ChevronDown, Layers } from 'lucide-react';
import { FLOORS, FloorId } from '../../data/portfolioData';

interface GlassElevatorNavProps {
  activeFloor: FloorId;
  scrollProgress: number;
  onSelectFloor: (floorId: FloorId) => void;
}

export const GlassElevatorNav: React.FC<GlassElevatorNavProps> = ({
  activeFloor,
  scrollProgress,
  onSelectFloor,
}) => {
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

  const activeIndex = Math.max(
    0,
    FLOORS.findIndex((f) => f.id === activeFloor)
  );
  const currentFloor = FLOORS[activeIndex];

  const stepFloor = (direction: -1 | 1) => {
    const nextIdx = Math.min(FLOORS.length - 1, Math.max(0, activeIndex + direction));
    onSelectFloor(FLOORS[nextIdx].id);
  };

  return (
    <>
      {/* Desktop Vertical UI Elevator Rail */}
      <aside
        aria-label="UI Elevator Floor Navigation"
        className="hidden lg:flex fixed right-6 top-1/2 -translate-y-1/2 z-40 flex-col items-end gap-3"
      >
        {/* Step Up */}
        <button
          type="button"
          onClick={() => stepFloor(-1)}
          disabled={activeIndex === 0}
          aria-label="Ascend one floor"
          className="obsidian-glass w-10 h-10 rounded-full flex items-center justify-center text-slate-400 hover:text-sky-300 hover:border-sky-400/40 disabled:opacity-30 disabled:pointer-events-none transition-colors"
        >
          <ChevronUp className="w-4 h-4" />
        </button>

        {/* Elevator Shaft Container */}
        <div className="obsidian-glass rounded-2xl p-2.5 flex flex-col gap-1.5 relative">
          {/* Elevator Progress Cable */}
          <div className="absolute right-[18px] top-4 bottom-4 w-px bg-white/10 pointer-events-none">
            <motion.div
              className="w-full bg-gradient-to-b from-sky-400 via-amber-400 to-emerald-400"
              style={{ height: `${Math.round(scrollProgress * 100)}%` }}
            />
          </div>

          {FLOORS.map((floor) => {
            const isActive = floor.id === activeFloor;

            return (
              <button
                key={floor.id}
                type="button"
                onClick={() => onSelectFloor(floor.id)}
                className="group relative flex items-center justify-end gap-3 px-2.5 py-2 rounded-xl text-right transition-colors"
                aria-current={isActive ? 'step' : undefined}
              >
                {isActive && (
                  <motion.div
                    layoutId="elevatorCapsule"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-xl bg-sky-400/12 border border-sky-400/45 shadow-ice-glow"
                  />
                )}

                <div className="relative z-10 flex flex-col items-end">
                  <span
                    className={`font-mono text-[11px] tracking-wider transition-colors ${
                      isActive
                        ? 'text-sky-300 font-semibold'
                        : 'text-slate-500 group-hover:text-slate-300'
                    }`}
                  >
                    {floor.index}
                  </span>
                  <span
                    className={`text-[11px] uppercase tracking-widest transition-colors ${
                      isActive
                        ? 'text-slate-100 font-medium'
                        : 'text-slate-500 group-hover:text-slate-300'
                    }`}
                  >
                    {floor.label}
                  </span>
                </div>

                {/* Shaft Stop Node */}
                <span
                  className={`relative z-10 w-2.5 h-2.5 rounded-full border transition-all ${
                    isActive
                      ? 'bg-sky-400 border-sky-200 scale-110 shadow-[0_0_10px_#38BDF8]'
                      : 'bg-slate-900 border-white/25 group-hover:border-sky-300/60'
                  }`}
                />
              </button>
            );
          })}
        </div>

        {/* Step Down */}
        <button
          type="button"
          onClick={() => stepFloor(1)}
          disabled={activeIndex === FLOORS.length - 1}
          aria-label="Descend one floor"
          className="obsidian-glass w-10 h-10 rounded-full flex items-center justify-center text-slate-400 hover:text-sky-300 hover:border-sky-400/40 disabled:opacity-30 disabled:pointer-events-none transition-colors"
        >
          <ChevronDown className="w-4 h-4" />
        </button>

        {/* Elevator Altitude Readout */}
        <div className="font-mono text-[10px] tracking-widest text-slate-500 pr-1">
          {currentFloor.code} // {Math.round(scrollProgress * 100)}%
        </div>
      </aside>

      {/* Mobile Floating Elevator Pill Dock */}
      <div className="lg:hidden fixed bottom-4 left-1/2 -translate-x-1/2 z-40 w-[calc(100%-2rem)] max-w-sm">
        <AnimatePresence>
          {mobileDrawerOpen && (
            <motion.div
              initial={{ opacity: 0, y: 12, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.96 }}
              transition={{ duration: 0.2 }}
              className="obsidian-glass rounded-2xl p-2 mb-2.5 grid grid-cols-1 gap-1"
            >
              {FLOORS.map((floor) => {
                const isActive = floor.id === activeFloor;
                return (
                  <button
                    key={floor.id}
                    type="button"
                    onClick={() => {
                      onSelectFloor(floor.id);
                      setMobileDrawerOpen(false);
                    }}
                    className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-left transition-colors ${
                      isActive
                        ? 'bg-sky-400/15 border border-sky-400/40 text-sky-200'
                        : 'text-slate-300 hover:bg-white/5'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs text-sky-400">{floor.index}</span>
                      <span className="text-sm font-medium">{floor.label}</span>
                    </div>
                    <span className="font-mono text-[11px] text-slate-500">{floor.subtitle}</span>
                  </button>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>

        <div className="obsidian-glass rounded-full px-3 py-2 flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => stepFloor(-1)}
            disabled={activeIndex === 0}
            aria-label="Previous floor"
            className="w-8 h-8 rounded-full flex items-center justify-center text-slate-300 hover:bg-white/10 disabled:opacity-30"
          >
            <ChevronUp className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => setMobileDrawerOpen((v) => !v)}
            className="flex-1 flex items-center justify-center gap-2 py-1 text-xs font-mono tracking-wider text-slate-100"
          >
            <Layers className="w-3.5 h-3.5 text-sky-400" />
            <span>
              {currentFloor.code} · {currentFloor.label.toUpperCase()}
            </span>
          </button>

          <button
            type="button"
            onClick={() => stepFloor(1)}
            disabled={activeIndex === FLOORS.length - 1}
            aria-label="Next floor"
            className="w-8 h-8 rounded-full flex items-center justify-center text-slate-300 hover:bg-white/10 disabled:opacity-30"
          >
            <ChevronDown className="w-4 h-4" />
          </button>
        </div>
      </div>
    </>
  );
};
