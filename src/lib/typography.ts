// Curly quotes for text that never passes through Markdown (titles, summaries, terms in front matter).
// Markdown bodies already get them from Astro's smartypants; this keeps front matter in step, so a
// straight quote can't reach the page however it was typed (his rule, 5 Dec 2026).
export function smartQuotes(s: string): string {
  return s
    // apostrophes inside or at the end of words: We're, it's, 90s', rock 'n' roll
    .replace(/(\w)'(?=\w)/g, '$1’')
    .replace(/(\w)'/g, '$1’')
    // remaining single quotes: opening after start, space or bracket; otherwise closing
    .replace(/(^|[\s(\[{“—–-])'/g, '$1‘')
    .replace(/'/g, '’')
    // double quotes: opening after start, space or bracket; otherwise closing
    .replace(/(^|[\s(\[{‘—–-])"/g, '$1“')
    .replace(/"/g, '”');
}
