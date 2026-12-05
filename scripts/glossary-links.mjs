// Glossary links (his rule, 5 Dec 2026): on every build, the first mention of each glossary term in every
// article and glossary entry links to that term's page, with its one-line summary for the hover card.
// Because it runs on every page at every build, publishing a new entry links it everywhere it's already
// mentioned, with nothing to do by hand. A term matches by its name (a leading "The" optional), its fullName
// and its `aka` list; `noLink` lists phrases where the word means something else.
// Skipped: headings, existing links, code, the marked originals of rewritten articles, and interactive demos.
import fs from 'node:fs';
import path from 'node:path';
import { parse } from 'yaml';
import { smartQuotes } from '../src/lib/typography.ts';

const DIR = path.resolve('src/content/glossary');
const base = (process.env.BASE_PATH ?? '/').replace(/\/$/, '');
const SKIP = new Set(['a', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'code', 'pre', 'mark', 'button', 'figcaption', 'script', 'style', 'svg', 'sup']);
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

let cache;
function loadTerms() {
  if (cache) return cache;
  cache = [];
  for (const file of fs.readdirSync(DIR)) {
    if (!/\.mdx?$/.test(file)) continue;
    const fm = fs.readFileSync(path.join(DIR, file), 'utf8').match(/^---\n([\s\S]*?)\n---/);
    if (!fm) continue;
    const d = parse(fm[1]);
    if (d.draft) continue;
    const slug = file.replace(/\.mdx?$/, '');
    // A leading "The" is left out, so "the Plausibility Trap" links on "Plausibility Trap".
    const names = [d.term.replace(/^the\s+/i, ''), d.fullName, ...(d.aka ?? [])].filter(Boolean);
    const patterns = [...new Set(names)].map((n) => {
      // Spaces and hyphens are interchangeable ("human in the loop" = "human-in-the-loop"); a plural s is allowed.
      const body = esc(n).replace(/(\\-|\s)+/g, '[\\s\\u00a0\\-]+');
      const plural = /s$/i.test(n) ? '' : '(?:s|es)?';
      const caps = n === n.toUpperCase() && /[A-Z]/.test(n); // RAG, HITL: match exact case only
      return new RegExp(`(?<![\\w\\-])${body}${plural}(?![\\w\\-])`, caps ? 'g' : 'gi');
    });
    cache.push({ slug, term: smartQuotes(d.term), summary: smartQuotes(d.summary), patterns, noLink: (d.noLink ?? []).map((p) => p.toLowerCase()) });
  }
  return cache;
}

// Earliest allowed match of one term in a string, from position `from`.
function find(t, value, from) {
  let best = null;
  for (const re of t.patterns) {
    re.lastIndex = from;
    let m;
    while ((m = re.exec(value))) {
      const start = m.index, text = m[0];
      const blocked = t.noLink.some((p) => {
        const lower = value.toLowerCase();
        for (let i = lower.indexOf(p); i !== -1; i = lower.indexOf(p, i + 1)) if (i <= start && i + p.length >= start + text.length) return true;
        return false;
      });
      if (!blocked) { if (!best || start < best.start || (start === best.start && text.length > best.text.length)) best = { start, text }; break; }
    }
  }
  return best;
}

// Split one text value into text and link nodes, linking each still-pending term at most once.
function linkText(value, pending) {
  const parts = [];
  let rest = value;
  for (;;) {
    let hit = null;
    for (const t of pending) {
      const f = find(t, rest, 0);
      if (f && (!hit || f.start < hit.start || (f.start === hit.start && f.text.length > hit.text.length))) hit = { ...f, t };
    }
    if (!hit) break;
    pending.splice(pending.indexOf(hit.t), 1);
    if (hit.start) parts.push({ type: 'text', value: rest.slice(0, hit.start) });
    parts.push({
      type: 'element',
      tagName: 'a',
      properties: { href: `${base}/glossary/${hit.t.slug}/`, className: ['gloss'], dataTerm: hit.t.term, dataSummary: hit.t.summary },
      children: [{ type: 'text', value: hit.text }],
    });
    rest = rest.slice(hit.start + hit.text.length);
  }
  if (!parts.length) return null;
  if (rest) parts.push({ type: 'text', value: rest });
  return parts;
}

// A Sätteri hast plugin factory (Astro 7's Markdown processor), one instance per document.
export default function glossaryLinks(doc) {
  const p = doc.fileURL ? decodeURIComponent(doc.fileURL.pathname) : '';
  const m = p.match(/src\/content\/(writing|glossary)\/([^/]+)\.mdx?$/);
  if (!m) return null; // not an article or entry (the writing-original texts stay word for word)
  const self = m[1] === 'glossary' ? m[2] : null;
  const pending = loadTerms().filter((t) => t.slug !== self);
  return {
    name: 'glossary-links',
    // A term the page already links to by hand isn't linked a second time.
    before(root) {
      const seen = (n) => {
        const href = n.type === 'element' && n.tagName === 'a' ? String(n.properties?.href ?? '') : '';
        const hit = href.match(/\/glossary\/([^/#?]+)/);
        if (hit) { const i = pending.findIndex((t) => t.slug === hit[1]); if (i !== -1) pending.splice(i, 1); }
        for (const c of n.children ?? []) seen(c);
      };
      seen(root);
    },
    text(node, ctx) {
      if (!pending.length) return;
      for (let up = ctx.parent(node); up; up = up.type === 'root' ? undefined : ctx.parent(up)) {
        if (up.type === 'element' && SKIP.has(up.tagName)) return;
        if (up.type === 'mdxJsxFlowElement' || up.type === 'mdxJsxTextElement') return; // interactive demos
      }
      const parts = linkText(node.value, pending);
      if (parts) ctx.replaceNode(node, parts);
    },
  };
}
