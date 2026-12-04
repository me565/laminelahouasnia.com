// Knowledge graph: which pieces on the site connect, read from src/data/connections.json.
// The build stops with a plain message if the file is out of step with the content,
// so a new piece can't go live without its links being worked out, a rewritten piece can't
// go live without its links being looked at again, and a deleted piece can't leave links behind.
import { createHash } from 'node:crypto';
import { getCollection } from 'astro:content';
import connections from '../data/connections.json';
import { getGlossary, getPosts, url } from './site';

// Fingerprint of what a piece says: its title, its one-line summary and its text.
// Images, dates and other front matter don't count, so they can change freely.
export function fingerprint(...parts: (string | undefined)[]) {
  const text = parts.map((s) => (s ?? '').replace(/\s+/g, ' ').trim()).join('\n');
  return createHash('sha256').update(text).digest('hex').slice(0, 12);
}

export type GraphNode = { id: string; kind: 'glossary' | 'writing'; label: string; title: string; href: string };
// A topic a piece discusses (or Lamine names) that has no page yet. Map only, not clickable.
export type FutureNode = { id: string; kind: 'future'; label: string; title: string; href: null; source: 'named' | 'mentioned' };
export type GraphLink = { a: string; b: string; why: string };

const MAX_LINKS = 5;

export async function getGraph() {
  const [terms, posts] = await Promise.all([getGlossary(), getPosts()]);
  const labels = connections.labels as Record<string, string>;

  const nodes: GraphNode[] = [
    ...terms.map((t) => ({
      id: `glossary/${t.id}`,
      kind: 'glossary' as const,
      label: t.data.term,
      title: t.data.fullName ? `${t.data.term} (${t.data.fullName})` : t.data.term,
      href: url(`/glossary/${t.id}/`),
    })),
    ...posts.map((p) => ({
      id: `writing/${p.id}`,
      kind: 'writing' as const,
      label: labels[`writing/${p.id}`] ?? p.data.title,
      title: p.data.title,
      href: url(`/writing/${p.id}/`),
    })),
  ];
  const byId = new Map(nodes.map((n) => [n.id, n]));

  const problems: string[] = [];
  const reviewed = connections.reviewed as Record<string, string>;
  const prints = new Map<string, string>([
    ...terms.map((t) => [`glossary/${t.id}`, fingerprint(t.data.term, t.data.summary, t.body)] as [string, string]),
    ...posts.map((p) => [`writing/${p.id}`, fingerprint(p.data.title, p.data.description, p.body)] as [string, string]),
  ]);
  for (const n of nodes) {
    const now = prints.get(n.id)!;
    if (!(n.id in reviewed)) problems.push(`${n.id} is published but its links haven't been worked out. Work out its links and future topics, then add "${n.id}": "${now}" to "reviewed".`);
    else if (reviewed[n.id] !== now) problems.push(`${n.id} has changed since its links were last reviewed. Re-check its links and future topics against the new text, then set its "reviewed" value to "${now}".`);
    if (n.kind === 'writing' && !labels[n.id]) problems.push(`${n.id} needs a short label in "labels".`);
  }
  // No two dots may share a name (his rule, Dec 2026): an article and its glossary page read as a duplicate.
  const seen = new Map<string, string>();
  for (const n of nodes) {
    const key = n.label.trim().toLowerCase();
    if (seen.has(key)) problems.push(`"${n.label}" is used by both ${seen.get(key)} and ${n.id}. Give the article a different label in "labels", taken from its own title.`);
    else seen.set(key, n.id);
  }
  // Every file that exists, drafts included, so a deleted piece can be told apart from a draft.
  const existing = new Set([
    ...(await getCollection('glossary')).map((t) => `glossary/${t.id}`),
    ...(await getCollection('writing')).map((p) => `writing/${p.id}`),
  ]);
  for (const id of Object.keys(reviewed))
    if (!existing.has(id)) problems.push(`${id} has been deleted. Remove its links, its "reviewed" entry and any label (re-check the pieces it linked to).`);
  for (const id of Object.keys(labels))
    if (!existing.has(id)) problems.push(`Label for deleted piece ${id}: remove it.`);

  const future: FutureNode[] = (connections.future as { id: string; label: string; source: 'named' | 'mentioned' }[]).map((f) => ({
    ...f,
    kind: 'future' as const,
    title: `${f.label} (not written yet)`,
    href: null,
  }));
  const futureIds = new Set(future.map((f) => f.id));
  for (const f of future) {
    if (!f.id.startsWith('future/')) problems.push(`Future topic ${f.id} must start with "future/".`);
    if (byId.has(f.id.replace('future/', 'glossary/'))) problems.push(`${f.id} now has a glossary page: move its links to glossary/${f.id.slice(7)} and remove it from "future".`);
  }

  // Links to drafts or removed pieces are skipped quietly; links to ids that never existed are errors.
  const allIds = new Set(Object.keys(reviewed));
  const links: GraphLink[] = []; // between real pages: shown in the panel and on the map
  const futureLinks: GraphLink[] = []; // from a real page or another future topic to a future topic: map only
  for (const l of connections.links as GraphLink[]) {
    for (const id of [l.a, l.b]) if (!allIds.has(id) && !byId.has(id) && !futureIds.has(id)) problems.push(`Link points to unknown piece ${id}.`);
    if (futureIds.has(l.a) && byId.has(l.b)) problems.push(`Put the future topic second in the link ${l.a} - ${l.b}.`);
    if (byId.has(l.a) && byId.has(l.b)) links.push(l);
    // A page to a future topic, or two future topics to each other: map only.
    else if ((byId.has(l.a) || futureIds.has(l.a)) && futureIds.has(l.b)) futureLinks.push(l);
  }
  for (const n of nodes) {
    const count = links.filter((l) => l.a === n.id || l.b === n.id).length;
    if (count > MAX_LINKS) problems.push(`${n.id} has ${count} links; keep its strongest ${MAX_LINKS}.`);
  }
  if (problems.length) throw new Error(`Knowledge graph (src/data/connections.json):\n- ${problems.join('\n- ')}`);

  return { nodes, links, byId, future, futureLinks };
}

export function neighbours(id: string, links: GraphLink[]) {
  return links
    .filter((l) => l.a === id || l.b === id)
    .map((l) => ({ id: l.a === id ? l.b : l.a, why: l.why }));
}

// Split a label into lines of about `width` characters, for SVG text.
export function wrap(label: string, width = 16) {
  const lines: string[] = [];
  let line = '';
  for (const word of label.split(' ')) {
    if (line && (line + ' ' + word).length > width) {
      lines.push(line);
      line = word;
    } else line = line ? `${line} ${word}` : word;
  }
  if (line) lines.push(line);
  return lines;
}

// Deterministic force layout for the full map, worked out at build time so the page
// draws instantly and the same content always gives the same picture.
export function layout(nodes: { id: string; label: string }[], links: GraphLink[], w: number, h: number) {
  const pos = new Map<string, { x: number; y: number }>();
  nodes.forEach((n, i) => {
    const a = (i / nodes.length) * Math.PI * 2;
    pos.set(n.id, { x: w / 2 + Math.cos(a) * w * 0.3, y: h / 2 + Math.sin(a) * h * 0.3 });
  });
  const k = Math.sqrt((w * h) / nodes.length) * 0.55;
  const pad = { x: 100, top: 40, bottom: 80 };
  let temp = w / 10;
  for (let step = 0; step < 800; step++) {
    const disp = new Map(nodes.map((n) => [n.id, { x: 0, y: 0 }]));
    for (const a of nodes)
      for (const b of nodes) {
        if (a === b) continue;
        const pa = pos.get(a.id)!, pb = pos.get(b.id)!;
        // Labels are wide, so horizontal closeness counts for more than vertical.
        const dx = (pa.x - pb.x) / 1.6, dy = pa.y - pb.y;
        const d = Math.max(Math.hypot(dx, dy), 0.01);
        const f = (k * k) / d;
        disp.get(a.id)!.x += (dx / d) * f;
        disp.get(a.id)!.y += (dy / d) * f;
      }
    for (const l of links) {
      const pa = pos.get(l.a)!, pb = pos.get(l.b)!;
      const dx = pa.x - pb.x, dy = pa.y - pb.y;
      const d = Math.max(Math.hypot(dx, dy), 0.01);
      const f = (d * d) / k;
      disp.get(l.a)!.x -= (dx / d) * f;
      disp.get(l.a)!.y -= (dy / d) * f;
      disp.get(l.b)!.x += (dx / d) * f;
      disp.get(l.b)!.y += (dy / d) * f;
    }
    for (const n of nodes) {
      const p = pos.get(n.id)!, d = disp.get(n.id)!;
      d.x += (w / 2 - p.x) * 0.6; // pull to the middle keeps loose pieces off the edges
      d.y += (h / 2 - p.y) * 0.9;
      const len = Math.max(Math.hypot(d.x, d.y), 0.01);
      p.x = Math.min(w - pad.x, Math.max(pad.x, p.x + (d.x / len) * Math.min(len, temp)));
      p.y = Math.min(h - pad.bottom, Math.max(pad.top, p.y + (d.y / len) * Math.min(len, temp)));
    }
    temp = Math.max(temp * 0.99, 0.5);
  }
  // Final pass: nudge apart any two labels that still overlap.
  // Each node takes up its shape plus the label hanging below it, so compare those whole areas.
  const box = (n: { label: string }) => {
    const lines = wrap(n.label, 18);
    const h = 30 + lines.length * 19 + 14;
    return { w: Math.max(...lines.map((l) => l.length)) * 8.2 + 24, h, dy: h / 2 - 16 };
  };
  for (let round = 0; round < 400; round++) {
    let moved = false;
    for (const a of nodes)
      for (const b of nodes) {
        if (a.id >= b.id) continue;
        const pa = pos.get(a.id)!, pb = pos.get(b.id)!, ba = box(a), bb = box(b);
        const ox = (ba.w + bb.w) / 2 - Math.abs(pa.x - pb.x);
        const ya = pa.y + ba.dy, yb = pb.y + bb.dy;
        const oy = (ba.h + bb.h) / 2 - Math.abs(ya - yb);
        if (ox > 0 && oy > 0) {
          moved = true;
          if (ox < oy) { const s = (pa.x < pb.x ? -1 : 1) * (ox / 2 + 1); pa.x += s; pb.x -= s; }
          else { const s = (ya < yb ? -1 : 1) * (oy / 2 + 1); pa.y += s; pb.y -= s; }
          for (const p of [pa, pb]) {
            p.x = Math.min(w - pad.x, Math.max(pad.x, p.x));
            p.y = Math.min(h - pad.bottom, Math.max(pad.top, p.y));
          }
        }
      }
    if (!moved) break;
  }
  return pos;
}
