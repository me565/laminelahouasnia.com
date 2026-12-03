import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const writing = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/writing' }),
  schema: ({ image }) => z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    // Where the piece first appeared, if it was published elsewhere first.
    originalUrl: z.string().url().optional(),
    // Lead illustration (file in src/assets/writing/, named after the article).
    image: z.object({ src: image(), alt: z.string() }).optional(),
    draft: z.boolean().default(false),
  }),
});

// Glossary: AI concepts explained in Lamine's own words, one file per term.
const glossary = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/glossary' }),
  schema: ({ image }) => z.object({
    term: z.string(), // as shown in the list, e.g. "RAG"
    fullName: z.string().optional(), // e.g. "Retrieval-augmented generation"
    summary: z.string(), // one plain sentence for the list and search results
    pubDate: z.coerce.date(),
    updated: z.coerce.date().optional(),
    related: z.array(z.string()).default([]), // slugs of articles in src/content/writing
    // One visual per entry: a how-it-works flow diagram, an illustration, or an interactive demo.
    visual: z
      .discriminatedUnion('kind', [
        z.object({
          kind: z.literal('flow'),
          title: z.string(),
          steps: z.array(z.object({ label: z.string(), note: z.string() })).min(2).max(6),
          caveat: z.string().optional(), // shown under the flow, e.g. where it falls short
        }),
        z.object({
          kind: z.literal('image'),
          src: image(), // file in src/assets/glossary/
          alt: z.string(),
          caption: z.string().optional(),
        }),
        z.object({
          kind: z.literal('interactive'),
          demo: z.enum(['temperature']), // a component in src/components
        }),
      ])
      .optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { writing, glossary };
