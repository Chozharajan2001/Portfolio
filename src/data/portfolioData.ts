export type FloorId = 'arrival' | 'origin' | 'foundry' | 'works' | 'signal';

export interface FloorMeta {
  index: string;
  id: FloorId;
  label: string;
  code: string;
  subtitle: string;
  accent: 'ice' | 'amber' | 'emerald';
}

export const FLOORS: FloorMeta[] = [
  {
    index: '01',
    id: 'arrival',
    label: 'Arrival',
    code: 'FL-01',
    subtitle: 'Core Prism · Spatial Entry',
    accent: 'ice',
  },
  {
    index: '02',
    id: 'origin',
    label: 'Origin',
    code: 'FL-02',
    subtitle: 'Career & Evaluation Timeline',
    accent: 'ice',
  },
  {
    index: '03',
    id: 'foundry',
    label: 'Foundry',
    code: 'FL-03',
    subtitle: 'Verified Capability Matrix',
    accent: 'amber',
  },
  {
    index: '04',
    id: 'works',
    label: 'Works',
    code: 'FL-04',
    subtitle: 'Flagship Repos & Enterprise Systems',
    accent: 'emerald',
  },
  {
    index: '05',
    id: 'signal',
    label: 'Signal',
    code: 'FL-05',
    subtitle: 'Remote Availability & Contact',
    accent: 'amber',
  },
];

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  location: string;
  badge?: string;
  summary: string;
  outcomes: string[];
}

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: 'Application Developer (Full Stack)',
    company: 'DIGICOGNIT Pvt. Ltd.',
    period: 'Feb 2024 — Feb 2026 · 2 Years',
    location: 'Tamil Nadu, India',
    badge: 'IC + PROJECT LEAD',
    summary:
      'Owned end-to-end architecture and full-stack delivery across enterprise e-invoicing compliance, POS synchronization, and low-code ERP/O2C systems. On larger projects, functioned as a team leader for 2–3 developers while coding hands-on.',
    outcomes: [
      'Built the in-house ZATCA Phase-2 engine (UBL 2.1 XML, OpenSSL signing, C14N, AES/RSA encryption) and replaced third-party middleware with a pre-validation pipeline.',
      'Led R&D and SDK architecture for Malaysian LHDN e-invoicing compliance and UBL 2.1 payload signing.',
      'Designed hybrid RBAC/ABAC security ("Cognit Flow") with row/field-level rules, temporal validity, and master role compilation.',
      'Built an O2C low-code workflow engine (circular-lookup resolution, sequence generation, batched Excel import) plus Socket.io + Redis POS sync and MongoDB index optimization.',
    ],
  },
  {
    role: 'AI Benchmark Task Author (Contract)',
    company: 'Handshake AI — Project Dynamo',
    period: 'Jul 2026 — Aug 2026',
    location: 'Remote (India)',
    badge: 'TERMINAL-BENCH 2',
    summary:
      'Authored Terminal-Bench 2 evaluation tasks grading frontier AI coding agents inside real hardened Docker terminal environments across systems, ML infra, debugging, and release engineering.',
    outcomes: [
      'Built 5 task packages with digest-pinned non-root Docker environments, reference oracle solutions, and 1:1 pytest verifier suites; 2 accepted through the 16-stage review pipeline.',
      'Calibrated task difficulty via pass@2 and pass@5 trials against Claude Opus 4.8 + Terminus 2 alongside adversarial verifier red-teaming.',
    ],
  },
  {
    role: 'AI Response Evaluator (Contract)',
    company: 'Handshake AI — Project Octahedron',
    period: 'Oct 2026',
    location: 'Remote (India)',
    badge: 'MULTILINGUAL EVAL',
    summary:
      'Evaluated paired AI assistant responses in realistic simulated environments using Tamil/Tanglish user personas across Finance, Home Automation, and Health/Fitness.',
    outcomes: [
      'Completed 3 verified comparison evaluations scoring preference, 8 comparative behavioral dimensions, and environment-checked factual rationales.',
    ],
  },
];

export const EDUCATION = {
  degree: 'B.Tech in Information Technology',
  institution: 'University College of Engineering, Villupuram — Anna University',
  period: 'Graduated 2023',
  score: 'CGPA 8.3 / 10',
};

export interface PillarTab {
  id: 'story' | 'mission' | 'vision' | 'values';
  label: string;
  heading: string;
  body: string;
}

export const ABOUT_PILLARS: PillarTab[] = [
  {
    id: 'story',
    label: 'Summary',
    heading: 'Full Stack Engineer & AI Evaluation Builder',
    body: 'I worked as an Application Developer (Full Stack) at DIGICOGNIT Pvt. Ltd. until February 2026, shipping ZATCA/LHDN compliance, hybrid RBAC/ABAC, POS, and low-code O2C systems. Since then, I have shipped four public AI and developer-tool repositories and contracted with Handshake AI authoring Terminal-Bench 2 coding-agent benchmarks and response evaluations.',
  },
  {
    id: 'mission',
    label: 'Engineering',
    heading: 'The Test Suite Decides, Never Guesswork',
    body: 'Every claim and metric should be backed by a deterministic test or reproducible artifact—from pre-validation checks before ZATCA API submissions to pinned adversarial eval runs in Curtain (npm run verify) and oracle/verifier separation in Terminal-Bench 2.',
  },
  {
    id: 'vision',
    label: 'Developer Tools',
    heading: 'Building Reliable AI-Native Tooling',
    body: 'Focused on developer tooling, privacy-first client systems, and verifiable AI workflows: multi-provider LLM orchestration, Monaco/Unified.js render pipelines, MCP servers, and fail-closed safety gates.',
  },
  {
    id: 'values',
    label: 'Work Mode',
    heading: 'Fully Remote · Immediate Joiner',
    body: 'Based in Villupuram, Tamil Nadu, India (605602). Available to join immediately for fully remote full-stack or AI-application engineering roles, comfortable overlapping PST hours.',
  },
];

export interface SkillCluster {
  id: string;
  title: string;
  code: string;
  accent: 'ice' | 'amber' | 'emerald';
  summary: string;
  productionProof: string;
  items: {
    name: string;
    tier: 'Production' | 'Project' | 'Exposure';
    context: string;
  }[];
}

export const SKILL_CLUSTERS: SkillCluster[] = [
  {
    id: 'frontend',
    title: 'Frontend Engineering',
    code: 'NODE // 01',
    accent: 'ice',
    summary: 'Component & state boundaries, SSR/App Router, and rich client-side editor pipelines.',
    productionProof: 'Production at DIGICOGNIT + OmniChat, OfflineMd & JobTailor',
    items: [
      { name: 'React.js & Next.js (App Router)', tier: 'Production', context: 'Production UIs, API Routes & SSR' },
      { name: 'TypeScript & JavaScript (ES6+)', tier: 'Production', context: '24 months production + all flagship repos' },
      { name: 'Zustand, Context API & TanStack Query', tier: 'Production', context: 'Predictable store & query state boundaries' },
      { name: 'Tailwind CSS, shadcn/ui & Radix', tier: 'Production', context: 'Accessible UI & design token systems' },
      { name: 'Monaco Editor & Unified.js', tier: 'Project', context: 'VS Code editor, remark/rehype & Mermaid 11' },
      { name: 'Client Export (pdf-lib / docx / pptx)', tier: 'Project', context: '100% client-side document export in OfflineMd' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend & Real-Time',
    code: 'NODE // 02',
    accent: 'ice',
    summary: 'Express REST APIs, Socket.io multi-store sync, SSE streaming, and MCP tooling.',
    productionProof: '24 months Node.js/Express + Socket.io POS & SSE AI streams',
    items: [
      { name: 'Node.js & Express.js', tier: 'Production', context: 'Modular controllers, validation & error middleware' },
      { name: 'Socket.io (WebSockets)', tier: 'Production', context: 'Multi-store POS sync with offline buffers' },
      { name: 'SSE & AbortController Streaming', tier: 'Project', context: 'Real-time token streaming & cancellation' },
      { name: 'Prisma ORM & REST API Design', tier: 'Project', context: 'Typed dual-DB API routes in OmniChat' },
      { name: 'MCP Server (stdio) & Sharp', tier: 'Project', context: 'Agent-driven image & PII gate tools in Curtain' },
      { name: 'Fastify & GraphQL', tier: 'Exposure', context: 'Explored locally (not shipped in production)' },
    ],
  },
  {
    id: 'regtech',
    title: 'RegTech & Security',
    code: 'NODE // 03',
    accent: 'amber',
    summary: 'In-house e-invoicing engines, cryptography, and dynamic row/field-level access control.',
    productionProof: 'DIGICOGNIT ZATCA Phase-2, LHDN R&D & Cognit Flow RBAC/ABAC',
    items: [
      { name: 'ZATCA Phase-2 & LHDN E-Invoicing', tier: 'Production', context: 'Device registration, UBL 2.1 XML & direct APIs' },
      { name: 'OpenSSL, C14N & AES/RSA', tier: 'Production', context: 'XML digital signing, canonicalization & encryption' },
      { name: 'Hybrid RBAC / ABAC Engine', tier: 'Production', context: 'Row/field permissions, temporal validity & role trees' },
      { name: 'AES-256-GCM Key Encryption', tier: 'Project', context: 'Encrypted API key vault with threat modeling' },
      { name: 'JWT, bcrypt & rehype-sanitize', tier: 'Production', context: 'Auth hashing (bcrypt) & markdown XSS defense' },
    ],
  },
  {
    id: 'ai',
    title: 'AI Systems & Evaluation',
    code: 'NODE // 04',
    accent: 'emerald',
    summary: 'Multi-provider LLM orchestration paired with formal Terminal-Bench 2 grading & evals.',
    productionProof: 'Handshake AI (Dynamo + Octahedron), OmniChat & Curtain',
    items: [
      { name: 'Terminal-Bench 2 & Pytest Verifiers', tier: 'Production', context: 'Oracle/verifier suites & pass@k calibration (Dynamo)' },
      { name: 'Paired AI Response Evaluation', tier: 'Production', context: '8-dimension Tamil/Tanglish evals (Octahedron)' },
      { name: 'Vercel AI SDK & OpenAI API', tier: 'Project', context: '8-provider factory & hand-built context truncation' },
      { name: 'Adversarial AI Gates (Muse Spark / SAM 3.1)', tier: 'Project', context: 'Two-model attacker PII verification in Curtain' },
    ],
  },
  {
    id: 'data',
    title: 'Databases & Caching',
    code: 'NODE // 05',
    accent: 'emerald',
    summary: 'MongoDB reporting optimization, Redis POS caching, and offline-first persistence.',
    productionProof: 'MongoDB + Redis in production; PostgreSQL/SQLite/Dexie in projects',
    items: [
      { name: 'MongoDB & Mongoose', tier: 'Production', context: 'Schema design, aggregations & index optimization' },
      { name: 'Redis', tier: 'Production', context: 'Multi-store POS synchronization & caching' },
      { name: 'PostgreSQL & SQLite (Prisma)', tier: 'Project', context: 'Dual cloud/local DB persistence in OmniChat' },
      { name: 'IndexedDB (Dexie.js) & Cloudinary', tier: 'Project', context: 'Offline workspace storage & PDF asset hosting' },
    ],
  },
  {
    id: 'devops',
    title: 'DevOps & Delivery',
    code: 'NODE // 06',
    accent: 'amber',
    summary: 'Containerized benchmark environments, GitLab CI/CD, and multi-target app packaging.',
    productionProof: 'GitLab CI/CD at DIGICOGNIT + Docker/Tauri/Vercel in projects',
    items: [
      { name: 'Git, GitLab & GitLab CI/CD', tier: 'Production', context: 'PR reviews, branching & production releases' },
      { name: 'Docker (Digest-Pinned & Compose)', tier: 'Project', context: 'OmniChat images & hardened Terminal-Bench 2 containers' },
      { name: 'Tauri 2.0, Vercel & Railway', tier: 'Project', context: 'Cross-platform desktop builds & cloud deploys' },
      { name: 'AWS (EC2, S3, Lambda, RDS) & GH Actions', tier: 'Exposure', context: 'Configured & studied (not shipped at scale)' },
    ],
  },
];

export type ProjectCategory = 'all' | 'enterprise' | 'ai' | 'web';

export type ProjectVisualType =
  | 'curtain'
  | 'omnichat'
  | 'zatca'
  | 'markdown'
  | 'jobtailor'
  | 'pos'
  | 'rbac'
  | 'lhdn';

export interface ProjectItem {
  id: string;
  title: string;
  shortTitle: string;
  category: Exclude<ProjectCategory, 'all'>;
  badge: string;
  badgeTone: 'emerald' | 'amber' | 'ice';
  year: string;
  role: string;
  timeline: string;
  scope: string;
  visualType: ProjectVisualType;
  summary: string;
  architectureHighlights: string[];
  tech: string[];
  githubUrl: string;
  liveUrl?: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'curtain',
    title: 'Curtain — Adversarial PII Masking Gate',
    shortTitle: 'Curtain PII Gate',
    category: 'ai',
    badge: '74 CHECKS GREEN',
    badgeTone: 'amber',
    year: '2026',
    role: 'Sole Author · Meta Global AI Hackathon',
    timeline: 'Oct — Nov 2026',
    scope: 'Muse Spark 1.3 + SAM 3.1 · Attacker 0/22 Leaked',
    visualType: 'curtain',
    summary:
      'Adversarial screenshot redaction gate: a finder model locates sensitive regions, SAM 3.1 tightens boxes before black-fill + metadata strip, and a second model attacks the masked image—releasing only on zero recovered secrets.',
    architectureHighlights: [
      'Measured across 22 planted secrets in 5 fixtures: 0.909 (20/22) finder recall on best saved run and 0/22 recovered by the second attacker model.',
      'Built a hard adversarial benchmark set (0.200 finder recall, still 0/10 leaked) and shipped a stdio MCP server (mcp/server.mjs) for agent use.',
      '74 automated verification checks passing (npm run verify) at $1.18 total measured API spend across 99 calls.',
    ],
    tech: ['Node.js', 'TypeScript', 'Next.js', 'MCP Server', 'SAM 3.1', 'sharp', 'zod'],
    githubUrl: 'https://github.com/Chozharajan2001/curtain',
  },
  {
    id: 'omnichat',
    title: 'OmniChat — Multi-Provider AI Chat Platform',
    shortTitle: 'OmniChat',
    category: 'ai',
    badge: 'TRIPLE DISTRO',
    badgeTone: 'emerald',
    year: '2026',
    role: 'Sole Author, End to End',
    timeline: 'Feb — Mar 2026',
    scope: '8 AI Providers · Desktop (Tauri 2.0) + Cloud + Docker',
    visualType: 'omnichat',
    summary:
      'Unified AI workspace for 8 providers (OpenAI, Anthropic, Google, Mistral, Groq, xAI, DeepSeek, Perplexity) built on Next.js 16 App Router, Vercel AI SDK, and a typed provider-factory with hand-built context-window truncation.',
    architectureHighlights: [
      'Real-time SSE token streaming with AbortController cancellation and in-memory per-user/IP rate limiting.',
      'AES-256-GCM encryption of API keys at rest with server-side validation and explicit client-key threat modeling.',
      'Single TypeScript codebase shipping three ways: Tauri 2.0 desktop installers (20–50 MB), Railway/Render cloud, and Docker via Prisma (SQLite/PostgreSQL).',
    ],
    tech: ['Next.js 16', 'TypeScript', 'Vercel AI SDK', 'Prisma', 'Tauri 2.0', 'Docker'],
    githubUrl: 'https://github.com/Chozharajan2001/OMNICHAT',
  },
  {
    id: 'markdown-editor',
    title: 'Markdown Editor Pro (OfflineMd) — Privacy-First Studio',
    shortTitle: 'OfflineMd Studio',
    category: 'web',
    badge: 'OFFLINE PWA',
    badgeTone: 'ice',
    year: '2026',
    role: 'Sole Author',
    timeline: 'Feb 2026',
    scope: 'Zero Server · Monaco + IndexedDB · 17 Themes',
    visualType: 'markdown',
    summary:
      '100% client-side developer writing studio combining Monaco Editor (VS Code engine), Unified.js (remark/rehype), Mermaid 11 diagrams, and Dexie.js IndexedDB persistence with full offline PWA support.',
    architectureHighlights: [
      'Strict XSS protection via rehype-sanitize prior to rendering, paired with 17 built-in themes and hierarchical workspace folders.',
      'Client-side multi-format export pipeline generating PDF (pdf-lib), Word (.docx), PowerPoint (.pptx), styled HTML, and Markdown.',
      'Zero external server dependencies—all documents, indexing, and autosave live locally in IndexedDB and Zustand.',
    ],
    tech: ['Next.js 16', 'React 19', 'Monaco Editor', 'Dexie.js', 'Unified.js', 'Mermaid 11'],
    githubUrl: 'https://github.com/Chozharajan2001/OfflineMd',
  },
  {
    id: 'jobtailor',
    title: 'JobTailor — AI Resume Tailoring & Application CRM',
    shortTitle: 'JobTailor CRM',
    category: 'ai',
    badge: 'TURBOREPO SAAS',
    badgeTone: 'ice',
    year: '2026',
    role: 'Sole Author',
    timeline: '2026',
    scope: 'ATS Scoring · Kanban CRM · Callback Analytics',
    visualType: 'jobtailor',
    summary:
      'Turborepo full-stack workspace built for high-volume job applications: parses job descriptions via OpenAI API, computes real-time ATS skill-gap scores, exports ATS-safe PDFs, and tracks pipeline conversion in a Kanban CRM.',
    architectureHighlights: [
      'Structured LLM requirement extraction paired with master-profile resume tailoring and multi-version archiving.',
      'Kanban application board (Applied → Interviewing → Offer) with callback-rate and conversion analytics.',
      'Express + MongoDB/Mongoose API secured with JWT + bcrypt authentication and Cloudinary document storage.',
    ],
    tech: ['Turborepo', 'React 19', 'Node.js', 'MongoDB', 'OpenAI API', 'bcrypt'],
    githubUrl: 'https://github.com/Chozharajan2001/Job-Tailor',
  },
  {
    id: 'zatca-compliance',
    title: 'ZATCA Phase-2 Compliance Engine & Pre-Validator',
    shortTitle: 'ZATCA RegTech Engine',
    category: 'enterprise',
    badge: 'ENTERPRISE [P]',
    badgeTone: 'amber',
    year: '2024–2026',
    role: 'Application Developer (Full Stack) @ DIGICOGNIT',
    timeline: 'DIGICOGNIT Proprietary',
    scope: 'Saudi Tax Authority · UBL 2.1 · OpenSSL',
    visualType: 'zatca',
    summary:
      'Self-developed Saudi Arabian ZATCA Phase-2 e-invoicing engine and product suite—replacing bloated third-party middleware with an in-house pre-validation package and real-time submission-tracking dashboards.',
    architectureHighlights: [
      'Automated cryptographic device registration, standards-compliant UBL 2.1 XML generation, and direct ZATCA REST API clearance.',
      'Implemented OpenSSL XML digital signing, XML canonicalization (C14N), and AES/RSA payload encryption.',
      'Built pre-submission structural validation and live transaction error-tracing dashboards (proprietary client software).',
    ],
    tech: ['Node.js', 'Express.js', 'MongoDB', 'OpenSSL', 'UBL 2.1 XML', 'React.js'],
    githubUrl: 'https://github.com/Chozharajan2001',
  },
  {
    id: 'low-code-engine',
    title: 'Cognit Flow — RBAC/ABAC & O2C Low-Code Engine',
    shortTitle: 'Cognit Flow RBAC / O2C',
    category: 'enterprise',
    badge: 'ENTERPRISE [P]',
    badgeTone: 'emerald',
    year: '2024–2026',
    role: 'Core Feature Owner @ DIGICOGNIT',
    timeline: 'DIGICOGNIT Proprietary',
    scope: 'Row/Field Security · Circular Lookup Resolution',
    visualType: 'rbac',
    summary:
      'Dynamic hybrid RBAC/ABAC authorization engine paired with an Order-to-Cash (O2C) low-code workflow builder supporting conditional layout visibility, circular-dependency resolution, and ACID completion rules.',
    architectureHighlights: [
      'Enforces conditional row-level and field-level permissions with temporal validity ranges and hierarchical master role compilation.',
      'Engineered dependency-chain triggers resolving circular lookup references, prefix-driven auto-increment sequences, and batched Excel bulk imports.',
      'Backed by custom MongoDB schema modeling, aggregation pipelines, and index optimization.',
    ],
    tech: ['TypeScript', 'React.js', 'Node.js', 'Express.js', 'MongoDB', 'RBAC/ABAC'],
    githubUrl: 'https://github.com/Chozharajan2001',
  },
  {
    id: 'lhdn-compliance',
    title: 'LHDN Compliance Integration (Malaysia)',
    shortTitle: 'LHDN Malaysia R&D',
    category: 'enterprise',
    badge: 'R&D & TECH LEAD',
    badgeTone: 'amber',
    year: '2024–2026',
    role: 'R&D and Tech Lead @ DIGICOGNIT',
    timeline: 'DIGICOGNIT Proprietary',
    scope: 'Malaysia E-Invoicing · SDK Architecture',
    visualType: 'lhdn',
    summary:
      'Led technical research and SDK architecture for Malaysian LHDN e-invoicing compliance, adapting UBL 2.1 XML parsing and cryptographic payload-signing workflows into a reusable integration package.',
    architectureHighlights: [
      'Researched regulatory specifications and designed the reusable Node.js SDK architecture for UBL 2.1 structural parsing.',
      'Integrated OpenSSL and cryptographic signing algorithms aligned with regional e-invoicing clearance rules.',
      'Mentored 2–3 developers on integration tasks and code reviews while contributing hands-on.',
    ],
    tech: ['Node.js', 'Express.js', 'OpenSSL', 'UBL 2.1 XML', 'MongoDB'],
    githubUrl: 'https://github.com/Chozharajan2001',
  },
  {
    id: 'pos-framework',
    title: 'Real-Time Multi-Store POS Synchroniser',
    shortTitle: 'Multi-Store POS',
    category: 'enterprise',
    badge: 'SOCKET.IO + REDIS',
    badgeTone: 'emerald',
    year: '2024–2026',
    role: 'Application Developer @ DIGICOGNIT',
    timeline: 'DIGICOGNIT Proprietary',
    scope: 'Multi-Branch Sync · Offline Buffers · Redis Cache',
    visualType: 'pos',
    summary:
      'Multi-location Point-of-Sale synchronization pipeline built over Socket.io WebSockets with offline buffers, Redis caching, and high-speed branch reporting dashboards aggregating multi-store transactions.',
    architectureHighlights: [
      'Event-driven Socket.io propagation across branch databases paired with offline-recovery buffers for intermittent store connectivity.',
      'Redis caching layer accelerating branch state sync and dashboard read performance.',
      'Tuned MongoDB aggregation queries feeding real-time multi-store sales dashboards.',
    ],
    tech: ['React.js', 'Zustand', 'Node.js', 'Socket.io', 'Redis', 'MongoDB'],
    githubUrl: 'https://github.com/Chozharajan2001',
  },
];

export const CONTACT_INFO = {
  email: 'chozharajan20112001@gmail.com',
  phone: '+91-9361179493',
  phoneHref: 'tel:+919361179493',
  location: 'Villupuram, Tamil Nadu, India (605602) · Remote',
  availability: 'Available to join immediately · Remote (PST overlap)',
  github: 'https://github.com/Chozharajan2001',
  linkedin: 'https://www.linkedin.com/in/chozharajan-m-b23529245/',
  languages: [
    { name: 'English', level: 'Professional Proficiency' },
    { name: 'Tamil', level: 'Native' },
  ],
};
