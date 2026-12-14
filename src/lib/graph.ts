// Knowledge graph: which pieces on the site connect, read from src/data/connections.json.
// The build stops with a plain message if the file is out of step with the content,
// so a new piece can't go live without its links being worked out, a rewritten piece can't
// go live without its links being looked at again, and a deleted piece can't leave links behind.
import { createHash } from 'node:crypto';
import { getCollection } from 'astro:content';
import connections from '../data/connections.json';
import { getGlossary, getPosts, url, GLOSSARY_GROUPS, type GlossaryGroupId } from './site';
import { smartQuotes } from './typography';

// Fingerprint of what a piece says: its title, its one-line summary and its text.
// Images, dates and other front matter don't count, so they can change freely.
export function fingerprint(...parts: (string | undefined)[]) {
  const text = parts.map((s) => (s ?? '').replace(/\s+/g, ' ').trim()).join('\n');
  return createHash('sha256').update(text).digest('hex').slice(0, 12);
}

// Every piece sits in one primary area (the glossary groups), shown on the map as a shaded zone.
export type Area = GlossaryGroupId;
export type GraphNode = { id: string; kind: 'glossary' | 'writing'; label: string; title: string; href: string; area: Area };
// A topic a piece discusses (or Lamine names) that has no page yet. Map only, not clickable.
export type FutureNode = { id: string; kind: 'future'; label: string; title: string; href: null; source: 'named' | 'mentioned'; area: Area };
export type GraphLink = { a: string; b: string; why: string };

const MAX_LINKS = 5;
export const AREA_PULL = 0.6;

export async function getGraph() {
  const [terms, posts] = await Promise.all([getGlossary(), getPosts()]);
  const labels = connections.labels as Record<string, string>;
  const areas = connections.areas as Record<string, Area>;
  const areaIds = new Set<string>(GLOSSARY_GROUPS.map((g) => g.id));

  const nodes: GraphNode[] = [
    ...terms.map((t) => ({
      id: `glossary/${t.id}`,
      kind: 'glossary' as const,
      label: t.data.term,
      title: t.data.fullName ? `${t.data.term} (${t.data.fullName})` : t.data.term,
      href: url(`/glossary/${t.id}/`),
      area: t.data.group,
    })),
    ...posts.map((p) => ({
      id: `writing/${p.id}`,
      kind: 'writing' as const,
      label: smartQuotes(labels[`writing/${p.id}`] ?? p.data.title),
      title: p.data.title,
      href: url(`/writing/${p.id}/`),
      area: areas[`writing/${p.id}`],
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
    if (n.kind === 'writing' && !areaIds.has(n.area)) problems.push(`${n.id} needs a primary area in "areas" (one of ${[...areaIds].join(', ')}).`);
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
  for (const id of Object.keys(areas))
    if (!existing.has(id)) problems.push(`Area for deleted piece ${id}: remove it from "areas".`);

  const future: FutureNode[] = (connections.future as { id: string; label: string; source: 'named' | 'mentioned'; area: Area }[]).map((f) => ({
    ...f,
    label: smartQuotes(f.label),
    kind: 'future' as const,
    title: `${smartQuotes(f.label)} (not written yet)`,
    href: null,
  }));
  const futureIds = new Set(future.map((f) => f.id));
  for (const f of future) {
    if (!f.id.startsWith('future/')) problems.push(`Future topic ${f.id} must start with "future/".`);
    if (!areaIds.has(f.area)) problems.push(`Future topic ${f.id} needs an "area" (one of ${[...areaIds].join(', ')}).`);
    if (byId.has(f.id.replace('future/', 'glossary/'))) problems.push(`${f.id} now has a glossary page: move its links to glossary/${f.id.slice(7)} and remove it from "future".`);
  }

  // Links to drafts or removed pieces are skipped quietly; links to ids that never existed are errors.
  const allIds = new Set(Object.keys(reviewed));
  const links: GraphLink[] = []; // between real pages: shown in the panel and on the map
  const futureLinks: GraphLink[] = []; // from a real page or another future topic to a future topic: map only
  for (const raw of connections.links as GraphLink[]) {
    const l = { ...raw, why: smartQuotes(raw.why) }; // curly quotes, like the rest of the site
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

// Each area gets its own region of the map, sized roughly by how many ideas it holds, so the shaded
// zones never overlap (his pick, Dec 2026). Fractions of the width and height; the browser uses the same.
// Neighbouring regions are the areas with the most links between them: the model beside where it goes wrong,
// agents beside building trust, information between the model and agents, market research under AI at work.
export const REGIONS: Record<Area, { x0: number; y0: number; x1: number; y1: number }> = {
  'how-ai-works': { x0: 0, y0: 0, x1: 0.355, y1: 0.315 },
  'right-information': { x0: 0, y0: 0.33, x1: 0.355, y1: 0.645 },
  'agents': { x0: 0, y0: 0.66, x1: 0.355, y1: 1 },
  'where-it-goes-wrong': { x0: 0.365, y0: 0, x1: 0.68, y1: 0.515 },
  'building-trust': { x0: 0.365, y0: 0.53, x1: 0.68, y1: 1 },
  'ai-at-work': { x0: 0.69, y0: 0, x1: 1, y1: 0.66 },
  'market-research': { x0: 0.69, y0: 0.675, x1: 1, y1: 1 },
};
// Inside a region, ideas keep clear of its edges: room for labels beside and under each shape,
// and for the area's name above its zone.
export const INSET = { x: 62, top: 70, bottom: 75 };
export function regions(w: number, h: number) {
  return Object.fromEntries(
    Object.entries(REGIONS).map(([id, r]) => [id, { x0: r.x0 * w + INSET.x, x1: r.x1 * w - INSET.x, y0: r.y0 * h + INSET.top, y1: r.y1 * h - INSET.bottom }]),
  ) as Record<Area, { x0: number; y0: number; x1: number; y1: number }>;
}
// Links between areas still draw, but pull only lightly, so each area holds together.
export const CROSS_PULL = 0;

// Deterministic force layout for the full map, worked out at build time so the page
// draws instantly and the same content always gives the same picture.
// Ideas push apart only within their own area, are pulled to its middle and stay inside its region.
export function layout(nodes: { id: string; label: string; area: Area }[], links: GraphLink[], w: number, h: number) {
  const box = regions(w, h);
  const area = new Map(nodes.map((n) => [n.id, n.area]));
  const count = new Map<Area, number>();
  for (const n of nodes) count.set(n.area, (count.get(n.area) ?? 0) + 1);
  const kOf = (a: Area) => { const r = box[a]; return Math.sqrt(((r.x1 - r.x0) * (r.y1 - r.y0)) / (count.get(a) ?? 1)) * 0.5; };
  const clamp = (p: { x: number; y: number }, a: Area) => {
    const r = box[a];
    p.x = Math.min(r.x1, Math.max(r.x0, p.x));
    p.y = Math.min(r.y1, Math.max(r.y0, p.y));
  };
  const pos = new Map<string, { x: number; y: number }>();
  const seen = new Map<Area, number>();
  for (const n of nodes) {
    const r = box[n.area], i = seen.get(n.area) ?? 0, c = count.get(n.area)!;
    seen.set(n.area, i + 1);
    const a = (i / c) * Math.PI * 2;
    pos.set(n.id, { x: (r.x0 + r.x1) / 2 + Math.cos(a) * (r.x1 - r.x0) * 0.35, y: (r.y0 + r.y1) / 2 + Math.sin(a) * (r.y1 - r.y0) * 0.35 });
  }
  let temp = w / 10;
  for (let step = 0; step < 800; step++) {
    const disp = new Map(nodes.map((n) => [n.id, { x: 0, y: 0 }]));
    for (const a of nodes)
      for (const b of nodes) {
        if (a === b || a.area !== b.area) continue;
        const k = kOf(a.area);
        const pa = pos.get(a.id)!, pb = pos.get(b.id)!;
        // Labels are wide, so horizontal closeness counts for more than vertical.
        const dx = (pa.x - pb.x) / 1.6, dy = pa.y - pb.y;
        const d = Math.max(Math.hypot(dx, dy), 0.01);
        const f = (k * k) / d;
        disp.get(a.id)!.x += (dx / d) * f;
        disp.get(a.id)!.y += (dy / d) * f;
      }
    for (const l of links) {
      const same = area.get(l.a) === area.get(l.b);
      const k = kOf(area.get(l.a)!);
      const pa = pos.get(l.a)!, pb = pos.get(l.b)!;
      const dx = pa.x - pb.x, dy = pa.y - pb.y;
      const d = Math.max(Math.hypot(dx, dy), 0.01);
      const f = ((d * d) / k) * (same ? 1 : CROSS_PULL);
      disp.get(l.a)!.x -= (dx / d) * f;
      disp.get(l.a)!.y -= (dy / d) * f;
      disp.get(l.b)!.x += (dx / d) * f;
      disp.get(l.b)!.y += (dy / d) * f;
    }
    for (const n of nodes) {
      const p = pos.get(n.id)!, d = disp.get(n.id)!, r = box[n.area];
      d.x += ((r.x0 + r.x1) / 2 - p.x) * AREA_PULL; // pull to the middle of its region
      d.y += ((r.y0 + r.y1) / 2 - p.y) * AREA_PULL;
      const len = Math.max(Math.hypot(d.x, d.y), 0.01);
      p.x += (d.x / len) * Math.min(len, temp);
      p.y += (d.y / len) * Math.min(len, temp);
      clamp(p, n.area);
    }
    temp = Math.max(temp * 0.99, 0.5);
  }
  // Final pass: nudge apart any two labels in the same area that still overlap.
  // Each node takes up its shape plus the label hanging below it, so compare those whole areas.
  // Shapes grow with their links (as drawn on the map page), and the label hangs below the shape.
  const degree = new Map<string, number>();
  for (const l of links) for (const id of [l.a, l.b]) degree.set(id, (degree.get(id) ?? 0) + 1);
  const lbox = (n: { id: string; label: string }) => {
    const lines = wrap(n.label, 18);
    const r = (n.id.startsWith('future/') ? 6 : 8) + (degree.get(n.id) ?? 0) * 1.6;
    // Sized for the map's default 17px labels (5 Dec 2026; was 15px, 8.2px a character, 19px a line).
    const top = r + 6, bottom = r + 20 + lines.length * 21.5 + 4;
    const w = Math.max(Math.max(...lines.map((l) => l.length)) * 9.3 + 24, r * 2 + 12);
    return { w, h: top + bottom, dy: (bottom - top) / 2 };
  };
  for (let round = 0; round < 3000; round++) {
    let moved = false;
    for (const a of nodes)
      for (const b of nodes) {
        if (a.id >= b.id || a.area !== b.area) continue;
        const pa = pos.get(a.id)!, pb = pos.get(b.id)!, ba = lbox(a), bb = lbox(b);
        const ox = (ba.w + bb.w) / 2 - Math.abs(pa.x - pb.x);
        const ya = pa.y + ba.dy, yb = pb.y + bb.dy;
        const oy = (ba.h + bb.h) / 2 - Math.abs(ya - yb);
        if (ox > 0 && oy > 0) {
          moved = true;
          const vertical = () => { const s = (ya < yb ? -1 : 1) * (oy / 2 + 1); pa.y += s; pb.y -= s; clamp(pa, a.area); clamp(pb, b.area); };
          if (ox < oy) {
            const s = (pa.x < pb.x ? -1 : 1) * (ox / 2 + 1); pa.x += s; pb.x -= s;
            clamp(pa, a.area); clamp(pb, b.area);
            // Against a wall, a sideways push can't work: move them apart up and down instead.
            if ((ba.w + bb.w) / 2 - Math.abs(pa.x - pb.x) > 1) vertical();
          } else vertical();
        }
      }
    if (!moved) break;
  }
  return pos;
}

// The shaded zone behind an area: the convex hull of its nodes and the labels hanging under them.
// Drawn as one path with a thick round stroke, which pads and rounds it. The browser has a copy of this.
export const ZONE_PAD = 26;
export function zone(points: { x: number; y: number }[]) {
  const pts = points
    .flatMap((p) => [{ x: p.x - 30, y: p.y }, { x: p.x + 30, y: p.y }, { x: p.x, y: p.y - 14 }, { x: p.x, y: p.y + 46 }])
    .sort((a, b) => a.x - b.x || a.y - b.y);
  if (!pts.length) return { d: '', x: 0, y: 0 };
  const cross = (o: any, a: any, b: any) => (a.x - o.x) * (b.y - o.y) - (a.y - o.y) * (b.x - o.x);
  const lower: typeof pts = [], upper: typeof pts = [];
  for (const p of pts) { while (lower.length > 1 && cross(lower[lower.length - 2], lower[lower.length - 1], p) <= 0) lower.pop(); lower.push(p); }
  for (const p of [...pts].reverse()) { while (upper.length > 1 && cross(upper[upper.length - 2], upper[upper.length - 1], p) <= 0) upper.pop(); upper.push(p); }
  const hull = [...lower.slice(0, -1), ...upper.slice(0, -1)];
  const d = 'M' + hull.map((p) => `${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join('L') + 'Z';
  const top = Math.min(...hull.map((p) => p.y));
  const x = points.reduce((s, p) => s + p.x, 0) / points.length;
  return { d, x, y: top - ZONE_PAD - 10 };
}
