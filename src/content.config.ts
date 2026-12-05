import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    work: z.string(),
    workSlug: z.string(),
    character: z.string(),
    characterSlug: z.string(),
    lensCategory: z.enum(['philosophy', 'psychology', 'reverse', 'strategy']),
    lens: z.string(),
    lensSlug: z.string(),
    observer: z.string(),
    concepts: z.array(z.string()).default([]),
  }),
});

export const collections = { articles };
