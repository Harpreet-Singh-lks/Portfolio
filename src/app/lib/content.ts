export type SectionLink = {
  id: string;
  label: string;
  title: string; // big serif heading shown in the left rail
  caption: string; // small uppercase line under the title
  subtitle: string; // italic line under the caption
};

export type Profile = {
  name: string;
  fullName: string;
  role: string;
  tagline: string;
  bio: string;
  openTo: string;
  email: string;
};

export type Link = { label: string; href: string };

export type FeaturedProject = {
  badge: string;
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  links: Link[];
  variant: 'dark' | 'accent';
};

export type GridProject = {
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  links: Link[];
};

export type ExperienceItem = {
  role: string;
  company: string;
  period: string;
  bullets: string[];
  tags: string[];
};

export type SkillGroup = { label: string; items: string[] };
export type Social = { label: string; href?: string; icon: 'github' | 'linkedin' | 'twitter' | 'mail' };

export const sections: SectionLink[] = [
  { id: 'hero', label: 'Home', title: 'Portfolio', caption: '', subtitle: '' }, // caption/subtitle filled from profile.fullName in LeftRail
  { id: 'about', label: 'About', title: 'About', caption: 'BACKGROUND & STORY', subtitle: 'Backend, AI agents & Web3' },
  { id: 'experience', label: 'Experience', title: 'Experience', caption: 'WHERE I HAVE WORKED', subtitle: 'Backend & full-stack roles' },
  { id: 'projects', label: 'Projects', title: 'Work', caption: 'SELECTED PROJECTS', subtitle: '' }, // subtitle computed from project counts
  { id: 'skills', label: 'Skills', title: 'Skills', caption: 'TOOLS & STACK', subtitle: 'What I build with' },
  { id: 'connect', label: 'Connect', title: "Let's Connect", caption: 'GET IN TOUCH', subtitle: 'Open to new work and collaborations' },
];

export const profile: Profile = {
  name: 'Harpreet',
  fullName: 'Harpreet Singh',
  role: 'AI & Backend Engineer',
  tagline: 'LLM Agents · RAG · Distributed Systems',
  bio: 'I build reliable backend systems and AI-powered products, from architecture to production.',
  openTo: 'Open to backend & AI roles',
  email: 'Harpreetwork57@gmail.com', // from resume; the old site used preetsinghlks@gmail.com
};

// A paragraph is a list of plain strings and highlighted spans (optionally links).
export type StorySegment = string | { text: string; href?: string };

export const about: { paragraphs: StorySegment[][] } = {
  paragraphs: [
    [
      'Currently working as a ',
      { text: 'Backend Developer at Elara' },
      ', building the backend of an AI stylist that recommends outfits by occasion, fit, mood and time. Since joining in November 2025, I have focused on the AI agent pipeline and on the product around it: virtual try-on, price tracking and subscription payments.',
    ],
    [
      'Before that, I studied Electrical Engineering at IIT Roorkee, until a second-year hackathon pulled me into software. Hackathons also led me to Web3. In my final year I joined an early-stage startup as it pivoted from business automation to healthcare. We shipped an MVP in two months, and a healthcare company later acquired it.',
    ],
    [
      'When I am not building or debugging systems, I am probably running or on a volleyball court. And yes, ',
      { text: 'Saitama tops Goku' },
      '. Also, sub is better than dub. Fight me.',
    ],
  ],
};

export const experience: ExperienceItem[] = [
  {
    role: 'Backend Developer',
    company: 'Elara',
    period: 'Nov 2025 – Present',
    bullets: [
      'Built and maintained backend services for an AI-powered fashion assistant serving 3,000+ customers using NestJS, TypeScript, MongoDB and Redis, deployed on GCP.',
      'Designed a multi-stage LLM agent pipeline for intent classification, slot collection, hybrid product retrieval (pgvector + structured filters), LLM evaluation and output validation.',
      'Reduced query latency by 65% (20s to 4–7s) and token usage by 67% through prompt and retrieval pipeline optimization.',
      'Built an automated Shopify catalog ingestion pipeline with Gemini Vision enrichment, OpenAI embeddings, HNSW indexing and real-time synchronization through webhooks.',
      'Resolved concurrency deadlocks involving five concurrent webhook handlers through batched database writes.',
      'Developed virtual try-on, price tracking, custom web scraping and Chrome extension integrations.',
      'Built the billing system on Dodo Payments end to end: subscriptions, webhook lifecycle processing, mid-cycle plan upgrades, cancellations, usage-based overage charging and plan-based credit allocation.',
    ],
    tags: ['NestJS', 'TypeScript', 'MongoDB', 'Redis', 'RAG', 'pgvector', 'Dodo Payments', 'GCP'],
  },
  {
    role: 'Software Developer (Intern)',
    company: 'Amorcer',
    period: 'Jun 2025 – Jul 2025',
    bullets: [
      'Built the MVP of a doctor dashboard and REST APIs in Next.js/Node.js, with PostgreSQL schemas managed through Prisma, for an early-stage healthtech startup.',
      'Integrated Stripe for doctor onboarding and subscription payments, with an admin view of account status.',
      'Deployed on Vercel with custom domains; worked directly with the founder on product scope as the startup pivoted to healthcare.',
    ],
    tags: ['Next.js', 'Node.js', 'PostgreSQL', 'Prisma', 'Stripe', 'Vercel'],
  },
];

export const featuredProjects: FeaturedProject[] = [
  {
    badge: 'ETHONLINE 2026',
    title: 'Beast',
    subtitle: 'ETHEREUM · AI AGENT SPENDING CONTROL',
    description:
      'Spending controls for AI agents: each agent gets an ENS identity and a Privy wallet with merchant and spend limits, and loses authority unless a verified human (World) keeps checking in.',
    tags: ['Solidity', 'Foundry', 'ENS', 'Privy', 'World', 'Node.js', 'React'],
    links: [{ label: 'GitHub', href: 'https://github.com/Harpreet-Singh-lks/EthOnline-2026' }],
    variant: 'dark',
  },
  {
    badge: '',
    title: 'Shopping Agent',
    subtitle: 'LLM AGENT · SHOPIFY',
    description:
      'Multi-stage LLM agent for conversational product discovery: intent classification, pgvector search with structured filters, an LLM judge and an output validator. Cut per-query tokens by 67% and latency by 65% (20s to 4–7s).',
    tags: ['NestJS', 'TypeScript', 'PostgreSQL', 'pgvector', 'Gemini', 'OpenAI'],
    links: [], // TODO: add repo / demo link if public
    variant: 'accent',
  },
];

export const projects: GridProject[] = [
  {
    title: 'Elara',
    subtitle: 'AI FASHION ASSISTANT · WORK',
    description:
      'Co-built the backend: an LLM agent pipeline with RAG retrieval, virtual try-on, price tracking, and end-to-end billing with Dodo Payments. 3,000+ customers.',
    tags: ['NestJS', 'MongoDB', 'Redis', 'RAG', 'GCP'],
    links: [{ label: 'Live', href: 'https://joinelara.com' }],
  },
  {
    title: 'SelfMate',
    subtitle: 'WEB3 · DECENTRALIZED DATING',
    description:
      'Verified-only matching with identity and age checks via Self Protocol, and profiles stored on the Walrus Network.',
    tags: ['Self Protocol', 'Walrus', 'Smart Contracts'],
    links: [{ label: 'GitHub', href: 'https://github.com/Harpreet-Singh-lks/SelfMate' }],
  },
  {
    title: 'LangDAO',
    subtitle: 'WEB3 · ETHONLINE 2025 · TEAM PROJECT',
    description:
      'Platform where people use their language skills to teach, learn and earn crypto: wallet-based sessions, token-gated rooms and proof of participation. Contributed a roulette feature and caching/performance work.',
    tags: ['Next.js', 'TypeScript', 'Solidity', 'wagmi', 'Huddle01'],
    links: [{ label: 'GitHub', href: 'https://github.com/Harpreet-Singh-lks/langdao-ethonline2025' }],
  },
  {
    title: 'Newton-Raphson Load Flow',
    subtitle: 'POWER SYSTEMS · C++',
    description:
      'Load flow solver for power systems with distributed generation: droop-controlled DGs, PQ, ZIP and frequency-dependent loads, and Jacobian construction, reporting bus voltages, angles and losses.',
    tags: ['C++', 'Numerical Methods', 'Power Systems'],
    links: [{ label: 'GitHub', href: 'https://github.com/Harpreet-Singh-lks/Modified-Newton-Raphson-for-load-flow-analysis' }],
  },
];

export const skillGroups: SkillGroup[] = [
  { label: 'Languages', items: ['TypeScript', 'JavaScript', 'Python', 'C++', 'Solidity', 'Rust'] },
  {
    label: 'Backend & Databases',
    items: ['Node.js', 'NestJS', 'Express.js', 'FastAPI', 'REST APIs', 'Webhooks', 'PostgreSQL', 'MongoDB', 'Redis', 'TypeORM'],
  },
  {
    label: 'AI & LLM Engineering',
    items: ['RAG', 'LLM Agents', 'LangGraph', 'LangChain', 'Prompt Engineering', 'Embeddings', 'pgvector', 'HNSW', 'Gemini', 'OpenAI', 'LLM Evaluation'],
  },
  { label: 'Blockchain', items: ['Ethereum', 'Foundry', 'Hardhat', 'ethers.js', 'Zero-Knowledge Proofs'] },
  { label: 'Infra & Payments', items: ['GCP', 'Docker', 'CI/CD', 'Stripe Connect', 'Dodo Payments'] },
];

export const socials: Social[] = [
  { label: 'GitHub', href: 'https://github.com/Harpreet-Singh-lks', icon: 'github' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/harpreet-singh-792362256', icon: 'linkedin' },
  { label: 'X', href: 'https://x.com/J_oKer_57', icon: 'twitter' },
  { label: 'Email', href: `mailto:${profile.email}`, icon: 'mail' },
];
