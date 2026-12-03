// The real maths behind the temperature and top-p demos.
// Temperature reshapes the odds (softmax with temperature); top-p then keeps only the
// most likely options that together reach p, and shares the odds out among them.

export function sample(scores: number[], temperature: number, topP: number) {
  const n = scores.length;
  let p: number[];
  if (temperature === 0) {
    p = scores.map((_, i) => (i === 0 ? 1 : 0));
  } else {
    const top = Math.max(...scores);
    const e = scores.map((s) => Math.exp((s - top) / temperature));
    const sum = e.reduce((a, b) => a + b, 0);
    p = e.map((x) => x / sum);
  }
  // Scores arrive sorted from most to least likely, so the cut-off is a prefix.
  const kept = new Array(n).fill(false);
  let cum = 0;
  for (let i = 0; i < n; i++) {
    kept[i] = true;
    cum += p[i];
    if (cum >= topP - 1e-9) break;
  }
  const keptSum = p.reduce((a, x, i) => a + (kept[i] ? x : 0), 0);
  const final = p.map((x, i) => (kept[i] ? x / keptSum : 0));
  return { odds: final, kept };
}

export function pick(odds: number[], roll: number) {
  let c = 0;
  for (let i = 0; i < odds.length; i++) {
    c += odds[i];
    if (roll < c) return i;
  }
  return odds.length - 1;
}

export const pct = (x: number) => (x > 0 && x < 0.01 ? '<1%' : `${Math.round(x * 100)}%`);
