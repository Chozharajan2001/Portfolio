import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Briefcase, GraduationCap, ArrowRight, CheckCircle2, ShieldCheck } from 'lucide-react';
import {
  ABOUT_PILLARS,
  EDUCATION,
  EXPERIENCE,
  FloorId,
} from '../../data/portfolioData';
import { SpatialCard } from '../ui/SpatialCard';
import { KineticHeading } from '../ui/KineticHeading';
import newProfileImg from '../../assets/images/NewProfile.jpg';

interface OriginFloorProps {
  onSelectFloor: (floorId: FloorId) => void;
}

export const OriginFloor: React.FC<OriginFloorProps> = ({ onSelectFloor }) => {
  const [activeExpIdx, setActiveExpIdx] = useState(0);
  const [activePillar, setActivePillar] = useState(ABOUT_PILLARS[0].id);

  const currentExp = EXPERIENCE[activeExpIdx] || EXPERIENCE[0];
  const currentPillar = ABOUT_PILLARS.find((p) => p.id === activePillar) || ABOUT_PILLARS[0];

  return (
    <section
      id="floor-origin"
      data-floor="origin"
      className="relative lg:min-h-screen flex items-center py-20 lg:py-20 pb-24 lg:pb-16 px-4 sm:px-8 scroll-mt-16"
    >
      <div className="w-full max-w-6xl mx-auto space-y-6">
        {/* Floor Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="space-y-1.5"
        >
          <div className="font-mono text-xs tracking-widest text-cyan-300 uppercase">
            02 // ORIGIN &amp; CAREER TIMELINE
          </div>
          <KineticHeading
            text="Engineering Track Record"
            accentWord="Record"
            className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-slate-50"
          />
          <p className="text-slate-300 max-w-2xl text-sm sm:text-base">
            2 years at DIGICOGNIT Pvt. Ltd. (Feb 2024 – Feb 2026) followed by Handshake AI benchmark &amp; evaluation contracts and flagship open-source builds.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* Left Identity Dossier */}
          <SpatialCard className="lg:col-span-4 p-5 flex flex-col justify-between gap-4">
            <div className="space-y-4">
              <div className="flex items-center gap-3.5">
                <div className="relative w-16 h-16 rounded-2xl overflow-hidden border border-cyan-400/50 shrink-0 bg-slate-900 group shadow-cyan-glow">
                  <img
                    src={newProfileImg}
                    alt="Chozharajan Mahalingam — Full Stack Engineer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute bottom-1 right-1 px-1 py-0.5 rounded bg-black/80 font-mono text-[8px] text-cyan-300 border border-cyan-400/30">
                    CM
                  </span>
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold text-slate-50">CHOZHARAJAN M</h3>
                  <p className="text-xs text-cyan-300 font-mono">Full Stack · AI Engineer</p>
                  <p className="text-xs text-slate-300 mt-0.5">Villupuram, TN · Remote</p>
                </div>
              </div>

              {/* 4 Verified Counters (strictly sourced from PROFILE_chozharajan.md) */}
              <div className="grid grid-cols-2 gap-2.5">
                <div className="rounded-xl bg-cyan-400/[0.06] border border-cyan-400/20 p-2.5">
                  <div className="font-display text-xl font-bold text-cyan-300">2 Yrs</div>
                  <div className="font-mono text-[10px] text-slate-300 uppercase mt-0.5">
                    DIGICOGNIT (2024–26)
                  </div>
                </div>
                <div className="rounded-xl bg-amber-400/[0.06] border border-amber-400/25 p-2.5">
                  <div className="font-display text-xl font-bold text-amber-300">2 Contracts</div>
                  <div className="font-mono text-[10px] text-slate-300 uppercase mt-0.5">
                    Handshake AI Fellow
                  </div>
                </div>
                <div className="rounded-xl bg-emerald-400/[0.06] border border-emerald-400/20 p-2.5">
                  <div className="font-display text-xl font-bold text-emerald-300">4 Repos</div>
                  <div className="font-mono text-[10px] text-slate-300 uppercase mt-0.5">
                    Public AI &amp; Tools
                  </div>
                </div>
                <div className="rounded-xl bg-violet-400/[0.07] border border-violet-400/25 p-2.5">
                  <div className="font-display text-xl font-bold text-violet-200">Immediate</div>
                  <div className="font-mono text-[10px] text-slate-300 uppercase mt-0.5">
                    Remote · PST Overlap
                  </div>
                </div>
              </div>

              {/* Education Block */}
              <div className="rounded-xl bg-white/[0.04] border border-white/10 p-3.5 space-y-1">
                <div className="flex items-center gap-2 text-[11px] font-mono text-violet-300 uppercase">
                  <GraduationCap className="w-3.5 h-3.5" />
                  <span>Education</span>
                </div>
                <div className="text-sm font-semibold text-slate-100">{EDUCATION.degree}</div>
                <div className="text-xs text-slate-300">{EDUCATION.institution}</div>
                <div className="flex items-center justify-between pt-1 font-mono text-[11px] text-emerald-300">
                  <span>{EDUCATION.period}</span>
                  <span>{EDUCATION.score}</span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onSelectFloor('signal')}
              className="w-full py-2.5 rounded-xl bg-gradient-to-r from-cyan-400/20 to-violet-400/20 hover:from-cyan-400/30 hover:to-violet-400/30 border border-cyan-400/45 text-cyan-100 font-semibold text-sm flex items-center justify-center gap-2 transition-all"
            >
              <span>Initiate Contact</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </SpatialCard>

          {/* Right Column: Interactive 3-Role Career Switcher + Engineering Pillars */}
          <div className="lg:col-span-8 space-y-4 flex flex-col justify-between">
            <SpatialCard className="p-5 sm:p-6 space-y-3.5">
              {/* Role Selector Tabs */}
              <div className="flex flex-nowrap overflow-x-auto scrollbar-none gap-2 pb-1">
                {EXPERIENCE.map((exp, idx) => {
                  const isSel = idx === activeExpIdx;
                  return (
                    <button
                      key={exp.company}
                      type="button"
                      onClick={() => setActiveExpIdx(idx)}
                      className={`px-3 py-1.5 rounded-lg font-mono text-[11px] whitespace-nowrap shrink-0 border transition-all ${
                        isSel
                          ? 'bg-amber-400/15 text-amber-200 border-amber-400/50'
                          : 'bg-white/[0.03] text-slate-300 border-white/10 hover:text-white'
                      }`}
                    >
                      {exp.company}
                    </button>
                  );
                })}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={currentExp.company}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-3"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2 border-b border-white/10 pb-3">
                    <div className="flex items-start gap-3">
                      <div className="w-9 h-9 rounded-xl bg-amber-400/15 border border-amber-400/35 flex items-center justify-center text-amber-300 shrink-0">
                        <Briefcase className="w-4 h-4" />
                      </div>
                      <div>
                        <h3 className="font-display text-lg sm:text-xl font-bold text-slate-50">
                          {currentExp.role}
                        </h3>
                        <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-cyan-300 font-medium">
                          <span>{currentExp.company}</span>
                          {currentExp.badge && (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-400/15 border border-emerald-400/35 font-mono text-[10px] text-emerald-200">
                              <ShieldCheck className="w-3 h-3" />
                              {currentExp.badge}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                    <div className="text-right font-mono text-xs text-slate-300">
                      <div>{currentExp.period}</div>
                      <div className="text-slate-400">{currentExp.location}</div>
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                    {currentExp.summary}
                  </p>

                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                    {currentExp.outcomes.map((outcome) => (
                      <li
                        key={outcome}
                        className="flex items-start gap-2 text-xs text-slate-200 bg-white/[0.035] border border-white/10 rounded-xl p-2.5"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{outcome}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </AnimatePresence>
            </SpatialCard>

            {/* Approach Switcher */}
            <SpatialCard className="p-5 space-y-3">
              <div className="flex flex-nowrap overflow-x-auto scrollbar-none gap-2 pb-1">
                {ABOUT_PILLARS.map((tab) => {
                  const isActive = tab.id === activePillar;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActivePillar(tab.id)}
                      className={`px-3.5 py-1.5 rounded-lg font-mono text-xs whitespace-nowrap shrink-0 transition-all ${
                        isActive
                          ? 'bg-gradient-to-r from-cyan-400/20 to-violet-400/20 text-cyan-100 border border-cyan-400/50'
                          : 'bg-white/[0.04] text-slate-300 border border-white/10 hover:text-white'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={currentPillar.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-1.5"
                >
                  <h4 className="font-display text-base sm:text-lg font-semibold text-slate-50">
                    {currentPillar.heading}
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {currentPillar.body}
                  </p>
                </motion.div>
              </AnimatePresence>
            </SpatialCard>
          </div>
        </div>
      </div>
    </section>
  );
};
