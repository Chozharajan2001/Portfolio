import React from 'react';
import { Hexagon, Search } from 'lucide-react';
import { FLOORS, FloorId } from '../../data/portfolioData';

interface TopHeaderProps {
  activeFloor: FloorId;
  onSelectFloor: (floorId: FloorId) => void;
  onOpenCommand: () => void;
}

export const TopHeader: React.FC<TopHeaderProps> = ({
  activeFloor,
  onSelectFloor,
  onOpenCommand,
}) => {
  return (
    <header className="fixed top-4 left-1/2 -translate-x-1/2 z-40 w-[calc(100%-1.5rem)] max-w-6xl">
      <div className="obsidian-glass rounded-2xl px-4 sm:px-6 py-2.5 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => onSelectFloor('arrival')}
          className="flex items-center gap-2.5 group"
        >
          <span className="relative w-7 h-7 flex items-center justify-center text-cyan-300 group-hover:text-violet-300 transition-colors">
            <Hexagon className="w-7 h-7 stroke-[1.7]" />
            <span className="absolute w-1.5 h-1.5 rounded-full bg-cyan-300" />
          </span>
          <span className="font-display text-sm font-semibold tracking-wider text-slate-50">
            CM
          </span>
        </button>

        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-6">
          {FLOORS.map((floor) => {
            const isActive = floor.id === activeFloor;
            return (
              <button
                key={floor.id}
                type="button"
                onClick={() => onSelectFloor(floor.id)}
                className={`relative py-1 font-mono text-[11px] uppercase tracking-[0.16em] transition-colors ${
                  isActive ? 'text-cyan-200 font-semibold' : 'text-slate-300 hover:text-white'
                }`}
              >
                {floor.label}
                {isActive && (
                  <span className="absolute left-0 right-0 -bottom-1 h-[2px] rounded-full bg-gradient-to-r from-cyan-400 to-violet-400" />
                )}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onOpenCommand}
            className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.06] hover:bg-cyan-400/15 border border-white/15 hover:border-cyan-400/45 text-[11px] font-mono text-slate-100 transition-all"
            aria-label="Open command palette"
          >
            <Search className="w-3.5 h-3.5 text-cyan-300" />
            <span className="hidden sm:inline tracking-wider">CMD+K</span>
          </button>

          <div className="hidden sm:flex items-center gap-1.5 font-mono text-[11px] tracking-wider text-slate-300">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-signal-dot" />
            <span>UTC+5:30</span>
          </div>
        </div>
      </div>
    </header>
  );
};
