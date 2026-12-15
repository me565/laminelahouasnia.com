// Turns every published article and glossary entry into a script written for the ear, for the
// audio versions in his cloned voice. Pictures, diagrams and interactives can't be heard, so they
// become short spoken pointers; links keep their words; headings become their own sentences.
// Used by scripts/make-audio.mjs (in the publish workflow) and handy on its own:
//   node scripts/listen-scripts.mjs            -> prints each page's id, length and hash
//   node scripts/listen-scripts.mjs glossary/skills -> prints that page's script
import { readFileSync, readdirSync } from 'node:fs';
import { createHash } from 'node:crypto';

const ROOT = new URL('../', import.meta.url);

function frontMatter(src) {
  const m = src.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!m) return { fm: {}, body: src };
  const fm = {};
  for (const line of m[1].split('\n')) {
    const k = line.match(/^([A-Za-z]+):\s*(.*)$/);
    if (k) fm[k[1]] = k[2].replace(/\s+#.*$/, '').replace(/^["']|["']$/g, '').trim();
  }
  const cap = m[1].match(/^\s+caption:\s*"?(.*?)"?\s*$/m);
  if (cap) fm.caption = cap[1];
  return { fm, body: m[2] };
}

function speakable(body) {
  let s = body;
  s = s.replace(/^import .*$/gm, '');
  s = s.replace(/<GlossaryVisual[\s\S]*?\/>/g, '\n\nThere\'s a diagram on the page that sets out these steps.\n\n');
  // A "Try it below" paragraph (how to use an interactive) goes with it; other text keeps its words.
  s = s.replace(/^Try it\b.*$/gm, '');
  s = s.replace(/<[A-Z]\w*Demo\s*\/>/g, '\n\nAt this point on the page there\'s an interactive you can try for yourself.\n\n');
  s = s.replace(/<[A-Z]\w*[^>]*\/>/g, '');
  s = s.replace(/<[^>]+>/g, '');
  // Pictures in the text are skipped, including ones wrapped in a link to open them full size
  // ([![alt](src)](src)); otherwise the leftover empty link read the file path aloud (15 Dec 2026).
  s = s.replace(/\[!\[[^\]]*\]\([^)]*\)\]\([^)]*\)/g, '');
  s = s.replace(/!\[[^\]]*\]\([^)]*\)/g, '');
  s = s.replace(/\[\]\([^)]*\)/g, '');
  s = s.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');
  s = s.replace(/^#{1,6}\s*(.+?)\s*$/gm, (_, h) => `\n${h.replace(/[.:]$/, '')}.\n`);
  s = s.replace(/^\s*[-*]\s+(.+)$/gm, (_, t) => (/[.!?]$/.test(t) ? t : `${t}.`));
  s = s.replace(/^\s*\d+\.\s+(.+)$/gm, (_, t) => (/[.!?]$/.test(t) ? t : `${t}.`));
  s = s.replace(/^>\s?/gm, '');
  s = s.replace(/[*_`]/g, '');
  s = s.replace(/\be\.g\.,?/g, 'for example').replace(/\bi\.e\.,?/g, 'that is').replace(/\s&\s/g, ' and ');
  s = s.replace(/[ \t]+/g, ' ');
  return s.split(/\n\s*\n/).map((p) => p.replace(/\s*\n\s*/g, ' ').trim()).filter(Boolean).join('\n\n');
}

// Pages start at the article proper (his call, 5 Dec 2026): no title, no "Short for" line and no
// picture caption, since the player already shows the title. { intro: true } rebuilds the older
// scripts, which make-audio uses once to trim those openings off existing audio.
export function listenScripts({ intro = false } = {}) {
  const out = [];
  const g = new URL('src/content/glossary/', ROOT);
  for (const f of readdirSync(g).filter((f) => /\.mdx?$/.test(f)).sort()) {
    const { fm, body } = frontMatter(readFileSync(new URL(f, g), 'utf8'));
    if (fm.draft === 'true') continue;
    const slug = f.replace(/\.mdx?$/, '');
    const parts = [];
    if (intro) {
      parts.push(`${fm.term}.`);
      if (fm.fullName) parts.push(`Short for ${fm.fullName}.`);
      if (fm.caption) parts.push(`The picture at the top of the page: ${fm.caption}`);
    }
    const spoken = speakable(body);
    parts.push(spoken);
    out.push({ id: `glossary/${slug}`, file: `glossary-${slug}`, text: parts.join('\n\n'), body: spoken });
  }
  const w = new URL('src/content/writing/', ROOT);
  for (const f of readdirSync(w).filter((f) => /\.mdx?$/.test(f)).sort()) {
    const { fm, body } = frontMatter(readFileSync(new URL(f, w), 'utf8'));
    if (fm.draft === 'true') continue;
    const slug = f.replace(/\.mdx?$/, '');
    const title = /[.!?]$/.test(fm.title) ? fm.title : `${fm.title}.`;
    const spoken = speakable(body);
    out.push({ id: `writing/${slug}`, file: `writing-${slug}`, text: intro ? [title, spoken].join('\n\n') : spoken, body: spoken });
  }
  for (const p of out) p.hash = createHash('sha256').update(p.text).digest('hex').slice(0, 12);
  return out;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const all = listenScripts();
  const want = process.argv[2];
  if (want) console.log(all.find((p) => p.id === want)?.text ?? `No page ${want}`);
  else for (const p of all) console.log(p.id.padEnd(48), String(p.text.length).padStart(6), p.hash);
}
