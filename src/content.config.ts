import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const severities = ['critical', 'high', 'medium', 'low', 'info'] as const;

const writeups = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/writeups' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    date: z.coerce.date(),
    platform: z.string(),
    difficulty: z.enum(['Easy', 'Medium', 'Hard', 'Insane']),
    category: z.string(),
    os: z.enum(['Linux', 'Windows', 'Web', 'Cloud', 'Android']),
    tags: z.array(z.string()).default([]),
    status: z.enum(['solved', 'in-progress', 'retired']).default('solved'),
    draft: z.boolean().default(false),
    chain: z
      .array(z.object({ step: z.string(), detail: z.string() }))
      .default([]),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    year: z.number(),
    status: z.enum(['active', 'shipped', 'archived', 'wip']),
    stack: z.array(z.string()),
    tags: z.array(z.string()).default([]),
    repo: z.string().url().optional(),
    demo: z.string().url().optional(),
    featured: z.boolean().default(false),
    order: z.number().default(99),
  }),
});

const kb = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/kb' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    date: z.coerce.date(),
    category: z.string(),
    tags: z.array(z.string()).default([]),
    related: z.array(z.string()).default([]),
    order: z.number().default(99),
    draft: z.boolean().default(false),
  }),
});

export const collections = { writeups, projects, kb };
export { severities };
