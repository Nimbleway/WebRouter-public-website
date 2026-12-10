import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Blog posts written in Keystatic (src/content/posts/<slug>.mdoc).
const posts = defineCollection({
  loader: glob({ pattern: '**/*.mdoc', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional().default(''),
    date: z.coerce.date(),
    author: z.string().optional().default(''),
    draft: z.boolean().optional().default(false),
  }),
});

export const collections = { posts };
