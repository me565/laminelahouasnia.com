import type { APIRoute } from 'astro';
import { getGlossary, getPosts, url } from '../lib/site';

// The site search index: every published article and glossary entry, with its text
// flattened from Markdown. Loaded by the search box in the header on first use.
const plain = (md = '') =>
  md
    .replace(/^(import|export) .*$/gm, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/[#>*_`|~-]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

export const GET: APIRoute = async () => {
  const posts = await getPosts();
  const terms = await getGlossary();
  const items = [
    ...terms.map((t) => ({
      kind: 'Glossary',
      title: t.data.term,
      sub: [t.data.fullName, ...t.data.aka].filter(Boolean).join(' · '),
      summary: t.data.summary,
      url: url(`/glossary/${t.id}/`),
      text: plain(t.body),
    })),
    ...posts.map((p) => ({
      kind: 'Article',
      title: p.data.title,
      summary: p.data.description,
      url: url(`/writing/${p.id}/`),
      text: plain(p.body),
    })),
  ];
  return new Response(JSON.stringify(items), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
};
