import React from 'react';
import { ProjectVisualType } from '../../data/portfolioData';

interface ProjectPreviewGraphicProps {
  type: ProjectVisualType;
}

/**
 * High-detail dark SaaS & system-architecture miniature graphics
 * modeled after the projects_3d_ui concept board.
 */
export const ProjectPreviewGraphic: React.FC<ProjectPreviewGraphicProps> = ({ type }) => {
  switch (type) {
    case 'omnichat':
      return (
        <div className="relative h-44 w-full overflow-hidden rounded-xl bg-[#07090F] border border-white/10 p-2.5 flex flex-col justify-between">
          {/* Mini Window Bar */}
          <div className="flex items-center justify-between text-[9px] font-mono text-slate-400 border-b border-white/10 pb-1.5">
            <div className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-rose-400/70" />
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400/70" />
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400/80" />
              <span className="ml-1 text-slate-300">OmniChat Desktop</span>
            </div>
            <span className="text-sky-400">8 PROVIDERS</span>
          </div>

          {/* App Split UI */}
          <div className="grid grid-cols-12 gap-2 flex-1 my-2">
            <div className="col-span-4 rounded-lg bg-white/[0.03] border border-white/10 p-1.5 space-y-1">
              {['GPT-4o', 'Claude 3.5', 'Gemini', 'DeepSeek'].map((m, i) => (
                <div
                  key={m}
                  className={`px-1.5 py-0.5 rounded text-[8px] font-mono truncate ${
                    i === 0
                      ? 'bg-sky-400/20 text-sky-200 border border-sky-400/30'
                      : 'text-slate-400'
                  }`}
                >
                  {m}
                </div>
              ))}
            </div>
            <div className="col-span-8 rounded-lg bg-black/50 border border-white/10 p-2 flex flex-col justify-between">
              <div className="space-y-1.5">
                <div className="ml-auto w-3/4 rounded-md bg-sky-400/15 border border-sky-400/25 px-2 py-1 text-[8px] text-sky-100">
                  Compare ZATCA XML hash...
                </div>
                <div className="w-11/12 rounded-md bg-white/[0.04] border border-white/10 px-2 py-1 text-[8px] text-slate-300">
                  Streaming token response · AES-256-GCM vault active
                </div>
              </div>
              <div className="h-1.5 w-full rounded-full bg-white/5 overflow-hidden">
                <div className="h-full w-3/4 bg-gradient-to-r from-sky-400 to-emerald-400 rounded-full" />
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between text-[8px] font-mono text-slate-500">
            <span>TAURI · DOCKER · CLOUD</span>
            <span className="text-emerald-400">SQLITE / POSTGRES</span>
          </div>
        </div>
      );

    case 'zatca':
      return (
        <div className="relative h-44 w-full overflow-hidden rounded-xl bg-[#07090F] border border-amber-400/20 p-2.5 flex flex-col justify-between">
          <div className="flex items-center justify-between text-[9px] font-mono text-slate-400 border-b border-white/10 pb-1.5">
            <span className="text-amber-300">ZATCA PHASE-2 PIPELINE</span>
            <span className="text-emerald-400">100% CLEARED</span>
          </div>

          {/* Pipeline Diagram */}
          <div className="flex items-center justify-between gap-1.5 my-1.5">
            <div className="flex-1 rounded-lg border border-white/10 bg-white/[0.03] p-2 text-center">
              <div className="text-[8px] font-mono text-slate-400">STEP 01</div>
              <div className="text-[10px] font-semibold text-slate-100 mt-0.5">UBL 2.1 XML</div>
            </div>
            <span className="text-amber-400 font-mono text-[10px]">→</span>
            <div className="flex-1 rounded-lg border border-amber-400/45 bg-amber-400/10 p-2 text-center">
              <div className="text-[8px] font-mono text-amber-300">STEP 02</div>
              <div className="text-[10px] font-semibold text-amber-100 mt-0.5">X.509 Sign</div>
            </div>
            <span className="text-emerald-400 font-mono text-[10px]">→</span>
            <div className="flex-1 rounded-lg border border-emerald-400/45 bg-emerald-400/10 p-2 text-center">
              <div className="text-[8px] font-mono text-emerald-300">STEP 03</div>
              <div className="text-[10px] font-semibold text-emerald-100 mt-0.5">CSID Clear</div>
            </div>
          </div>

          {/* Mini Ledger Table */}
          <div className="rounded-lg bg-black/50 border border-white/10 px-2.5 py-1.5 flex items-center justify-between font-mono text-[8px]">
            <span className="text-slate-400">INV-8842 · C14N + TLV QR</span>
            <span className="text-emerald-400">200 OK · 0 PENALTIES</span>
          </div>
        </div>
      );

    case 'markdown':
      return (
        <div className="relative h-44 w-full overflow-hidden rounded-xl bg-[#07090F] border border-white/10 p-2.5 flex flex-col justify-between">
          <div className="flex items-center justify-between text-[9px] font-mono text-slate-400 border-b border-white/10 pb-1.5">
            <span>Markdown Studio · Monaco</span>
            <span className="text-sky-400">DEXIE PWA</span>
          </div>

          <div className="grid grid-cols-2 gap-2 flex-1 my-2">
            {/* Code Pane */}
            <div className="rounded-lg border border-white/10 bg-black/60 p-2 font-mono text-[8px] leading-relaxed space-y-0.5">
              <div className="text-sky-300"># System Spec</div>
              <div className="text-slate-400">Offline IndexedDB</div>
              <div className="text-amber-300">```mermaid</div>
              <div className="text-emerald-300">API --&gt; Worker</div>
              <div className="text-amber-300">```</div>
            </div>

            {/* Live Preview Pane */}
            <div className="rounded-lg border border-sky-400/25 bg-sky-400/[0.04] p-2 flex flex-col justify-between">
              <div className="space-y-1">
                <div className="h-2 w-16 rounded bg-slate-100/80" />
                <div className="h-1 w-full rounded bg-slate-500/40" />
                <div className="h-1 w-4/5 rounded bg-slate-500/30" />
              </div>
              <div className="h-9 rounded border border-sky-400/35 bg-sky-400/10 flex items-center justify-center font-mono text-[8px] text-sky-200">
                SVG DIAGRAM
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between text-[8px] font-mono text-slate-500">
            <span>EXPORT: PDF · DOCX · PPTX</span>
            <span className="text-sky-400">17 THEMES</span>
          </div>
        </div>
      );

    case 'lhdn':
      return (
        <div className="relative h-44 w-full overflow-hidden rounded-xl bg-[#07090F] border border-white/10 p-2.5 flex flex-col justify-between">
          <div className="flex items-center justify-between text-[9px] font-mono text-slate-400 border-b border-white/10 pb-1.5">
            <span>LHDN MYINVOIS // MALAYSIA</span>
            <span className="text-amber-400">INDEX TUNED</span>
          </div>
          <div className="space-y-1.5 my-2">
            {[
              { label: 'Template Schema Engine', status: 'DYNAMIC' },
              { label: 'MongoDB Aggregation', status: 'FAST QUERY' },
              { label: 'OpenSSL & Crypto-js', status: 'SIGNED' },
            ].map((row) => (
              <div
                key={row.label}
                className="flex items-center justify-between rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1.5 text-[9px]"
              >
                <span className="text-slate-200">{row.label}</span>
                <span className="font-mono text-[8px] text-amber-300">{row.status}</span>
              </div>
            ))}
          </div>
          <div className="text-[8px] font-mono text-slate-500 flex justify-between">
            <span>REGTECH COMPLIANCE PACKAGE</span>
            <span className="text-emerald-400">READY</span>
          </div>
        </div>
      );

    case 'rbac':
      return (
        <div className="relative h-44 w-full overflow-hidden rounded-xl bg-[#07090F] border border-white/10 p-2.5 flex flex-col justify-between">
          <div className="flex items-center justify-between text-[9px] font-mono text-slate-400 border-b border-white/10 pb-1.5">
            <span>HYBRID RBAC + ABAC ENGINE</span>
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
                <div className="text-[8px] font-mono text-slate-400 mt-0.5">{item.s}</div>
              </div>
            ))}
          </div>
          <div className="text-[8px] font-mono text-slate-500 flex justify-between">
            <span>LOW-CODE WORKFLOW BUILDER</span>
            <span className="text-sky-400">RUNTIME ROLES</span>
          </div>
        </div>
      );

    case 'pos':
      return (
        <div className="relative h-44 w-full overflow-hidden rounded-xl bg-[#07090F] border border-white/10 p-2.5 flex flex-col justify-between">
          <div className="flex items-center justify-between text-[9px] font-mono text-slate-400 border-b border-white/10 pb-1.5">
            <span>MULTI-STORE POS ENGINE</span>
            <span className="text-emerald-400">SOCKET.IO SYNC</span>
          </div>
          <div className="flex items-center justify-center gap-2 my-2">
            {['STORE 01', 'CORE ENGINE', 'STORE 02'].map((node, i) => (
              <div
                key={node}
                className={`px-2.5 py-2.5 rounded-lg border text-[8px] font-mono text-center ${
                  i === 1
                    ? 'border-sky-400/50 bg-sky-400/15 text-sky-200'
                    : 'border-white/10 bg-white/[0.03] text-slate-300'
                }`}
              >
                {node}
              </div>
            ))}
          </div>
          <div className="text-[8px] font-mono text-slate-500 flex justify-between">
            <span>ZUSTAND + EXPRESS RBAC</span>
            <span className="text-emerald-400">LEGACY MIGRATION</span>
          </div>
        </div>
      );

    case 'jobtailor':
      return (
        <div className="relative h-44 w-full overflow-hidden rounded-xl bg-[#07090F] border border-white/10 p-2.5 flex flex-col justify-between">
          <div className="flex items-center justify-between text-[9px] font-mono text-slate-400 border-b border-white/10 pb-1.5">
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
          <div className="text-[8px] font-mono text-slate-500 flex justify-between">
            <span>SKILL GAP SCORING</span>
            <span className="text-sky-400">CLOUDINARY PDF</span>
          </div>
        </div>
      );
  }
};
