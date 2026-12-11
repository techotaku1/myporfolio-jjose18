/** Static content and SVG path data for the portfolio landing.
 * Ported from the Claude Design handoff (data.jsx). */

/** Stroke (outline) icon paths. */
export const STROKE_ICONS = {
  arrow: 'M5 12h14M13 6l6 6-6 6',
  download: 'M12 4v11M7 10l5 5 5-5M5 20h14',
  ext: 'M14 4h6v6M20 4 10 14M19 13v6a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h6',
  code: 'm16 18 6-6-6-6M8 6l-6 6 6 6',
  db: 'M12 3c4.4 0 8 1.34 8 3s-3.6 3-8 3-8-1.34-8-3 3.6-3 8-3ZM4 6v12c0 1.66 3.6 3 8 3s8-1.34 8-3V6M4 12c0 1.66 3.6 3 8 3s8-1.34 8-3',
  cpu: 'M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3M6 6h12v12H6zM9 9h6v6H9z',
  term: 'm4 6 5 5-5 5M12 18h8',
  bot: 'M12 3v3M7 7h10a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2ZM9 13h.01M15 13h.01M2 11v4M22 11v4',
  menu: 'M4 7h16M4 12h16M4 17h16',
  close: 'M6 6l12 12M18 6 6 18',
} as const;

export type ProjectArtType = 'social' | 'flow' | 'window';

export type Project = {
  title: string;
  art: ProjectArtType;
  desc: string;
  tags: string[];
  role: string;
};

export const PROJECTS: Project[] = [
  {
    title: 'Plataforma EdTech Social',
    art: 'social',
    desc: 'Ecosistema educativo impulsado por IA donde los estudiantes no solo consumen cursos, sino que comparten y colaboran en proyectos a través de un feed social en tiempo real.',
    tags: ['Next.js 16', 'Shadcn/UI', 'Neon · Postgres', 'Drizzle ORM', 'AWS S3', 'Clerk'],
    role: 'Full-Stack · Remoto',
  },
  {
    title: 'Automatización de Workflows',
    art: 'flow',
    desc: 'Diseño e implementación de flujos de trabajo automatizados con n8n, conectando servicios y procesos para eliminar tareas repetitivas e integrar IA generativa en el pipeline.',
    tags: ['n8n', 'Webhooks', 'APIs', 'IA Generativa'],
    role: 'Automatización',
  },
  {
    title: 'Apps Web Freelance',
    art: 'window',
    desc: 'Desarrollo de aplicaciones web a medida con React y Next.js, con backend sobre AWS y SQLite, enfocadas en rendimiento, SEO y experiencia de usuario responsive.',
    tags: ['React', 'Next.js', 'AWS', 'SQLite', 'SEO'],
    role: 'Freelance · 2024',
  },
];

export type AiTool = { n: string; name: string; desc: string };

export const AI_TOOLS: AiTool[] = [
  {
    n: '01',
    name: 'Claude Code',
    desc: 'Agentes en la terminal que implementan features completas, refactorizan y revisan código de extremo a extremo.',
  },
  {
    n: '02',
    name: 'Gemini CLI',
    desc: 'Generación y análisis de código desde la terminal, integrado al flujo diario de desarrollo.',
  },
  {
    n: '03',
    name: 'Codex',
    desc: 'Pair programming con IA para acelerar prototipos, tests y corrección de bugs.',
  },
  {
    n: '04',
    name: 'OpenCode',
    desc: 'Agente de código open source que ejecuta tareas autónomas sobre el repositorio.',
  },
  {
    n: '05',
    name: 'GitHub Copilot',
    desc: 'Autocompletado contextual y chat dentro de VS Code para mantener el ritmo de entrega.',
  },
  {
    n: '06',
    name: 'Skills y subagentes',
    desc: 'Diseño skills, subagentes, hooks y servidores MCP que dan a los agentes el contexto del proyecto y convierten flujos repetitivos en procesos reutilizables.',
  },
];

export type Method = { b: string; s: string };

export const METHODS: Method[] = [
  {
    b: 'SDD',
    s: 'Spec-Driven Development: la especificación guía cada feature antes de escribir código.',
  },
  {
    b: 'OpenSpec',
    s: 'Especificaciones versionadas que dejan claro qué se construye antes de delegarlo a un agente.',
  },
  {
    b: 'MCP',
    s: 'Model Context Protocol: conecto los agentes con herramientas, documentación y servicios externos.',
  },
  {
    b: 'Sistemas agénticos',
    s: 'Orquestación de agentes y subagentes que ejecutan, verifican e iteran sobre el código.',
  },
];

export type SkillGroup = { cat: string; items: string[] };

export const SKILLS: SkillGroup[] = [
  {
    cat: 'Frontend',
    items: [
      'React',
      'Next.js (SSR/SSG)',
      'TypeScript',
      'Tailwind CSS',
      'Shadcn/UI',
      'GSAP',
      'HTML5 · CSS3',
    ],
  },
  {
    cat: 'Backend',
    items: ['FastAPI (Python)', 'Neon · Postgres', 'Drizzle ORM', 'SQLite', 'AWS S3'],
  },
  {
    cat: 'IA & Ops',
    items: [
      'Claude Code · Codex',
      'Gemini CLI · OpenCode',
      'Skills · Subagentes · MCP',
      'n8n · Workflows',
      'Machine Learning (fundamentos)',
      'Vercel · Upstash',
    ],
  },
];

export type TechBadge = { label: string; icon: string; invert?: true };

export const TECH_BADGES: TechBadge[] = [
  { label: 'React', icon: 'react.svg' },
  { label: 'Next.js', icon: 'nextjs.svg' },
  { label: 'TypeScript', icon: 'typescript.svg' },
  { label: 'JavaScript', icon: 'javascript.svg' },
  { label: 'Tailwind CSS', icon: 'tailwindcss.svg' },
  { label: 'Python', icon: 'python.svg' },
  { label: 'n8n', icon: 'n8n.svg', invert: true },
  { label: 'Neon', icon: 'neon-icon.svg' },
  { label: 'PostgreSQL', icon: 'postgresql.svg' },
  { label: 'Drizzle', icon: 'drizzle.svg' },
  { label: 'Vercel', icon: 'vercel-fill.svg', invert: true },
  { label: 'VS Code', icon: 'vscode.svg' },
  { label: 'ESLint', icon: 'eslint.svg' },
  { label: 'Prettier', icon: 'prettier.svg' },
  { label: 'Claude', icon: 'claude.svg' },
  { label: 'ChatGPT', icon: 'openai-chatgpt.svg', invert: true },
  { label: 'Gemini', icon: 'file-type-gemini.svg' },
];

export type ExperienceEntry = { when: string; role: string; org: string; points: string[] };

export const EXPERIENCE: ExperienceEntry[] = [
  {
    when: '2024 — Actualidad',
    role: 'Desarrollador Full-Stack (Next.js & IA)',
    org: 'Plataforma Educativa Social · Remoto',
    points: [
      'Desarrollo de una plataforma EdTech impulsada por IA con social feed colaborativo en tiempo real.',
      'Interfaz con Next.js 16 y Shadcn/UI, priorizando velocidad de carga e interactividad.',
      'Servicios serverless: Neon (Postgres), Drizzle ORM y AWS S3 para activos multimedia.',
      'Desarrollo asistido por IA (Claude Code, Copilot) para entregar más rápido sin sacrificar calidad.',
    ],
  },
  {
    when: '2024',
    role: 'Desarrollador Web Freelancer',
    org: 'Independiente',
    points: ['Aplicaciones web con React y Next.js.', 'Soluciones backend con AWS y SQLite.'],
  },
  {
    when: '2023 — Actualidad',
    role: 'Edición de Video & Diseño',
    org: 'Freelance · CapCut · Canva',
    points: [
      'Edición y optimización de contenido audiovisual para redes sociales.',
      'Presentaciones profesionales y material de marketing en Canva.',
    ],
  },
  {
    when: '2014',
    role: 'Técnico en Mantenimiento e Instalación',
    org: 'Freelance',
    points: [
      'Mantenimiento preventivo y correctivo de hardware y software (Windows / Linux).',
      'Soporte en redes y recuperación de datos.',
    ],
  },
];

export type EducationEntry = { t: string; org: string; yr: string };

export const EDU: EducationEntry[] = [
  { t: 'Tecnólogo en Sistemas', org: 'FCECEP', yr: '2011 — 2014' },
  {
    t: 'Técnico en Desarrollo de Software',
    org: 'Programa técnico · Finalizado',
    yr: 'Marzo 2024',
  },
  { t: 'Curso de Machine Learning', org: 'Instituto Ponao', yr: 'Marzo 2024' },
];
