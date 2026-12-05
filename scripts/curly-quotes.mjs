// Curly quotes everywhere (his rule, 5 Dec 2026): after every build, straight quotes in the visible text of
// every page become curly ones, whatever wrote them (Markdown, front matter, page templates, components).
// Code, scripts, styles and HTML attributes are left alone. Front matter is also curled at the source
// (src/lib/typography.ts), so feeds, share images and search get the same.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { smartQuotes } from '../src/lib/typography.ts';

export function curlHtml(html) {
  // Whole script, style, pre, code and textarea blocks pass through untouched; in the rest, only the
  // text between tags is changed, never the tags or their attributes.
  return html
    .split(/(<(script|style|pre|code|textarea)\b[\s\S]*?<\/\2\s*>)/i)
    .map((part, i) => {
      if (i % 3 === 1) return part; // a raw block
      if (i % 3 === 2) return ''; // the captured tag name
      return part.replace(/(<[^>]*>)|([^<]+)/g, (m, tag, text) => {
        if (tag || !/['"]|&#39;|&#x27;|&quot;/.test(text)) return m;
        return smartQuotes(text.replace(/&#39;|&#x27;/g, "'").replace(/&quot;/g, '"'));
      });
    })
    .join('');
}

function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out);
    else if (e.name.endsWith('.html')) out.push(p);
  }
  return out;
}

export default function curlyQuotes() {
  return {
    name: 'curly-quotes',
    hooks: {
      'astro:build:done': ({ dir }) => {
        let changed = 0;
        for (const f of walk(fileURLToPath(dir))) {
          const before = fs.readFileSync(f, 'utf8');
          const after = curlHtml(before);
          if (after !== before) { fs.writeFileSync(f, after); changed++; }
        }
        console.log(`[curly-quotes] Curled straight quotes on ${changed} pages.`);
      },
    },
  };
}
