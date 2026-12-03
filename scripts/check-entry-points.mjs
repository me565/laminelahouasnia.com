// Every page on the site needs at least two ways in: links from two or more other
// pages (the header and footer count, because they're on every page). Lamine's rule,
// Dec 2026: no orphan pages that only work if you already have the link.
// Runs after every build (see astro.config.mjs) and fails the build if a page has
// fewer than MIN_ENTRY_POINTS. Fix by linking the page from somewhere sensible
// (footer, a section page, a related article), not by adding it to the exceptions.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

export const MIN_ENTRY_POINTS = 2;
// Pages that aren't for browsing to: the home page is the front door, 404 is an error page.
const EXCEPTIONS = new Set(['/', '/404/']);

function htmlFiles(dir) {
  const out = [];
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) out.push(...htmlFiles(p));
    else if (name.endsWith('.html')) out.push(p);
  }
  return out;
}

const toRoute = (dist, file) => {
  let r = '/' + relative(dist, file).split(sep).join('/');
  r = r.replace(/index\.html$/, '').replace(/\.html$/, '/');
  return r || '/';
};

export function checkEntryPoints(dist, base = '/') {
  const b = base.replace(/\/$/, '');
  const files = htmlFiles(dist);
  const routes = new Map(files.map((f) => [toRoute(dist, f), f]));
  const inbound = new Map([...routes.keys()].map((r) => [r, new Set()]));

  for (const [from, file] of routes) {
    const html = readFileSync(file, 'utf8');
    for (const m of html.matchAll(/<a\b[^>]*\bhref="([^"]+)"/g)) {
      let href = m[1].replace(/^https?:\/\/laminelahouasnia\.com/, '');
      if (!href.startsWith('/') || href.startsWith('//')) continue;
      href = href.split('#')[0].split('?')[0];
      if (b && href.startsWith(b + '/')) href = href.slice(b.length);
      if (!href.endsWith('/') && !/\.[a-z0-9]+$/i.test(href)) href += '/';
      if (href !== from && inbound.has(href)) inbound.get(href).add(from);
    }
  }

  const orphans = [...inbound]
    .filter(([r, set]) => !EXCEPTIONS.has(r) && set.size < MIN_ENTRY_POINTS)
    .map(([r, set]) => `  ${r} (linked from ${set.size ? [...set].join(', ') : 'nowhere'})`);
  return { pages: routes.size, orphans };
}

export default function entryPoints() {
  return {
    name: 'entry-points',
    hooks: {
      'astro:build:done': ({ dir }) => {
        const dist = dir.pathname.replace(/^\/([A-Za-z]:)/, '$1');
        const { pages, orphans } = checkEntryPoints(dist, process.env.BASE_PATH ?? '/');
        if (orphans.length) {
          throw new Error(
            `${orphans.length} page(s) have fewer than ${MIN_ENTRY_POINTS} ways in. Link each from at least ` +
              `${MIN_ENTRY_POINTS} other pages (footer, a section page or related pieces):\n${orphans.join('\n')}`,
          );
        }
        console.log(`[entry-points] All ${pages} pages have at least ${MIN_ENTRY_POINTS} ways in.`);
      },
    },
  };
}
