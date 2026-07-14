export const SECTIONS = ['hero', 'about', 'skills', 'projects', 'services', 'terminal', 'contact'];
export const SECTION_LABELS = { hero: 'hero', about: 'about', skills: 'skills', projects: 'projects', services: 'services', terminal: 'terminal', contact: 'contact' };

export const SERVICES = [
  { glyph: '</>', title: 'Website Development', desc: 'Modern, responsive websites built with the latest technologies.' },
  { glyph: '{ }', title: 'Backend API Development', desc: 'Scalable RESTful and GraphQL APIs with robust architecture.' },
  { glyph: 'DB', title: 'Database Design', desc: 'Efficient database schemas optimized for performance.' },
  { glyph: '⌘', title: 'Full-Stack Applications', desc: 'End-to-end solutions from concept to deployment.' },
];

export const SKILLS = ['TypeScript', 'Node.js', 'Python', 'FastAPI', 'NestJS', 'PostgreSQL', 'MongoDB', 'Prisma', 'Socket.IO', 'System Design', 'CQRS', 'JWT / RBAC', 'CLI tooling', 'Docker'];

export const PROJECTS = [
  { name: 'FastNest', desc: 'A NestJS-inspired framework for Python built on FastAPI. Typer-based CLI generator, scope-level guards/interceptors, WebSocket gateway support. 66 passing tests. Published on PyPI.', tech: ['Python', 'FastAPI', 'Typer', 'PyPI'], link: 'https://github.com/hamza-elmoudden' },
  { name: 'PilotIQ', desc: 'A zero-dependency, load-aware routing library for Node.js/NestJS/Express. Mounts directly into your framework — no external server. Pressure/hybrid geo-aware scoring, health monitoring, dashboard middleware. 67 passing tests.', tech: ['Node.js', 'NestJS', 'Express'], link: 'https://github.com/hamza-elmoudden' },
  { name: 'Zomra', desc: 'A real-time social events platform built with NestJS (CQRS), Prisma, Socket.IO, and a React/TypeScript frontend. OAuth, RBAC, and real-time messaging.', tech: ['NestJS', 'CQRS', 'Prisma', 'Socket.IO', 'React'], link: 'https://github.com/hamza-elmoudden' },
];

export const EMAIL = 'hamzaelmouddane@gmail.com';
export const GITHUB = 'https://github.com/hamza-elmoudden';
export const LINKEDIN = 'https://www.linkedin.com/in/hamza-elmouddane-08a140296/';

export const HELP_TEXT = [
  'available commands:',
  '  help                 show this list',
  '  info                 short bio/tagline',
  '  about, description    longer intro',
  '  skills               technical skills',
  '  projects             project list',
  '  email, contact       contact info',
  '  clear                clear the terminal',
];
