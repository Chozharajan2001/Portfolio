import React from 'react';
import { ProjectVisualType } from '../../data/portfolioData';

interface ProjectPreviewGraphicProps {
  type: ProjectVisualType;
}

/**
 * Custom dark architectural UI & pipeline graphics for each project,
 * replacing external stock photos that fail or clash with the dark spatial theme.
 */
export const ProjectPreviewGraphic: React.FC<ProjectPreviewGraphicProps> = ({ type }) => {
  switch (type) {
    case 'omnichat':
      return (
        <div className="relative h-44 w-full overflow-hidden rounded-xl bg-[#07090F] border border-white/10 p-3 flex flex-col justify-between">
          <div className="flex items-center justify-between text-[10px] font-mono text-slate-400">
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              OMNICHAT // 8 PROVIDERS
            </span>
            <span className="text-sky-400">AES-256-GCM</span>
          </div>
          <div className="grid grid-cols-4 gap-1.5 my-2">
            {['OpenAI', 'Claude', 'Gemini', 'Groq', 'Mistral', 'xAI', 'DeepSeek', 'Perplex'].map(
              (provider, idx) => (
                <div
                  key={provider}
                  className={`px-1.5 py-1 rounded border text-[9px] font-mono text-center ${
                    idx < 3
                      ? 'border-sky-400/40 bg-sky-400/10 text-sky-200'
                      : 'border-white/10 bg-white/[0.03] text-slate-400'
                  }`}
                >
                  {provider}
                </div>
              )
            )}
          </div>
          <div className="flex items-center justify-between text-[9px] font-mono text-slate-500 border-t border-white/10 pt-2">
            <span>TAURI DESKTOP</span>
            <span>DOCKER</span>
            <span className="text-emerald-400">STREAMING OK</span>
          </div>
        </div>
      );

    case 'zatca':
      return (
        <div className="relative h-44 w-full overflow-hidden rounded-xl bg-[#07090F] border border-white/10 p-3 flex flex-col justify-between">
          <div className="flex items-center justify-between text-[10px] font-mono text-slate-400">
            <span>ZATCA PHASE-2 // SAUDI</span>
            <span className="text-amber-400">100% CLEARANCE</span>
          </div>
          <div className="flex items-center justify-between gap-2 my-2">
            <div className="flex-1 rounded-lg border border-white/10 bg-white/[0.03] p-2 text-center">
              <div className="text-[9px] font-mono text-slate-400">UBL 2.1</div>
              <div className="text-[11px] font-semibold text-slate-100">XML Gen</div>
            </div>
            <div className="w-4 h-px bg-amber-400/60" />
            <div className="flex-1 rounded-lg border border-amber-400/40 bg-amber-400/10 p-2 text-center">
              <div className="text-[9px] font-mono text-amber-300">OpenSSL</div>
              <div className="text-[11px] font-semibold text-amber-100">X.509 Sign</div>
            </div>
            <div className="w-4 h-px bg-emerald-400/60" />
            <div className="flex-1 rounded-lg border border-emerald-400/40 bg-emerald-400/10 p-2 text-center">
              <div className="text-[9px] font-mono text-emerald-300">CSID</div>
              <div className="text-[11px] font-semibold text-emerald-100">Cleared</div>
            </div>
          </div>
          <div className="flex items-center justify-between text-[9px] font-mono text-slate-500 border-t border-white/10 pt-2">
            <span>C14N HASH</span>
            <span>TLV QR</span>
            <span className="text-emerald-400">ZERO PENALTY</span>
          </div>
        </div>
      );

    case 'markdown':
      return (
        <div className="relative h-44 w-full overflow-hidden rounded-xl bg-[#07090F] border border-white/10 p-3 flex flex-col justify-between">
          <div className="flex items-center justify-between text-[10px] font-mono text-slate-400">
            <span>MONACO + DEXIE.JS</span>
            <span className="text-sky-400">OFFLINE PWA</span>
          </div>
          <div className="grid grid-cols-2 gap-2 flex-1 my-2">
            <div className="rounded-lg border border-white/10 bg-black/50 p-2 font-mono text-[9px] text-sky-300/90 space-y-1">
              <div># Architecture</div>
              <div className="text-slate-500">```mermaid</div>
              <div className="text-slate-400">A --&gt; B</div>
              <div className="text-slate-500">```</div>
            </div>
            <div className="rounded-lg border border-sky-400/25 bg-sky-400/[0.04] p-2 space-y-1.5">
              <div className="h-2 w-16 rounded bg-slate-200/80" />
              <div className="h-1.5 w-full rounded bg-slate-500/40" />
              <div className="h-8 rounded border border-sky-400/30 bg-sky-400/10 flex items-center justify-center font-mono text-[8px] text-sky-300">
                MERMAID SVG
              </div>
            </div>
          </div>
          <div className="flex items-center justify-between text-[9px] font-mono text-slate-500 border-t border-white/10 pt-1.5">
            <span>PDF · DOCX · PPTX</span>
            <span className="text-sky-400">17 THEMES</span>
          </div>
        </div>
      );

    case 'lhdn':
      return (
        <div className="relative h-44 w-full overflow-hidden rounded-xl bg-[#07090F] border border-white/10 p-3 flex flex-col justify-between">
          <div className="flex items-center justify-between text-[10px] font-mono text-slate-400">
            <span>LHDN MYINVOIS // MALAYSIA</span>
            <span className="text-amber-400">AGGREGATION TUNED</span>
          </div>
          <div className="space-y-1.5 my-2">
            {[
              { label: 'Template Schema Engine', status: 'DYNAMIC' },
              { label: 'MongoDB Pipeline Index', status: 'FAST QUERY' },
              { label: 'Crypto-js & OpenSSL', status: 'VERIFIED' },
            ].map((row) => (
              <div
                key={row.label}
                className="flex items-center justify-between rounded border border-white/10 bg-white/[0.03] px-2.5 py-1.5 text-[10px]"
              >
                <span className="text-slate-200">{row.label}</span>
                <span className="font-mono text-[9px] text-amber-300">{row.status}</span>
              </div>
            ))}
          </div>
          <div className="text-[9px] font-mono text-slate-500 border-t border-white/10 pt-1.5 flex justify-between">
            <span>REGTECH PACKAGE</span>
            <span className="text-emerald-400">READY</span>
          </div>
        </div>
      );

    case 'rbac':
      return (
        <div className="relative h-44 w-full overflow-hidden rounded-xl bg-[#07090F] border border-white/10 p-3 flex flex-col justify-between">
          <div className="flex items-center justify-between text-[10px] font-mono text-slate-400">
            <span>RBAC + ABAC ENGINE</span>
            <span className="text-emerald-400">FIELD-LEVEL</span>
          </div>
          <div className="grid grid-cols-3 gap-1.5 my-2">
            {[
              { t: 'Policy', s: 'Temporal' },
              { t: 'DAG Check', s: 'No Cycles' },
              { t: 'O2C Chain', s: 'Auto-Fetch' },
            ].map((item) => (
              <div
                key={item.t}
                className="rounded-lg border border-emerald-400/25 bg-emerald-400/[0.06] p-2 text-center"
              >
                <div className="text-[10px] font-semibold text-emerald-200">{item.t}</div>
                <div className="text-[9px] font-mono text-slate-400 mt-0.5">{item.s}</div>
              </div>
            ))}
          </div>
          <div className="text-[9px] font-mono text-slate-500 border-t border-white/10 pt-1.5 flex justify-between">
            <span>LOW-CODE WORKFLOW</span>
            <span className="text-sky-400">RUNTIME ROLES</span>
          </div>
        </div>
      );

    case 'pos':
      return (
        <div className="relative h-44 w-full overflow-hidden rounded-xl bg-[#07090F] border border-white/10 p-3 flex flex-col justify-between">
          <div className="flex items-center justify-between text-[10px] font-mono text-slate-400">
            <span>MULTI-STORE POS</span>
            <span className="text-emerald-400">SOCKET.IO SYNC</span>
          </div>
          <div className="flex items-center justify-center gap-2 my-2">
            {['STORE 01', 'CORE ENGINE', 'STORE 02'].map((node, i) => (
              <div
                key={node}
                className={`px-2.5 py-2.5 rounded-lg border text-[9px] font-mono text-center ${
                  i === 1
                    ? 'border-sky-400/50 bg-sky-400/15 text-sky-200'
                    : 'border-white/10 bg-white/[0.03] text-slate-300'
                }`}
              >
                {node}
              </div>
            ))}
          </div>
          <div className="text-[9px] font-mono text-slate-500 border-t border-white/10 pt-1.5 flex justify-between">
            <span>ZUSTAND + RBAC</span>
            <span className="text-emerald-400">LEGACY MIGRATION</span>
          </div>
        </div>
      );

    case 'jobtailor':
      return (
        <div className="relative h-44 w-full overflow-hidden rounded-xl bg-[#07090F] border border-white/10 p-3 flex flex-col justify-between">
          <div className="flex items-center justify-between text-[10px] font-mono text-slate-400">
            <span>JOBTAILOR // OPENAI ATS</span>
            <span className="text-sky-400">KANBAN CRM</span>
          </div>
          <div className="grid grid-cols-3 gap-1.5 my-2">
            {[
              { col: 'SAVED', count: '12' },
              { col: 'TAILORED', count: '08' },
              { col: 'INTERVIEW', count: '04' },
            ].map((k) => (
              <div key={k.col} className="rounded-lg border border-white/10 bg-white/[0.03] p-2">
                <div className="font-mono text-[8px] text-slate-400">{k.col}</div>
                <div className="text-sm font-display font-bold text-sky-300 mt-0.5">{k.count}</div>
              </div>
            ))}
          </div>
          <div className="text-[9px] font-mono text-slate-500 border-t border-white/10 pt-1.5 flex justify-between">
            <span>SKILL GAP ANALYSIS</span>
            <span className="text-sky-400">CLOUDINARY PDF</span>
          </div>
        </div>
      );
  }
};
