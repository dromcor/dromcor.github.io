import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    subtitle: z.string(),
    summary: z.string(),
    lang: z.enum(['es', 'en']),
    slugKey: z.string(),
    order: z.number().int().positive(),
    category: z.string(),
    year: z.string(),
    role: z.string(),
    featured: z.boolean().default(true),
    stack: z.array(z.string()).min(1),
    repoUrl: z.string().url(),
    architectureType: z.enum(['regression-c', 'odoo-fitness', 'clothing-erp']),
    metrics: z.array(
      z.object({
        label: z.string(),
        value: z.string(),
      })
    ),
    highlights: z.array(z.string()).min(1),
  }),
});

export const collections = { projects };
