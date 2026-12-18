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
    subtitle: 'Experience & Impact Timeline',
    accent: 'ice',
  },
  {
    index: '03',
    id: 'foundry',
    label: 'Foundry',
    code: 'FL-03',
    subtitle: '3D Modular Tech Cluster',
    accent: 'amber',
  },
  {
    index: '04',
    id: 'works',
    label: 'Works',
    code: 'FL-04',
    subtitle: 'Production Case Studies',
    accent: 'emerald',
  },
  {
    index: '05',
    id: 'signal',
    label: 'Signal',
    code: 'FL-05',
    subtitle: 'Transmission & Contact',
    accent: 'amber',
  },
];

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  location: string;
  summary: string;
  outcomes: string[];
}

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: 'Application Developer (Full Stack & RegTech)',
    company: 'DIGICOGNIT Pvt Ltd',
    period: '2023 — Present · 2+ Years',
    location: 'Tamil Nadu, India',
    summary:
      'Leading full-stack architecture and Agile sprint delivery across enterprise POS, low-code O2C workflows, and government e-invoicing compliance engines.',
    outcomes: [
      'Achieved 100% first-attempt regulatory clearance for Saudi Arabia ZATCA Phase-2 UBL 2.1 XML & cryptographic signing pipelines.',
      'Delivered zero-penalty production deployments and adapted compliance architecture for Malaysia LHDN e-invoicing.',
      'Engineered hybrid RBAC/ABAC field-level authorization and optimized MongoDB aggregation pipelines for high-volume enterprise queries.',
      'Established organization-wide PR review standards, architecture documentation, and mentored engineering sprint teams.',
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
    label: 'Profile',
    heading: 'Production-First Full Stack Engineering',
    body: 'Full Stack Engineer with 2+ years shipping mission-critical compliance, multi-store POS, and AI-integrated platforms. I bridge cryptographic government standards (ZATCA & LHDN), granular RBAC/ABAC security, and sub-second MongoDB & Next.js user experiences.',
  },
  {
    id: 'mission',
    label: 'Mission',
    heading: 'Zero-Penalty Systems & Measurable Speed',
    body: 'Turn complex regulatory and enterprise workflows into resilient, maintainable software. From Next.js SSR/SSG and MongoDB aggregation tuning to deterministic XML canonicalization, every line of code is built for production uptime.',
  },
  {
    id: 'vision',
    label: 'Vision',
    heading: 'Architecting AI-Native Enterprise Infrastructure',
    body: 'Advancing toward technical leadership across distributed full-stack systems, multi-provider LLM orchestration, and low-code workflow automation—combining rigorous architecture with rapid iterative delivery.',
  },
  {
    id: 'values',
    label: 'Standards',
    heading: 'Engineering Rigor & Team Ownership',
    body: 'Strong code review culture, explicit security boundaries, transparent communication across sprints, and continuous benchmarking over hype.',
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
    tier: 'Core' | 'Production' | 'Specialized';
    context: string;
  }[];
}

export const SKILL_CLUSTERS: SkillCluster[] = [
  {
    id: 'frontend',
    title: 'Frontend Engineering',
    code: 'NODE // 01',
    accent: 'ice',
    summary: 'Component systems, SSR/SSG rendering, and high-frequency state synchronization.',
    productionProof: 'Used in OmniChat, Markdown Editor Pro & Multi-Store POS',
    items: [
      { name: 'React.js & Next.js (SSR/SSG)', tier: 'Core', context: 'App Router, streaming & memoized rendering' },
      { name: 'TypeScript', tier: 'Core', context: 'Strict end-to-end contracts & type safety' },
      { name: 'Zustand & Context API', tier: 'Production', context: 'Predictable client store architecture' },
      { name: 'Tailwind CSS & shadcn/ui', tier: 'Core', context: 'Design token & accessible UI systems' },
      { name: 'Three.js / React Three Fiber', tier: 'Specialized', context: 'Spatial WebGL scenes & interactive motion' },
      { name: 'Ant Design & Material UI', tier: 'Production', context: 'Dense enterprise data grids & forms' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend & Real-Time',
    code: 'NODE // 02',
    accent: 'ice',
    summary: 'Event-driven APIs, WebSockets, and multi-tenant enterprise engines.',
    productionProof: 'Used in Multi-Store POS & Dynamic Enterprise O2C System',
    items: [
      { name: 'Node.js & Express.js', tier: 'Core', context: 'High-throughput REST & middleware pipelines' },
      { name: 'Fastify & Bun.js', tier: 'Specialized', context: 'Low-overhead service runtimes' },
      { name: 'Socket.io / WebSockets', tier: 'Production', context: 'Live multi-store POS sync & dashboards' },
      { name: 'REST & GraphQL APIs', tier: 'Core', context: 'Versioned schemas & error-safe contracts' },
      { name: 'Redis', tier: 'Production', context: 'Caching & transient state coordination' },
      { name: 'Microservices Architecture', tier: 'Production', context: 'Decoupled compliance & core modules' },
    ],
  },
  {
    id: 'regtech',
    title: 'RegTech & Cryptography',
    code: 'NODE // 03',
    accent: 'amber',
    summary: 'Government tax clearance engines, digital signatures, and zero-trust access.',
    productionProof: '100% first-attempt ZATCA clearance · LHDN Malaysia ready',
    items: [
      { name: 'ZATCA Phase-2 (Saudi Arabia)', tier: 'Core', context: 'UBL 2.1 XML signing & CSID clearance' },
      { name: 'LHDN (Malaysia)', tier: 'Production', context: 'Adapted e-invoicing compliance workflows' },
      { name: 'OpenSSL & Crypto-js', tier: 'Core', context: 'AES-256-GCM / RSA signing & hashing' },
      { name: 'XML Canonicalization (C14N)', tier: 'Specialized', context: 'Deterministic invoice hash verification' },
      { name: 'Hybrid RBAC / ABAC', tier: 'Core', context: 'Field-level & temporal permission engines' },
      { name: 'JWT, Argon2 & Bcrypt', tier: 'Production', context: 'Hardened auth & credential pipelines' },
    ],
  },
  {
    id: 'ai',
    title: 'AI & LLM Systems',
    code: 'NODE // 04',
    accent: 'emerald',
    summary: 'Multi-provider AI orchestration, token streaming, and ATS intelligence.',
    productionProof: '8-provider OmniChat desktop/cloud & JobTailor ATS engine',
    items: [
      { name: 'Vercel AI SDK', tier: 'Core', context: 'Unified 8-provider LLM abstraction' },
      { name: 'Streaming Token APIs', tier: 'Core', context: 'Low-latency real-time chat responses' },
      { name: 'OpenAI & Multi-Model Routing', tier: 'Production', context: 'Anthropic, Google, Groq, Mistral, DeepSeek' },
      { name: 'Prompt Engineering & Scoring', tier: 'Production', context: 'Structured ATS compatibility analysis' },
    ],
  },
  {
    id: 'data',
    title: 'Data & Performance',
    code: 'NODE // 05',
    accent: 'emerald',
    summary: 'Aggregation pipelines, compound indexing, and offline-first storage.',
    productionProof: 'Optimized enterprise MongoDB pipelines & Dexie.js offline PWA',
    items: [
      { name: 'MongoDB & Mongoose', tier: 'Core', context: 'Complex aggregations & index tuning' },
      { name: 'PostgreSQL & Prisma', tier: 'Production', context: 'Relational schemas & migrations' },
      { name: 'SQLite & IndexedDB (Dexie.js)', tier: 'Production', context: 'Local-first desktop & PWA persistence' },
      { name: 'Query & Render Profiling', tier: 'Core', context: 'Sub-second reporting & React memoization' },
    ],
  },
  {
    id: 'devops',
    title: 'DevOps & Delivery',
    code: 'NODE // 06',
    accent: 'amber',
    summary: 'Cross-platform packaging, containers, and zero-penalty cloud rollouts.',
    productionProof: 'Tauri desktop + Docker + Railway/Vercel triple distribution',
    items: [
      { name: 'Docker', tier: 'Production', context: 'Single-codebase containerized builds' },
      { name: 'AWS (EC2, S3, Lambda, RDS, IAM)', tier: 'Production', context: 'Cloud compute, storage & IAM roles' },
      { name: 'Tauri Desktop Packaging', tier: 'Specialized', context: 'Native lightweight desktop binaries' },
      { name: 'Vercel, Railway & CI/CD', tier: 'Core', context: 'Automated GitHub Actions deployments' },
    ],
  },
];

export type ProjectCategory = 'all' | 'enterprise' | 'ai' | 'web';

export type ProjectVisualType =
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
    id: 'omnichat',
    title: 'OmniChat — Multi-Provider AI Chat Platform',
    shortTitle: 'OmniChat',
    category: 'ai',
    badge: 'PRODUCTION',
    badgeTone: 'emerald',
    year: '2024',
    role: 'Creator & Full Stack Architect',
    timeline: 'Multi-Target Release',
    scope: '8 AI Providers · Desktop + Cloud + Docker',
    visualType: 'omnichat',
    summary:
      'Unified conversational workspace for 8 LLM providers (OpenAI, Anthropic, Google, Mistral, Groq, xAI, DeepSeek, Perplexity) built on Vercel AI SDK with real-time token streaming.',
    architectureHighlights: [
      'Triple-distribution build from a single codebase: Desktop (Tauri), Cloud (Railway/Render), and Docker.',
      'AES-256-GCM encrypted API key vault keeping user credentials isolated locally or per-tenant.',
      'Dual persistence layer supporting lightweight SQLite and production PostgreSQL.',
    ],
    tech: ['Next.js', 'Vercel AI SDK', 'TypeScript', 'Tauri', 'PostgreSQL', 'SQLite'],
    githubUrl: 'https://github.com/Chozharajan2001',
  },
  {
    id: 'zatca-compliance',
    title: 'ZATCA Compliance Integration (Phase-2)',
    shortTitle: 'ZATCA RegTech Engine',
    category: 'enterprise',
    badge: '100% CLEARANCE',
    badgeTone: 'amber',
    year: '2024',
    role: 'Lead Compliance Engineer @ DIGICOGNIT',
    timeline: 'Live Enterprise Production',
    scope: 'Saudi Arabia Tax Authority · UBL 2.1',
    visualType: 'zatca',
    summary:
      'Phase-2 compliant Saudi Arabian e-invoicing engine achieving 100% first-attempt regulatory clearance for production merchant submissions.',
    architectureHighlights: [
      'Architected deterministic UBL 2.1 XML generation, canonicalization, and QR TLV encoding.',
      'Implemented OpenSSL X.509 signing and AES/RSA cryptographic pipelines.',
      'Eliminated submission penalties and sharply reduced merchant compliance support tickets.',
    ],
    tech: ['Node.js', 'Express', 'MongoDB', 'OpenSSL', 'UBL 2.1 XML', 'React'],
    githubUrl: 'https://github.com/Chozharajan2001',
  },
  {
    id: 'markdown-editor',
    title: 'Markdown Editor Pro — Privacy-First Studio',
    shortTitle: 'Markdown Editor Pro',
    category: 'web',
    badge: 'PWA / OFFLINE',
    badgeTone: 'ice',
    year: '2024',
    role: 'Creator & Frontend Architect',
    timeline: 'Offline-First Release',
    scope: 'Zero Server Dependencies · 17 Themes',
    visualType: 'markdown',
    summary:
      '100% client-side technical writing studio powered by Monaco Editor (VS Code engine) and IndexedDB (Dexie.js) with full offline PWA support.',
    architectureHighlights: [
      'Live split-pane preview with 17 editor themes, syntax highlighting, and Mermaid diagram rendering.',
      'Multi-format export pipeline generating PDF, Word (.docx), PowerPoint (.pptx), and sanitized HTML.',
      'Strict XSS protection via rehype-sanitize and zero-telemetry local IndexedDB storage.',
    ],
    tech: ['React', 'Monaco Editor', 'Dexie.js', 'PWA', 'IndexedDB', 'Tailwind CSS'],
    githubUrl: 'https://github.com/Chozharajan2001',
  },
  {
    id: 'lhdn-compliance',
    title: 'LHDN Compliance Integration (Malaysia)',
    shortTitle: 'LHDN Malaysia Pipeline',
    category: 'enterprise',
    badge: 'REGTECH READY',
    badgeTone: 'amber',
    year: '2024',
    role: 'Backend & Compliance Architect @ DIGICOGNIT',
    timeline: 'Enterprise Package',
    scope: 'Malaysia MyInvois · Dynamic Forms',
    visualType: 'lhdn',
    summary:
      'Modular e-invoicing compliance package for Malaysia LHDN regulations featuring adapted XML signing, encryption workflows, and high-speed reporting.',
    architectureHighlights: [
      'Optimized complex MongoDB aggregation pipelines and indexes for faster enterprise query execution.',
      'Engineered a Node.js template engine powering dynamic schema-driven compliance forms.',
      'Built reusable cryptographic signing adapters shared across regional tax modules.',
    ],
    tech: ['Node.js', 'Express', 'OpenSSL', 'Crypto-js', 'MongoDB'],
    githubUrl: 'https://github.com/Chozharajan2001',
  },
  {
    id: 'low-code-engine',
    title: 'Dynamic Enterprise Business & RBAC/ABAC Engine',
    shortTitle: 'Enterprise RBAC / O2C',
    category: 'enterprise',
    badge: 'PRODUCTION',
    badgeTone: 'emerald',
    year: '2024',
    role: 'Core Systems Architect @ DIGICOGNIT',
    timeline: 'Enterprise Platform',
    scope: 'Field-Level Security · Low-Code O2C',
    visualType: 'rbac',
    summary:
      'Hybrid RBAC/ABAC authorization engine paired with a low-code Order-to-Cash (O2C) workflow builder supporting conditional visibility and auto-fetch chaining.',
    architectureHighlights: [
      'Field-level permissions with conditional rules, temporal validity windows, and runtime role composition.',
      'Workflow engine with async/sync lookups, circular dependency detection, and reactive field chaining.',
      'Backed by tuned MongoDB aggregation pipelines for complex multi-tenant data views.',
    ],
    tech: ['React.js', 'Express.js', 'MongoDB', 'Aggregations', 'RBAC/ABAC'],
    githubUrl: 'https://github.com/Chozharajan2001',
  },
  {
    id: 'pos-framework',
    title: 'Multi-Store POS Framework',
    shortTitle: 'Multi-Store POS',
    category: 'enterprise',
    badge: 'PRODUCTION',
    badgeTone: 'emerald',
    year: '2024',
    role: 'Full Stack Engineer @ DIGICOGNIT',
    timeline: 'Core Retail Engine',
    scope: 'Real-Time Socket.io · Legacy Migration',
    visualType: 'pos',
    summary:
      'Scalable core Point-of-Sale framework designed for rapid multi-branch onboarding, real-time inventory synchronization, and legacy retail data migration.',
    architectureHighlights: [
      'Real-time bidirectional stock & terminal sync powered by Socket.io.',
      'Role-based checkout & branch workflows using Zustand state management and Express RBAC middleware.',
      'Modular adapters enabling clean migration from legacy client retail databases.',
    ],
    tech: ['React', 'Zustand', 'Node.js', 'Express.js', 'Socket.io', 'MongoDB'],
    githubUrl: 'https://github.com/Chozharajan2001',
  },
  {
    id: 'jobtailor',
    title: 'JobTailor — AI-Powered Resume Tailoring',
    shortTitle: 'JobTailor ATS',
    category: 'ai',
    badge: 'AI WORKFLOW',
    badgeTone: 'ice',
    year: '2024',
    role: 'Full Stack Developer',
    timeline: 'End-to-End SaaS',
    scope: 'ATS Scoring · Kanban CRM',
    visualType: 'jobtailor',
    summary:
      'Intelligent job application workspace combining real-time ATS compatibility scoring, skill-gap extraction via OpenAI API, and a Kanban application CRM.',
    architectureHighlights: [
      'Real-time keyword & skill-gap compatibility scoring engine against target job descriptions.',
      'Kanban CRM tracking multi-version tailored resumes and interview callback analytics.',
      'Automated PDF generation with JWT auth and Cloudinary document storage.',
    ],
    tech: ['React', 'Node.js', 'MongoDB', 'OpenAI API', 'Cloudinary', 'JWT'],
    githubUrl: 'https://github.com/Chozharajan2001',
  },
];

export const CONTACT_INFO = {
  email: 'chozharajan20112001@gmail.com',
  phone: '+91-9361179493',
  phoneHref: 'tel:+919361179493',
  location: 'Tamil Nadu, India',
  github: 'https://github.com/Chozharajan2001',
  linkedin: 'https://www.linkedin.com/in/chozharajan-m-b23529245/',
  languages: [
    { name: 'Tamil', level: 'Native' },
    { name: 'English', level: 'Professional Proficiency' },
  ],
};
