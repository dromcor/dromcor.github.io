export interface StackCategory {
  id: 'ai-data' | 'backend-systems' | 'frontend-web' | 'engineering-ops';
  items: string[];
}

export const PROFILE = {
  name: 'Diego Romero Corredera',
  shortName: 'Diego Romero',
  handle: 'dromcor',
  location: {
    es: 'Sevilla, España',
    en: 'Seville, Spain',
  },
  // TODO: Sustituye por tu correo profesional y tu URL de LinkedIn reales antes de publicar
  email: 'diego.romero@example.com',
  // Opcional: crea un endpoint gratuito en Formspree (https://formspree.io) y añádelo aquí o en PUBLIC_FORMSPREE_ENDPOINT
  formspreeEndpoint: import.meta.env.PUBLIC_FORMSPREE_ENDPOINT || '',
  socials: {
    github: 'https://github.com/dromcor',
    linkedin: 'https://www.linkedin.com/in/diego-romero-corredera/',
    x: 'https://x.com/diiegoromero_12',
  },
  education: [
    {
      period: '2022 — 2026',
      institution: 'Universidad Pablo de Olavide (UPO)',
      degree: {
        es: 'Grado en Ingeniería Informática en Sistemas de Información',
        en: 'B.Sc. in Computer Engineering — Information Systems',
      },
      details: {
        es: 'Formación sólida en arquitectura de software, bases de datos relacionales, sistemas distribuidos, inteligencia artificial, algoritmia y sistemas de información empresariales.',
        en: 'Strong foundation in software architecture, relational databases, distributed systems, artificial intelligence, algorithms, and enterprise information systems.',
      },
    },
  ],
  languages: [
    {
      name: { es: 'Español', en: 'Spanish' },
      level: { es: 'Nativo', en: 'Native' },
    },
    {
      name: { es: 'Inglés', en: 'English' },
      level: { es: 'B2 Certificado', en: 'B2 Certified' },
    },
  ],
  stack: [
    {
      id: 'ai-data',
      items: ['Python', 'C', 'Linear Regression', 'Gradient Descent', 'MySQL / SQL', 'Data Modeling'],
    },
    {
      id: 'backend-systems',
      items: ['Odoo ERP', 'Java', 'Hibernate ORM', 'Apache Struts', 'PHP', 'REST APIs'],
    },
    {
      id: 'frontend-web',
      items: ['TypeScript', 'JavaScript', 'Astro', 'React', 'Tailwind CSS', 'HTML5 / CSS3'],
    },
    {
      id: 'engineering-ops',
      items: ['Git & GitHub', 'GitHub Actions CI/CD', 'Linux', 'Clean Architecture', 'Testing (Vitest)'],
    },
  ] satisfies StackCategory[],
} as const;
