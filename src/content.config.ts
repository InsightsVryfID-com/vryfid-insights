import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    author: z.string(),
    pubDate: z.coerce.date(),
    category: z.enum(['fraud-alert', 'screening', 'guide', 'market-intel', 'legal', 'research']),
    tags: z.array(z.string()),
    readTime: z.string(),
    featured: z.boolean().default(false),
    sources: z.array(z.object({
      name: z.string(),
      url: z.string(),
      title: z.string(),
    })).optional(),
  }),
});

export const collections = { articles };
