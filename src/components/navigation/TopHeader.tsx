import React from 'react';
import { Search } from 'lucide-react';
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
      <div className="obsidian-glass rounded-2xl px-4 sm:px-5 py-2.5 flex items-center justify-between gap-4">
        {/* Monogram */}
        <button
          type="button"
          onClick={() => onSelectFloor('arrival')}
          className="flex items-center gap-2.5 group"
        >
          <span className="w-8 h-8 rounded-lg bg-sky-400/10 border border-sky-400/35 flex items-center justify-center font-mono text-xs font-semibold text-sky-300 group-hover:border-sky-300 transition-colors">
            CM
          </span>
          <span className="hidden sm:inline font-display text-sm font-semibold tracking-tight text-slate-100">
            CHOZHARAJAN
          </span>
        </button>

        {/* Minimal Desktop Links */}
        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-1">
          {FLOORS.map((floor) => {
            const isActive = floor.id === activeFloor;
            return (
              <button
                key={floor.id}
                type="button"
                onClick={() => onSelectFloor(floor.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium tracking-wide transition-all ${
                  isActive
                    ? 'text-sky-300 bg-sky-400/10 border border-sky-400/30'
                    : 'text-slate-400 hover:text-slate-100 border border-transparent'
                }`}
              >
                <span className="font-mono text-[10px] text-slate-500 mr-1.5">{floor.index}</span>
                {floor.label}
              </button>
            );
          })}
        </nav>

        {/* Right Controls: Live Availability + CMD+K */}
        <div className="flex items-center gap-2.5">
          <div className="hidden sm:flex items-center gap-2 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-signal-dot" />
            <span className="font-mono text-[10px] tracking-wider text-emerald-300 uppercase">
              Available
            </span>
          </div>

          <button
            type="button"
            onClick={onOpenCommand}
            className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-mono text-slate-300 transition-colors"
            aria-label="Open command palette"
          >
            <Search className="w-3.5 h-3.5 text-sky-400" />
            <span className="hidden sm:inline">CMD+K</span>
          </button>
        </div>
      </div>
    </header>
  );
};
