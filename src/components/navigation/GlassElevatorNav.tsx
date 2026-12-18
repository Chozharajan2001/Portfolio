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
        className="hidden lg:flex fixed right-6 top-1/2 -translate-y-1/2 z-40 items-center gap-2.5"
      >
        <div className="flex flex-col justify-between h-[330px] py-2">
          {FLOORS.map((floor) => {
            const isActive = floor.id === activeFloor;
            return (
              <button
                key={floor.id}
                type="button"
                onClick={() => onSelectFloor(floor.id)}
                aria-current={isActive ? 'step' : undefined}
                className={`relative px-3.5 py-2 rounded-xl text-right transition-all ${
                  isActive
                    ? 'obsidian-glass border-cyan-400/55 shadow-cyan-glow'
                    : 'hover:bg-white/[0.05] border border-transparent'
                }`}
              >
                <div
                  className={`font-display text-sm font-bold leading-none ${
                    isActive ? 'text-white' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {floor.index}
                </div>
                <div
                  className={`font-mono text-[9px] uppercase tracking-[0.16em] mt-1 ${
                    isActive ? 'text-cyan-300' : 'text-slate-500'
                  }`}
                >
                  {floor.label}
                </div>
              </button>
            );
          })}
        </div>

        <div className="obsidian-glass w-8 h-[356px] rounded-full py-2 flex flex-col items-center justify-between relative overflow-hidden">
          <button
            type="button"
            onClick={() => stepFloor(-1)}
            disabled={activeIndex === 0}
            aria-label="Ascend one floor"
            className="z-10 text-slate-300 hover:text-cyan-300 disabled:opacity-25 transition-colors"
          >
            <ChevronUp className="w-3.5 h-3.5" />
          </button>

          <div className="relative flex-1 w-full flex flex-col justify-between items-center py-3 px-2 pointer-events-none">
            {Array.from({ length: 24 }).map((_, i) => (
              <span
                key={i}
                className={`block h-px bg-white/20 ${i % 4 === 0 ? 'w-3 bg-cyan-300/45' : 'w-1.5'}`}
              />
            ))}

            <motion.div
              animate={{
                top: `${Math.min(82, Math.max(4, scrollProgress * 82))}%`,
              }}
              transition={{ type: 'spring', stiffness: 260, damping: 28 }}
              className="absolute left-1 right-1 h-12 rounded-full bg-gradient-to-b from-cyan-400/30 to-violet-400/30 border border-cyan-300/80 shadow-[0_0_18px_rgba(34,211,238,0.65)] flex flex-col items-center justify-center gap-1"
            >
              <span className="w-1 h-1 rounded-full bg-cyan-200" />
              <span className="w-2.5 h-px bg-violet-200/80" />
              <span className="w-1 h-1 rounded-full bg-violet-200" />
            </motion.div>
          </div>

          <button
            type="button"
            onClick={() => stepFloor(1)}
            disabled={activeIndex === FLOORS.length - 1}
            aria-label="Descend one floor"
            className="z-10 text-slate-300 hover:text-cyan-300 disabled:opacity-25 transition-colors"
          >
            <ChevronDown className="w-3.5 h-3.5" />
          </button>
        </div>
      </aside>

      {/* Mobile Floating Elevator Pill Dock */}
      <div className="lg:hidden fixed bottom-3 left-1/2 -translate-x-1/2 z-40 w-[calc(100%-2rem)] max-w-sm">
        <AnimatePresence>
          {mobileDrawerOpen && (
            <motion.div
              initial={{ opacity: 0, y: 12, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.96 }}
              transition={{ duration: 0.2 }}
              className="obsidian-glass rounded-2xl p-2 mb-2 grid grid-cols-1 gap-1"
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
                        ? 'bg-gradient-to-r from-cyan-400/20 to-violet-400/20 border border-cyan-400/45 text-cyan-100'
                        : 'text-slate-200 hover:bg-white/5'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs text-cyan-300">{floor.index}</span>
                      <span className="text-sm font-medium">{floor.label}</span>
                    </div>
                    <span className="font-mono text-[10px] text-slate-400">{floor.subtitle}</span>
                  </button>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>

        <div className="obsidian-glass rounded-full px-3 py-1.5 flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => stepFloor(-1)}
            disabled={activeIndex === 0}
            aria-label="Previous floor"
            className="w-8 h-8 rounded-full flex items-center justify-center text-slate-200 hover:bg-white/10 disabled:opacity-30"
          >
            <ChevronUp className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => setMobileDrawerOpen((v) => !v)}
            className="flex-1 flex items-center justify-center gap-2 py-1 text-xs font-mono tracking-wider text-slate-50"
          >
            <Layers className="w-3.5 h-3.5 text-cyan-300" />
            <span>
              {currentFloor.code} · {currentFloor.label.toUpperCase()}
            </span>
          </button>

          <button
            type="button"
            onClick={() => stepFloor(1)}
            disabled={activeIndex === FLOORS.length - 1}
            aria-label="Next floor"
            className="w-8 h-8 rounded-full flex items-center justify-center text-slate-200 hover:bg-white/10 disabled:opacity-30"
          >
            <ChevronDown className="w-4 h-4" />
          </button>
        </div>
      </div>
    </>
  );
};
