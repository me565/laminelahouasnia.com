import { getCollection } from 'astro:content';

export const SITE = {
  name: 'Lamine Lahouasnia',
  title: 'Director of Gen AI, Euromonitor International',
  description:
    'Lamine Lahouasnia leads Gen AI at Euromonitor International in Singapore, and writes about building AI that market researchers can trust.',
  linkedin: 'https://www.linkedin.com/in/laminelahouasnia',
  euromonitor: 'https://www.euromonitor.com/people/country-managers/lamine-lahouasnia',

  // Fill these in once the accounts exist; leave empty to switch off.
  goatcounter: 'laminelahouasnia', // e.g. 'lamine' for https://lamine.goatcounter.com
  googleVerification: '', // Search Console "HTML tag" content value
  bingVerification: '', // Bing Webmaster "HTML meta tag" content value
};

/** The schema.org Person who is the site's subject and every article's author. */
export function personSchema(siteUrl: URL) {
  return {
    '@type': 'Person',
    '@id': new URL('/#person', siteUrl).href,
    name: SITE.name,
    url: new URL('/', siteUrl).href,
    image: new URL('/og/profile.png', siteUrl).href,
    jobTitle: 'Director of Gen AI',
    worksFor: { '@type': 'Organization', name: 'Euromonitor International', url: 'https://www.euromonitor.com' },
    alumniOf: { '@type': 'CollegeOrUniversity', name: 'SOAS, University of London' },
    knowsLanguage: ['English', 'Mandarin Chinese'],
    knowsAbout: ['Gen AI', 'Market research', 'AI agents', 'Retrieval-augmented generation', 'Data governance'],
    sameAs: [SITE.linkedin, SITE.euromonitor],
  };
}

/** Prefix an internal path with the site's base path. */
export function url(path = '/') {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const clean = path.startsWith('/') ? path : `/${path}`;
  return `${base}${clean}` || '/';
}

export async function getPosts() {
  const posts = await getCollection('writing', ({ data }) => !data.draft);
  return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

// Glossary groups (his picks, 4 Dec 2026; regrouped 14 Dec 2026 into seven: How AI works split into the model,
// information and agents, and Market research became a group as well as a tag). Order here is the order on the Glossary page.
// Every entry names one in its front matter as `group: <id>`.
export const GLOSSARY_GROUPS = [
  { id: 'how-ai-works', name: 'How AI works', intro: 'The model itself: what it can hold in mind, how it picks its words and how it finds meaning.' },
  { id: 'right-information', name: 'Giving AI the right information', intro: 'What an AI gets to see for a task, and how it gets there: sources, memory, data and the brief.' },
  { id: 'agents', name: 'Agents and their kit', intro: 'AI that takes action, and the tools, skills and set-ups that make it reliable.' },
  { id: 'where-it-goes-wrong', name: 'Where it goes wrong', intro: 'The ways AI fails, and why they’re so easy to miss.' },
  { id: 'building-trust', name: 'Building trust', intro: 'How to check AI’s work so people can rely on the answer.' },
  { id: 'ai-at-work', name: 'AI at work', intro: 'What changes for people and businesses once everyone has AI.' },
  { id: 'market-research', name: 'Market research', intro: 'What AI changes in the field I work in: how research gets done, and the new ways it can go wrong.' },
] as const;
// His own named ideas are a tag (`named: true`), not a topic: each also has a topic group above, which
// places it on the concept map. The Glossary page still lists them together in this section.
// Market research tag (his pick, 8 Dec 2026): entries about AI in market research specifically carry a badge.
// Since 14 Dec 2026 there's also a Market research group for entries whose main point is research itself;
// tagged entries elsewhere (text-to-SQL, Insight Engineers, data as a moat) keep their own topic.
export const MARKET_RESEARCH = { id: 'market-research', name: 'Market research', note: 'marks every entry about AI in market research, the field I work in, including the ones that sit under other topics.' };
export const NAMED_SECTION = { id: 'ideas-ive-named', name: 'Ideas I’ve named', intro: 'Patterns I kept running into that didn’t have a name yet, so I gave them one.' };
export type GlossaryGroupId = (typeof GLOSSARY_GROUPS)[number]['id'];

// Learning path (his pick, 5 Dec 2026): the Glossary's default view, three levels read in order, simplest first.
// Every published entry must appear here exactly once (the build fails otherwise), so placing a new entry in
// the path is part of publishing it. The first few Foundations entries double as the "start here" trail.
export const LEARNING_PATH = [
  {
    id: 'foundations',
    name: 'Foundations',
    intro: 'Start here. How an AI reads, picks its words and gets things wrong, in the order I’d explain them.',
    slugs: ['context-window', 'temperature-and-top-p', 'hallucination', 'sycophancy', 'embeddings', 'rag', 'memory', 'prompt-engineering'],
  },
  {
    id: 'building',
    name: 'Building with AI',
    intro: 'Putting AI to work: agents, the set-ups that make them reliable, and how to check what they do.',
    slugs: [
      'agentic-ai', 'action-layer', 'text-to-sql', 'context-engineering', 'progressive-disclosure', 'mcp', 'skills', 'plugins', 'harness-engineering',
      'vibe-check', 'evals', 'llm-as-a-judge', 'loop-engineering', 'guardrails', 'human-in-the-loop', 'prompt-injection',
    ],
  },
  {
    id: 'big-ideas',
    name: 'Big ideas',
    intro: 'The bigger picture: what AI does to research, to work and to the people doing it. Most of my named ideas live here.',
    slugs: [
      'slot-machine-effect', 'plausibility-trap', 'search-smuggling', 'synthetic-respondents', 'bot-respondents', 'ai-moderated-interviews', 'symmetry-tax', 'ai-slop', 'model-collapse', 'velocity-sickness', 'ai-brain-fry',
      'secret-cyborgs', 'insight-engineers', 'data-as-a-moat', 'nowcasting', 'entity-resolution', 'triangulation', 'authorised-intruders',
    ],
  },
] as const;

export async function getGlossary() {
  const terms = await getCollection('glossary', ({ data }) => !data.draft);
  // A leading "The" is ignored, so The Plausibility Trap sorts under P.
  const key = (t: string) => t.replace(/^the\s+/i, '');
  return terms.sort((a, b) => key(a.data.term).localeCompare(key(b.data.term), 'en-GB', { sensitivity: 'base' }));
}

export function formatDate(date: Date) {
  return date.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
}

/** Ideas named in the articles, with the piece that introduced each one. */
export const LEXICON = [
  { term: 'The Plausibility Trap', slug: 'plausibility-trap', meaning: 'An AI answer with a polished, well-researched look and nothing solid underneath.' },
  { term: 'The Slot Machine Effect', slug: 'slot-machine-effect', meaning: 'Pull the same prompt twice and get a different market: a probabilistic tool used where you need a fixed answer.' },
  { term: 'The Symmetry Tax', slug: 'symmetry-tax', meaning: 'AI squeezing messy reality into tidy lists of three, deleting the outliers where insight usually hides.' },
  { term: 'Insight Engineers', slug: 'insight-engineers', meaning: 'Domain experts fluent enough in AI to build, test and sign off their own tools, with no hand-off.' },
  { term: 'Authorised intruders', slug: 'authorised-intruders', meaning: 'AI agents that log into paywalled sites with your credentials, as if you were at the screen.' },
];
