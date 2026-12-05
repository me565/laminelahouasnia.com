// Makes the audio version of every published page in his cloned voice, as part of publishing.
// Only pages whose listening script changed (or that have no audio yet) are voiced, so a normal
// publish costs a few cents. Runs in the deploy workflow, which has the OPENROUTER_API_KEY secret
// (his key for the site's audio, with a monthly credit limit); never prints the key.
//   voice/reference.mp3 + voice/reference.txt   his recording and its exact transcript
//   voice/settings.json                         model, delivery notes, per-run character budget
//   src/data/audio.json                         what has been voiced: hash of the script, length
//   public/audio/<kind>-<slug>.mp3              the files the site plays
// Cloning goes through OpenRouter's API directly, because the connector can't send a reference clip.
import { readFileSync, writeFileSync, existsSync, mkdirSync, rmSync, unlinkSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { listenScripts } from './listen-scripts.mjs';
import { trimIntros } from './trim-intros.mjs';

const root = new URL('../', import.meta.url).pathname;
const settings = JSON.parse(readFileSync(`${root}voice/settings.json`, 'utf8'));
const manifestPath = `${root}src/data/audio.json`;
const manifest = existsSync(manifestPath) ? JSON.parse(readFileSync(manifestPath, 'utf8')) : {};
const key = process.env.OPENROUTER_API_KEY;
const outDir = `${root}public/audio`;
const tmp = `${root}.audio-tmp`;
mkdirSync(outDir, { recursive: true });

const pages = listenScripts();
const live = new Set(pages.map((p) => p.id));

// Pages that were unpublished or deleted lose their audio.
for (const id of Object.keys(manifest)) {
  if (live.has(id)) continue;
  const f = `${outDir}/${manifest[id].file}.mp3`;
  if (existsSync(f)) unlinkSync(f);
  delete manifest[id];
  console.log(`Removed audio for ${id}`);
}

// Older audio opens with the title and caption; cut that off instead of voicing it all again.
const trim = await trimIntros({ manifest, outDir, tmp: `${root}.audio-trim`, key, save });
// If trimming mostly failed, something is off: stop rather than pay to voice the whole site again.
if (trim && trim.tried >= 5 && trim.trimmed < trim.tried / 2) {
  console.log('Most trims failed, so nothing is voiced again this run. Check the log.');
  process.exit(0);
}

// "only" in settings limits a run to named pages (used for a trial before voicing the whole site).
const only = settings.only?.length ? new Set(settings.only) : null;
const todo = pages.filter((p) => (!only || only.has(p.id)) && (manifest[p.id]?.hash !== p.hash || !existsSync(`${outDir}/${p.file}.mp3`)));
if (!todo.length) { save(); console.log('All audio is up to date.'); process.exit(0); }
if (!key) { save(); console.log(`OPENROUTER_API_KEY is not set, so ${todo.length} page(s) stay without fresh audio.`); process.exit(0); }

const ref = readFileSync(`${root}voice/reference.mp3`).toString('base64');
const refText = readFileSync(`${root}voice/reference.txt`, 'utf8').trim();

// Split into pieces of about chunkChars at paragraph, then sentence, boundaries.
function chunks(text) {
  const out = [];
  let cur = '';
  const push = () => { if (cur.trim()) out.push(cur.trim()); cur = ''; };
  for (const para of text.split(/\n\n+/)) {
    const pieces = para.length > settings.chunkChars ? para.match(/[^.!?]+[.!?]+["')]*\s*|[^.!?]+$/g) : [para];
    for (const piece of pieces) {
      if (cur && cur.length + piece.length + 2 > settings.chunkChars) push();
      cur += (cur && !cur.endsWith(' ') ? (pieces.length > 1 ? ' ' : '\n\n') : '') + piece;
    }
    if (pieces.length > 1) cur += '\n\n';
  }
  push();
  return out;
}

async function speak(text, out) {
  const body = {
    model: settings.model,
    input: text,
    response_format: 'mp3',
    instructions: settings.instructions,
    input_references: [
      { type: 'input_audio', input_audio: { data: `data:audio/mpeg;base64,${ref}` } },
      { type: 'text', text: refText },
    ],
  };
  for (let attempt = 1; attempt <= 3; attempt++) {
    const res = await fetch('https://openrouter.ai/api/v1/audio/speech', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    const type = res.headers.get('content-type') ?? '';
    if (res.ok && !type.includes('json')) { writeFileSync(out, Buffer.from(await res.arrayBuffer())); return; }
    const msg = (await res.text()).slice(0, 300);
    console.log(`  attempt ${attempt} failed: HTTP ${res.status} ${msg}`);
    if (res.status === 401 || res.status === 402 || res.status === 403) throw new Error('Key refused or out of credit');
    await new Promise((r) => setTimeout(r, attempt * 4000));
  }
  throw new Error('Speech request kept failing');
}

let spent = 0, made = 0, failed = 0;
rmSync(tmp, { recursive: true, force: true });
mkdirSync(tmp, { recursive: true });
execFileSync('ffmpeg', ['-v', 'error', '-f', 'lavfi', '-i', 'anullsrc=r=44100:cl=mono', '-t', '0.45', '-c:a', 'pcm_s16le', `${tmp}/gap.wav`]);

for (const p of todo) {
  if (spent + p.text.length > settings.maxCharsPerRun) { console.log(`Budget reached; ${p.id} waits for the next publish.`); continue; }
  try {
    console.log(`Voicing ${p.id} (${p.text.length} characters)`);
    const parts = chunks(p.text);
    const list = [];
    for (const [i, c] of parts.entries()) {
      const mp3 = `${tmp}/${p.file}-${i}.mp3`;
      await speak(c, mp3);
      const wav = `${tmp}/${p.file}-${i}.wav`;
      execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', mp3, '-ac', '1', '-ar', '44100', '-c:a', 'pcm_s16le', wav]);
      if (list.length) list.push(`file '${tmp}/gap.wav'`);
      list.push(`file '${wav}'`);
    }
    writeFileSync(`${tmp}/list.txt`, list.join('\n'));
    const out = `${outDir}/${p.file}.mp3`;
    execFileSync('ffmpeg', ['-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', `${tmp}/list.txt`,
      '-af', 'loudnorm=I=-18:TP=-1.5:LRA=11', '-ac', '1', '-ar', '44100', '-b:a', '64k', out]);
    const seconds = Math.round(Number(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', out]).toString()));
    manifest[p.id] = { file: p.file, hash: p.hash, seconds, model: settings.model };
    spent += p.text.length; made++;
    save();
  } catch (e) {
    failed++;
    console.log(`Could not voice ${p.id}: ${e.message}`);
    if (/Key refused/.test(e.message)) break;
  }
}
rmSync(tmp, { recursive: true, force: true });
console.log(`Voiced ${made} page(s), ${spent} characters (about US$${(spent * 15 / 1e6).toFixed(2)}). ${failed} failed.`);

function save() {
  const sorted = Object.fromEntries(Object.keys(manifest).sort().map((k) => [k, manifest[k]]));
  writeFileSync(manifestPath, `${JSON.stringify(sorted, null, 2)}\n`);
}
