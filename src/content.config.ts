import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// One MDX file per project in src/content/projects/. Add a file, get a page,
// a card on /projects/, and (if featured) the home-page feature block.
const projects = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      slug: z.string(),
      // Sort key only, never displayed. Month precision; day is a placeholder.
      date: z.coerce.date(),
      // Shown on cards, e.g. "Spring 2026"
      date_label: z.string(),
      tags: z.array(z.string()),
      headline_metric: z.string(),
      headline_label: z.string(),
      summary: z.string().max(200),
      featured: z.boolean().default(false),
      order: z.number().default(99),
      cover: image().optional(),
      cover_alt: z.string().optional(),
      links: z
        .object({
          live: z.string().url().optional(),
          report: z.string().optional(),
          repo: z.string().url().optional(),
          workbook: z.string().url().optional(),
        })
        .default({}),
    }),
});

// Writing hosted elsewhere (Medium). Each entry links out.
const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      date: z.coerce.date().optional(),
      venue: z.string(),
      topic: z.string(),
      url: z.string().url(),
      summary: z.string(),
      cover: image().optional(),
      cover_alt: z.string().optional(),
    }),
});

export const collections = { projects, articles };
