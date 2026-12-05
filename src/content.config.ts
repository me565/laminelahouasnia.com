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
    // When the site text was rewritten to remove AI-writing habits (Dec 2026). The original,
    // with the cut habits marked, lives at src/content/writing-original/<same slug>.md.
    rewritten: z.coerce.date().optional(),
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
    group: z.enum(['how-ai-works', 'where-it-goes-wrong', 'building-trust', 'ai-at-work']), // the topic; see GLOSSARY_GROUPS in src/lib/site.ts
    named: z.boolean().default(false), // one of his own named ideas: a tag, not a topic (his call, 5 Dec 2026)
    pubDate: z.coerce.date(),
    updated: z.coerce.date().optional(),
    related: z.array(z.string()).default([]), // slugs of articles in src/content/writing
    // One visual per entry: a how-it-works flow diagram, or an illustration. (Interactive demos go inside .mdx entries.)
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
      ])
      .optional(),
    draft: z.boolean().default(false),
  }),
});

// The text of an article as first published (e.g. on LinkedIn), kept beside its rewrite.
// Cut habits are wrapped in <mark class="slop" tabindex="0" data-why="Pattern name">...</mark>.
const original = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/writing-original' }),
  schema: z.object({ published: z.string() }), // e.g. "LinkedIn, 27 October 2025"
});

export const collections = { writing, glossary, original };
