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
import newProfileImg from '../../assets/images/NewProfile.png';

interface OriginFloorProps {
  onSelectFloor: (floorId: FloorId) => void;
}

export const OriginFloor: React.FC<OriginFloorProps> = ({ onSelectFloor }) => {
  const [activePillar, setActivePillar] = useState(ABOUT_PILLARS[0].id);
  const currentPillar = ABOUT_PILLARS.find((p) => p.id === activePillar) || ABOUT_PILLARS[0];

  return (
    <section
      id="floor-origin"
      data-floor="origin"
      className="relative min-h-screen flex items-center py-24 px-4 sm:px-8"
    >
      <div className="w-full max-w-6xl mx-auto space-y-10">
        {/* Floor Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="space-y-2"
        >
          <div className="font-mono text-xs tracking-widest text-sky-400 uppercase">
            02 // ORIGIN &amp; IMPACT TIMELINE
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-slate-50">
            Engineering Track Record
          </h2>
          <p className="text-slate-400 max-w-2xl text-base sm:text-lg">
            Shipping production compliance, enterprise authorization, and AI workflows with measurable operational impact.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left Identity Dossier */}
          <SpatialCard className="lg:col-span-4 p-6 flex flex-col justify-between gap-6">
            <div className="space-y-5">
              <div className="flex items-center gap-4">
                <div className="relative w-20 h-20 rounded-2xl overflow-hidden border border-sky-400/40 shrink-0 bg-slate-900 group">
                  <img
                    src={newProfileImg}
                    alt="CHOZHARAJAN M — Full Stack Engineer"
                    className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.style.display = 'none';
                    }}
                  />
                  <span className="absolute bottom-1 right-1 px-1 py-0.5 rounded bg-black/75 font-mono text-[8px] text-sky-300 border border-white/10">
                    CM
                  </span>
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold text-slate-100">CHOZHARAJAN M</h3>
                  <p className="text-xs text-sky-300 font-mono">Full Stack Engineer</p>
                  <p className="text-xs text-slate-400 mt-1">Tamil Nadu, India</p>
                </div>
              </div>

              {/* 4 Production Impact Counters */}
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-white/[0.03] border border-white/10 p-3">
                  <div className="font-display text-2xl font-bold text-sky-300">2+ Yrs</div>
                  <div className="font-mono text-[10px] text-slate-400 uppercase mt-0.5">
                    Production Dev
                  </div>
                </div>
                <div className="rounded-xl bg-white/[0.03] border border-white/10 p-3">
                  <div className="font-display text-2xl font-bold text-amber-300">100%</div>
                  <div className="font-mono text-[10px] text-slate-400 uppercase mt-0.5">
                    ZATCA First Pass
                  </div>
                </div>
                <div className="rounded-xl bg-white/[0.03] border border-white/10 p-3">
                  <div className="font-display text-2xl font-bold text-emerald-300">7+</div>
                  <div className="font-mono text-[10px] text-slate-400 uppercase mt-0.5">
                    Live Systems
                  </div>
                </div>
                <div className="rounded-xl bg-white/[0.03] border border-white/10 p-3">
                  <div className="font-display text-2xl font-bold text-slate-100">Zero</div>
                  <div className="font-mono text-[10px] text-slate-400 uppercase mt-0.5">
                    Penalty Rollouts
                  </div>
                </div>
              </div>

              {/* Education Block */}
              <div className="rounded-xl bg-white/[0.03] border border-white/10 p-4 space-y-1.5">
                <div className="flex items-center gap-2 text-xs font-mono text-sky-400 uppercase">
                  <GraduationCap className="w-4 h-4" />
                  <span>Education</span>
                </div>
                <div className="text-sm font-semibold text-slate-100">{EDUCATION.degree}</div>
                <div className="text-xs text-slate-400">{EDUCATION.institution}</div>
                <div className="flex items-center justify-between pt-1 font-mono text-[11px] text-emerald-300">
                  <span>{EDUCATION.period}</span>
                  <span>{EDUCATION.score}</span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onSelectFloor('signal')}
              className="w-full py-3 rounded-xl bg-sky-400/15 hover:bg-sky-400/25 border border-sky-400/40 text-sky-200 font-medium text-sm flex items-center justify-center gap-2 transition-colors"
            >
              <span>Initiate Contact</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </SpatialCard>

          {/* Right Column: Experience Timeline + Engineering Pillars */}
          <div className="lg:col-span-8 space-y-6 flex flex-col justify-between">
            {EXPERIENCE.map((exp) => (
              <SpatialCard key={exp.company} className="p-6 sm:p-7 space-y-4">
                <div className="flex flex-wrap items-start justify-between gap-3 border-b border-white/10 pb-4">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-xl bg-amber-400/10 border border-amber-400/30 flex items-center justify-center text-amber-300 shrink-0">
                      <Briefcase className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-xl font-bold text-slate-50">{exp.role}</h3>
                      <div className="flex items-center gap-2 text-sm text-sky-300 font-medium">
                        <span>{exp.company}</span>
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-400/10 border border-emerald-400/25 font-mono text-[10px] text-emerald-300">
                          <ShieldCheck className="w-3 h-3" />
                          LEAD
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right font-mono text-xs text-slate-400">
                    <div>{exp.period}</div>
                    <div className="text-slate-500">{exp.location}</div>
                  </div>
                </div>

                <p className="text-sm sm:text-base text-slate-300 leading-relaxed">{exp.summary}</p>

                <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
                  {exp.outcomes.map((outcome) => (
                    <li
                      key={outcome}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300 bg-white/[0.025] border border-white/[0.07] rounded-xl p-3"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{outcome}</span>
                    </li>
                  ))}
                </ul>
              </SpatialCard>
            ))}

            {/* Animated Engineering Approach Switcher */}
            <SpatialCard className="p-6 space-y-4">
              <div className="flex flex-wrap gap-2">
                {ABOUT_PILLARS.map((tab) => {
                  const isActive = tab.id === activePillar;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActivePillar(tab.id)}
                      className={`px-3.5 py-1.5 rounded-lg font-mono text-xs transition-all ${
                        isActive
                          ? 'bg-sky-400/15 text-sky-200 border border-sky-400/45'
                          : 'bg-white/[0.03] text-slate-400 border border-white/10 hover:text-slate-200'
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
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-2"
                >
                  <h4 className="font-display text-lg font-semibold text-slate-100">
                    {currentPillar.heading}
                  </h4>
                  <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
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
