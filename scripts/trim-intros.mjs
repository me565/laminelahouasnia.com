// One-off clean-up (5 Dec 2026): audio voiced before then opens with the title, the "Short for"
// line and the picture caption. Rather than paying to voice every page again, this cuts that
// opening off. For each page whose audio still matches the old script, it transcribes the first
// two minutes with word timings, finds where the article proper begins, cuts in the pause just
// before it (with a short fade), then transcribes the new opening to check it starts on the right
// words. A page that passes gets the new script's hash; one that fails keeps its old hash, so
// make-audio voices it again from scratch in the same run. Once every page is trimmed it does nothing.
import { readFileSync, writeFileSync, existsSync, mkdirSync, rmSync, renameSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { listenScripts } from './listen-scripts.mjs';

export async function trimIntros({ manifest, outDir, tmp, key, save }) {
  const old = new Map(listenScripts({ intro: true }).map((p) => [p.id, p]));
  const pages = listenScripts().filter((p) => {
    const o = old.get(p.id);
    return o && o.text !== p.text && manifest[p.id]?.hash === o.hash && existsSync(`${outDir}/${p.file}.mp3`);
  });
  if (!pages.length) return null;
  if (!key) { console.log('No key, so openings stay untrimmed for now.'); return null; }
  mkdirSync(tmp, { recursive: true });
  let trimmed = 0;
  for (const p of pages) {
    try {
      const src = `${outDir}/${p.file}.mp3`;
      const introWords = words(old.get(p.id).text).length - words(p.text).length;
      const target = words(p.body).slice(0, 4);
      const head = `${tmp}/head.wav`;
      execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', src, '-t', '120', '-ac', '1', '-ar', '16000', '-c:a', 'pcm_s16le', head]);
      const heard = (await transcribe(head, key, true)).words ?? [];
      if (!heard.length) throw new Error('no word timings came back');
      const norm = heard.map((w) => words(w.word)[0] ?? '');
      let at = -1;
      for (let i = Math.max(1, introWords - 6); i < Math.min(norm.length - 3, introWords + 12); i++) {
        const hits = target.filter((t, k) => norm[i + k] === t).length;
        if (hits >= 3) { at = i; break; }
      }
      if (at < 1) throw new Error('could not find where the article starts');
      const prevEnd = heard[at - 1].end, start = heard[at].start;
      let cut = Math.max(prevEnd, start - 0.12);
      // Prefer a real pause between the two words, cutting just before the speech resumes.
      const log = execFileSync('bash', ['-c', `ffmpeg -hide_banner -i "${head}" -af silencedetect=noise=-38dB:d=0.15 -f null - 2>&1 || true`]).toString();
      const ends = [...log.matchAll(/silence_end: ([\d.]+)/g)].map((m) => Number(m[1]));
      const near = ends.filter((e) => e > prevEnd - 0.1 && e < start + 0.3);
      if (near.length) cut = Math.max(0, near[near.length - 1] - 0.08);
      const out = `${tmp}/${p.file}.mp3`;
      execFileSync('ffmpeg', ['-v', 'error', '-y', '-ss', cut.toFixed(3), '-i', src, '-af', 'afade=t=in:d=0.04', '-ac', '1', '-ar', '44100', '-b:a', '64k', out]);
      const check = `${tmp}/check.wav`;
      execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', out, '-t', '12', '-ac', '1', '-ar', '16000', '-c:a', 'pcm_s16le', check]);
      const first = words((await transcribe(check, key, false)).text ?? '').slice(0, 5);
      if (!(first[0] === target[0] || (first.includes(target[0]) && first.includes(target[1])))) {
        throw new Error(`new opening heard as "${first.join(' ')}"`);
      }
      renameSync(out, src);
      const seconds = Math.round(Number(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', src]).toString()));
      manifest[p.id] = { ...manifest[p.id], hash: p.hash, seconds };
      save();
      trimmed++;
      console.log(`Trimmed ${p.id} at ${cut.toFixed(2)}s`);
    } catch (e) {
      console.log(`Could not trim ${p.id} (${e.message}); it will be voiced again.`);
    }
  }
  rmSync(tmp, { recursive: true, force: true });
  console.log(`Trimmed the opening from ${trimmed} of ${pages.length} page(s).`);
  return { tried: pages.length, trimmed };
}

function words(s) {
  return s.toLowerCase().replace(/[’']/g, '').split(/[^a-z0-9]+/).filter(Boolean);
}

async function transcribe(wav, key, timings) {
  const body = {
    model: 'openai/whisper-large-v3',
    input_audio: { data: readFileSync(wav).toString('base64'), format: 'wav' },
    language: 'en',
    ...(timings ? { response_format: 'verbose_json', timestamp_granularities: ['word'] } : {}),
  };
  for (let attempt = 1; attempt <= 3; attempt++) {
    const res = await fetch('https://openrouter.ai/api/v1/audio/transcriptions', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    if (res.ok) return res.json();
    console.log(`  transcription attempt ${attempt} failed: HTTP ${res.status} ${(await res.text()).slice(0, 200)}`);
    await new Promise((r) => setTimeout(r, attempt * 3000));
  }
  throw new Error('transcription kept failing');
}
