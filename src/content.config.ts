import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { smartQuotes } from './lib/typography';

// Front-matter text shown on the page: straight quotes become curly ones on every build.
const text = () => z.string().transform(smartQuotes);

const writing = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/writing' }),
  schema: ({ image }) => z.object({
    title: text(),
    description: text(),
    pubDate: z.coerce.date(),
    // Where the piece first appeared, if it was published elsewhere first.
    originalUrl: z.string().url().optional(),
    // When the site text was rewritten to remove AI-writing habits (Dec 2026). The original,
    // with the cut habits marked, lives at src/content/writing-original/<same slug>.md.
    rewritten: z.coerce.date().optional(),
    // A small status label shown beside the title in lists and on the page, e.g. "Role closed" (5 Dec 2026).
    badge: z.string().optional(),
    // Lead illustration (file in src/assets/writing/, named after the article).
    image: z.object({ src: image(), alt: z.string() }).optional(),
    draft: z.boolean().default(false),
  }),
});

// Glossary: AI concepts explained in Lamine's own words, one file per term.
const glossary = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/glossary' }),
  schema: ({ image }) => z.object({
    term: text(), // as shown in the list, e.g. "RAG"
    fullName: text().optional(), // e.g. "Retrieval-augmented generation"
    summary: text(), // one plain sentence for the list and search results
    // Also known as (required, his rule, 5 Dec 2026): other names and spellings a reader might use, e.g.
    // ["LLM hallucination", "hallucinations"]. Used to link the term wherever it's mentioned on the site and
    // to help search. Write [] only after checking there really are none.
    aka: z.array(z.string()),
    // Phrases where the word means something else and must not link here, e.g. "institutional memory".
    noLink: z.array(z.string()).default([]),
    group: z.enum(['how-ai-works', 'right-information', 'agents', 'where-it-goes-wrong', 'building-trust', 'ai-at-work', 'market-research']), // the topic; see GLOSSARY_GROUPS in src/lib/site.ts
    named: z.boolean().default(false), // one of his own named ideas: a tag, not a topic (his call, 5 Dec 2026)
    marketResearch: z.boolean().default(false), // about AI in market research specifically: a tag, not a topic (his call, 8 Dec 2026)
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
