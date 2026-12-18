import React from 'react';
import { ProjectVisualType } from '../../data/portfolioData';

interface ProjectPreviewGraphicProps {
  type: ProjectVisualType;
}

/**
 * Vivid Aurora-toned SaaS & architecture miniature graphics grounded in verified project facts.
 */
export const ProjectPreviewGraphic: React.FC<ProjectPreviewGraphicProps> = ({ type }) => {
  switch (type) {
    case 'curtain':
      return (
        <div className="relative h-44 w-full overflow-hidden rounded-xl bg-[#070A16] border border-amber-400/25 p-3 flex flex-col justify-between">
          <div className="flex items-center justify-between text-[10px] font-mono text-slate-300 border-b border-white/10 pb-1.5">
            <span className="text-amber-300 font-medium">CURTAIN // PII GATE</span>
            <span className="text-emerald-300">74/74 CHECKS</span>
          </div>

          <div className="flex items-center justify-between gap-1.5 my-1.5">
            <div className="flex-1 rounded-lg border border-cyan-400/30 bg-cyan-400/10 p-2 text-center">
              <div className="text-[9px] font-mono text-cyan-200">FINDER</div>
              <div className="text-[10px] font-semibold text-slate-100">Muse + SAM</div>
            </div>
            <span className="text-amber-300 font-mono text-xs">→</span>
            <div className="flex-1 rounded-lg border border-white/15 bg-black/70 p-2 text-center">
              <div className="text-[9px] font-mono text-slate-400">REDACT</div>
              <div className="text-[10px] font-semibold text-slate-100">Mask + Strip</div>
            </div>
            <span className="text-emerald-300 font-mono text-xs">→</span>
            <div className="flex-1 rounded-lg border border-emerald-400/40 bg-emerald-400/15 p-2 text-center">
              <div className="text-[9px] font-mono text-emerald-200">ATTACKER</div>
              <div className="text-[10px] font-semibold text-emerald-100">0/22 Leaked</div>
            </div>
          </div>

          <div className="rounded-lg bg-black/50 border border-white/10 px-2.5 py-1.5 flex items-center justify-between font-mono text-[9px]">
            <span className="text-slate-300">RECALL 0.909 · MCP STDIO</span>
            <span className="text-amber-300">$1.18 / 99 CALLS</span>
          </div>
        </div>
      );

    case 'omnichat':
      return (
        <div className="relative h-44 w-full overflow-hidden rounded-xl bg-[#070A16] border border-cyan-400/20 p-3 flex flex-col justify-between">
          <div className="flex items-center justify-between text-[10px] font-mono text-slate-300 border-b border-white/10 pb-1.5">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              <span className="text-slate-100 font-medium">OmniChat</span>
            </div>
            <span className="text-cyan-300">8 PROVIDERS</span>
          </div>

          <div className="grid grid-cols-12 gap-2 flex-1 my-2">
            <div className="col-span-4 rounded-lg bg-white/[0.04] border border-white/10 p-1.5 space-y-1">
              {['GPT-4o', 'Claude', 'Gemini', 'DeepSeek'].map((m, i) => (
                <div
                  key={m}
                  className={`px-1.5 py-0.5 rounded text-[9px] font-mono truncate ${
                    i === 0
                      ? 'bg-cyan-400/20 text-cyan-200 border border-cyan-400/35'
                      : 'text-slate-300'
                  }`}
                >
                  {m}
                </div>
              ))}
            </div>
            <div className="col-span-8 rounded-lg bg-black/45 border border-violet-400/20 p-2 flex flex-col justify-between">
              <div className="space-y-1.5">
                <div className="ml-auto w-4/5 rounded-md bg-cyan-400/15 border border-cyan-400/30 px-2 py-1 text-[9px] text-cyan-100">
                  SSE stream + context trim
                </div>
                <div className="w-full rounded-md bg-violet-400/10 border border-violet-400/25 px-2 py-1 text-[9px] text-slate-200">
                  AES-256-GCM vault · Prisma
                </div>
              </div>
              <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
                <div className="h-full w-4/5 bg-gradient-to-r from-cyan-400 via-violet-400 to-emerald-400 rounded-full" />
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between text-[9px] font-mono text-slate-400">
            <span>TAURI 2.0 · DOCKER</span>
            <span className="text-emerald-300">SQLITE / PG</span>
          </div>
        </div>
      );

    case 'zatca':
      return (
        <div className="relative h-44 w-full overflow-hidden rounded-xl bg-[#070A16] border border-amber-400/25 p-3 flex flex-col justify-between">
          <div className="flex items-center justify-between text-[10px] font-mono text-slate-300 border-b border-white/10 pb-1.5">
            <span className="text-amber-300 font-medium">ZATCA PHASE-2</span>
            <span className="text-emerald-300">IN-HOUSE ENGINE</span>
          </div>

          <div className="flex items-center justify-between gap-1.5 my-1.5">
            <div className="flex-1 rounded-lg border border-white/15 bg-white/[0.04] p-2 text-center">
              <div className="text-[9px] font-mono text-slate-400">01</div>
              <div className="text-[11px] font-semibold text-slate-100">UBL XML</div>
            </div>
            <span className="text-amber-300 font-mono text-xs">→</span>
            <div className="flex-1 rounded-lg border border-amber-400/45 bg-amber-400/15 p-2 text-center">
              <div className="text-[9px] font-mono text-amber-200">02</div>
              <div className="text-[11px] font-semibold text-amber-100">OpenSSL</div>
            </div>
            <span className="text-emerald-300 font-mono text-xs">→</span>
            <div className="flex-1 rounded-lg border border-emerald-400/45 bg-emerald-400/15 p-2 text-center">
              <div className="text-[9px] font-mono text-emerald-200">03</div>
              <div className="text-[11px] font-semibold text-emerald-100">ZATCA API</div>
            </div>
          </div>

          <div className="rounded-lg bg-black/50 border border-white/10 px-2.5 py-1.5 flex items-center justify-between font-mono text-[9px]">
            <span className="text-slate-300">C14N + AES/RSA</span>
            <span className="text-amber-300">PRE-VALIDATOR</span>
          </div>
        </div>
      );

    case 'markdown':
      return (
        <div className="relative h-44 w-full overflow-hidden rounded-xl bg-[#070A16] border border-violet-400/20 p-3 flex flex-col justify-between">
          <div className="flex items-center justify-between text-[10px] font-mono text-slate-300 border-b border-white/10 pb-1.5">
            <span className="text-slate-100">OfflineMd · Monaco</span>
            <span className="text-cyan-300">DEXIE PWA</span>
          </div>

          <div className="grid grid-cols-2 gap-2 flex-1 my-2">
            <div className="rounded-lg border border-white/10 bg-black/60 p-2 font-mono text-[9px] leading-relaxed space-y-0.5">
              <div className="text-cyan-300"># Spec Doc</div>
              <div className="text-slate-300">Unified.js</div>
              <div className="text-violet-300">```mermaid</div>
              <div className="text-emerald-300">A --&gt; B</div>
            </div>

            <div className="rounded-lg border border-cyan-400/30 bg-cyan-400/[0.06] p-2 flex flex-col justify-between">
              <div className="space-y-1">
                <div className="h-2 w-16 rounded bg-slate-100/85" />
                <div className="h-1 w-full rounded bg-slate-400/45" />
              </div>
              <div className="h-10 rounded border border-violet-400/40 bg-violet-400/15 flex items-center justify-center font-mono text-[9px] text-violet-200">
                MERMAID 11
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between text-[9px] font-mono text-slate-400">
            <span>PDF · DOCX · PPTX</span>
            <span className="text-cyan-300">17 THEMES</span>
          </div>
        </div>
      );

    case 'lhdn':
      return (
        <div className="relative h-44 w-full overflow-hidden rounded-xl bg-[#070A16] border border-amber-400/20 p-3 flex flex-col justify-between">
          <div className="flex items-center justify-between text-[10px] font-mono text-slate-300 border-b border-white/10 pb-1.5">
            <span className="text-slate-100">LHDN MALAYSIA</span>
            <span className="text-amber-300">R&amp;D + SDK</span>
          </div>
          <div className="space-y-1.5 my-2">
            {[
              { label: 'UBL 2.1 XML Parser', status: 'SDK' },
              { label: 'Payload Signing Flow', status: 'OPENSSL' },
              { label: 'Architecture & Review', status: 'TECH LEAD' },
            ].map((row) => (
              <div
                key={row.label}
                className="flex items-center justify-between rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1.5 text-[10px]"
              >
                <span className="text-slate-200">{row.label}</span>
                <span className="font-mono text-[9px] text-amber-300">{row.status}</span>
              </div>
            ))}
          </div>
          <div className="text-[9px] font-mono text-slate-400 flex justify-between">
            <span>DIGICOGNIT R&amp;D</span>
            <span className="text-emerald-300">MODULAR</span>
          </div>
        </div>
      );

    case 'rbac':
      return (
        <div className="relative h-44 w-full overflow-hidden rounded-xl bg-[#070A16] border border-emerald-400/20 p-3 flex flex-col justify-between">
          <div className="flex items-center justify-between text-[10px] font-mono text-slate-300 border-b border-white/10 pb-1.5">
            <span className="text-slate-100">COGNIT FLOW</span>
            <span className="text-emerald-300">RBAC + ABAC</span>
          </div>
          <div className="grid grid-cols-3 gap-1.5 my-2">
            {[
              { t: 'Policy', s: 'Temporal' },
              { t: 'DAG', s: 'No Cycles' },
              { t: 'O2C', s: 'ACID' },
            ].map((item) => (
              <div
                key={item.t}
                className="rounded-lg border border-emerald-400/30 bg-emerald-400/10 px-1.5 py-2 text-center"
              >
                <div className="text-[11px] font-semibold text-emerald-200">{item.t}</div>
                <div className="text-[9px] font-mono text-slate-300 mt-0.5">{item.s}</div>
              </div>
            ))}
          </div>
          <div className="text-[9px] font-mono text-slate-400 flex justify-between">
            <span>ROW/FIELD SECURITY</span>
            <span className="text-cyan-300">BATCH IMPORT</span>
          </div>
        </div>
      );

    case 'pos':
      return (
        <div className="relative h-44 w-full overflow-hidden rounded-xl bg-[#070A16] border border-cyan-400/20 p-3 flex flex-col justify-between">
          <div className="flex items-center justify-between text-[10px] font-mono text-slate-300 border-b border-white/10 pb-1.5">
            <span className="text-slate-100">MULTI-STORE POS</span>
            <span className="text-emerald-300">REDIS + WS</span>
          </div>
          <div className="grid grid-cols-3 gap-1.5 my-2">
            {['STORE 01', 'REDIS HUB', 'STORE 02'].map((node, i) => (
              <div
                key={node}
                className={`py-3 px-1 rounded-lg border text-[9px] font-mono text-center whitespace-nowrap ${
                  i === 1
                    ? 'border-cyan-400/55 bg-cyan-400/15 text-cyan-200'
                    : 'border-white/15 bg-white/[0.04] text-slate-200'
                }`}
              >
                {node}
              </div>
            ))}
          </div>
          <div className="text-[9px] font-mono text-slate-400 flex justify-between">
            <span>OFFLINE BUFFERS</span>
            <span className="text-emerald-300">SOCKET.IO</span>
          </div>
        </div>
      );

    case 'jobtailor':
      return (
        <div className="relative h-44 w-full overflow-hidden rounded-xl bg-[#070A16] border border-violet-400/20 p-3 flex flex-col justify-between">
          <div className="flex items-center justify-between text-[10px] font-mono text-slate-300 border-b border-white/10 pb-1.5">
            <span className="text-slate-100">JOBTAILOR ATS</span>
            <span className="text-violet-300">TURBOREPO</span>
          </div>
          <div className="grid grid-cols-3 gap-1.5 my-2">
            {[
              { col: 'APPLIED', count: '10+/d' },
              { col: 'TAILOR', count: 'ATS' },
              { col: 'CRM', count: 'PDF' },
            ].map((k) => (
              <div key={k.col} className="rounded-lg border border-white/10 bg-white/[0.04] p-2 text-center">
                <div className="font-mono text-[9px] text-slate-300">{k.col}</div>
                <div className="text-sm font-display font-bold text-cyan-300 mt-0.5">{k.count}</div>
              </div>
            ))}
          </div>
          <div className="text-[9px] font-mono text-slate-400 flex justify-between">
            <span>JWT + BCRYPT</span>
            <span className="text-violet-300">CLOUDINARY</span>
          </div>
        </div>
      );
  }
};
