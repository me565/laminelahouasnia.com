import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const writing = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/writing' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    // Where the piece first appeared, if it was published elsewhere first.
    originalUrl: z.string().url().optional(),
    draft: z.boolean().default(false),
  }),
});

// Glossary: AI concepts explained in Lamine's own words, one file per term.
const glossary = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/glossary' }),
  schema: z.object({
    term: z.string(), // as shown in the list, e.g. "RAG"
    fullName: z.string().optional(), // e.g. "Retrieval-augmented generation"
    summary: z.string(), // one plain sentence for the list and search results
    pubDate: z.coerce.date(),
    updated: z.coerce.date().optional(),
    related: z.array(z.string()).default([]), // slugs of articles in src/content/writing
    draft: z.boolean().default(false),
  }),
});

export const collections = { writing, glossary };
