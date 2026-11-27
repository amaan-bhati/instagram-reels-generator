/**
 * v7: build-captions-v5.mjs with the corrected wording (tests are recorded, not written).
 * v5: same as build-captions.mjs, plus an optional 2nd arg: write the captions as
 * JSON to that path instead of captions.ts (one file per voice).
 *
 * whisper.cpp word timings + the exact voice-over script -> caption lines for
 * the ElevenLabs cut of the k8s-claude demo.
 *
 * The script is known word for word, so whisper is only trusted for timing.
 * Its text is aligned against the script (LCS on normalised words) and every
 * script word takes the onset of the whisper word it matched. Script words
 * whisper missed or misheard ("Kepler", "student's") are placed by
 * interpolating between their matched neighbours, so spelling always comes
 * from the script and never from the recogniser.
 *
 *   ffmpeg -i Claude-k8s-final-voiceover.mp4 -vn -ac 1 -ar 16000 .models/k8s-vo/vo.wav
 *   whisper-cli -m .models/ggml-base.en.bin -f .models/k8s-vo/vo.wav -ml 1 -oj -of .models/k8s-vo/vo
 *   node src/videos/k8s-claude-vo/build-captions.mjs .models/k8s-vo/vo-v2.json
 *
 * The opening line plays over a still (see intro.json), so it is kept whole
 * and flagged `intro`; the composition draws it big and centred.
 */
import {readFileSync, writeFileSync} from 'fs';
import {dirname, join} from 'path';
import {fileURLToPath} from 'url';

const FPS = 30;
const MAX_WORDS = 8;
const MIN_SPAN = 4; // frames, so every highlight is visible
const MAX_SPAN = 24; // frames, so a highlight releases through pauses
const INTRO_LINE = 0; // SCRIPT index spoken over the opening still

// The voice-over, one entry per generated line, in playback order.
const SCRIPT = [
  "Let's see how Keploy works with Claude Code on Kubernetes, when we already have tests recorded for the application.",
  "This is an existing Students API, built with Express and MongoDB. Keploy already recorded its tests from live traffic, and they're cloned right here, locally.",
  'And you can see them live on the Keploy dashboard too: fifty-two tests, with every database call mocked.',
  'Each test captures a real request, its response, and the database calls behind it, saved as a mock YAML file. So when a new feature changes a response, Keploy catches the regression instantly.',
  "Now, let's ask Claude to add a new feature: pagination on the student list.",
  "It's a small change that looks harmless. A reviewer would probably merge it, and this is exactly where regressions ship.",
  'So we ask Claude to verify it, using the existing Keploy tests.',
  'So when Claude builds a new feature, it can use these existing tests to make sure the code ships regression free.',
  'Forty-four passed, and eight failed. Claude caught the regressions, and Keploy gives us a report link.',
  'In the dashboard, we can see each failing test, and exactly how the response changed from what was recorded.',
  'These are real regressions, so we ask Claude to fix the code, not the tests, and then verify the fix with the same Keploy suite.',
  'Claude restores the old behavior, rebuilds the image, and replays the same Keploy suite.',
  'All fifty-two tests pass now, and not a single Keploy test was touched.',
  'And the dashboard confirms it: everything is green.',
  "That's Keploy and Claude Code: tests from real traffic, catching regressions before they ship.",
  "That's how Keploy keeps your AI's new features free of regressions.",
];

// Spoken numbers read better as digits on screen.
const DISPLAY = {'fifty-two': '52', 'Forty-four': '44', eight: '8'};

const norm = (w) => w.toLowerCase().replace(/[^a-z0-9]/g, '');

// 1. whisper tokens -> words. A token without a leading space continues the
// previous word ("Ku" "ber" "net" "es", "'s", ",").
const raw = JSON.parse(readFileSync(process.argv[2], 'utf8')).transcription;
const heard = [];
for (const t of raw) {
  const text = t.text ?? '';
  if (!text.trim() || /^\s*\[/.test(text)) continue;
  const start = t.offsets.from / 1000;
  const end = t.offsets.to / 1000;
  const glue = !/^\s/.test(text) || /^\s*[.,!?;:'"]/.test(text);
  if (glue && heard.length) {
    heard.at(-1).word += text.trim();
    heard.at(-1).end = end;
  } else heard.push({word: text.trim(), start, end});
}

// 2. script words, remembering which spoken line each belongs to
const words = [];
SCRIPT.forEach((line, li) => {
  for (const w of line.split(/\s+/)) words.push({word: w, line: li, start: null, end: null});
});

// 3. LCS alignment on normalised text
const A = words.map((w) => norm(w.word));
const B = heard.map((w) => norm(w.word));
const dp = Array.from({length: A.length + 1}, () => new Int32Array(B.length + 1));
for (let i = A.length - 1; i >= 0; i--)
  for (let j = B.length - 1; j >= 0; j--)
    dp[i][j] = A[i] === B[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
for (let i = 0, j = 0; i < A.length && j < B.length; ) {
  if (A[i] === B[j]) {
    words[i].start = heard[j].start;
    words[i].end = heard[j].end;
    i++;
    j++;
  } else if (dp[i + 1][j] >= dp[i][j + 1]) i++;
  else j++;
}
const matched = words.filter((w) => w.start !== null).length;

// 4. interpolate the unmatched runs between their matched neighbours
for (let i = 0; i < words.length; ) {
  if (words[i].start !== null) {
    i++;
    continue;
  }
  let k = i;
  while (k < words.length && words[k].start === null) k++;
  let a = i > 0 ? words[i - 1].end : 0;
  const b = k < words.length ? words[k].start : a + 0.35 * (k - i);
  // a run that opens a spoken line belongs to that line's audio, not to the
  // silence before it: anchor it just ahead of the next matched word
  if (i > 0 && words[i].line !== words[i - 1].line) a = Math.max(a, b - 0.4 * (k - i));
  const step = (b - a) / (k - i);
  for (let n = i; n < k; n++) {
    words[n].start = a + (n - i) * step;
    words[n].end = a + (n - i + 1) * step;
  }
  i = k;
}

// 5. caption lines: never across a spoken line, broken at sentence ends,
// at commas once a line has weight, and at the word cap.
const lines = [];
let cur = [];
words.forEach((w, i) => {
  cur.push(w);
  const next = words[i + 1];
  const endSentence = /[.!?:]$/.test(w.word);
  const comma = /,$/.test(w.word) && cur.length >= 3;
  const newLine = !next || next.line !== w.line;
  // at the cap, run on when a clause ends within 2 words, so lines do not
  // split "Claude / Code" or leave "it," alone at the start of the next one
  const ahead = words.slice(i + 1, i + 3);
  const endsSoon = ahead.findIndex((n) => n.line === w.line && /[.!?:,]$/.test(n.word)) > -1;
  const full = cur.length >= MAX_WORDS + (endsSoon && cur.length < MAX_WORDS + 2 ? 2 : 0);
  // the intro line (SCRIPT[0]) is shown whole, big and centred, over a still
  if (w.line === INTRO_LINE && !newLine) return;
  if (endSentence || comma || newLine || full) {
    lines.push(cur);
    cur = [];
  }
});
// fold 1-2 word fragments into the line before when it stays readable
for (let i = lines.length - 1; i > 0; i--) {
  const prev = lines[i - 1];
  if (prev[0].line === INTRO_LINE) continue;
  if (lines[i].length <= 2 && prev.length + lines[i].length <= MAX_WORDS + 2 && prev[0].line === lines[i][0].line) {
    prev.push(...lines[i]);
    lines.splice(i, 1);
  }
}

// 6. frames + balancing
const out = lines.map((l) => {
  const ws = l.map((w) => ({
    word: DISPLAY[w.word.replace(/[.,!?:]+$/, '')] ? DISPLAY[w.word.replace(/[.,!?:]+$/, '')] + (w.word.match(/[.,!?:]+$/) ?? [''])[0] : w.word,
    at: Math.round(w.start * FPS),
    end: Math.round(w.end * FPS),
  }));
  for (const w of ws) if (w.end - w.at > MAX_SPAN) w.end = w.at + MAX_SPAN;
  for (let i = 0; i < ws.length; i++) {
    if (ws[i].end - ws[i].at < MIN_SPAN) ws[i].end = ws[i].at + MIN_SPAN;
    if (ws[i + 1] && ws[i + 1].at < ws[i].end) ws[i + 1].at = ws[i].end;
  }
  return {from: ws[0].at - 3, words: ws, ...(l[0].line === INTRO_LINE ? {intro: true} : {})};
});
out.forEach((l, i) => {
  const next = out[i + 1];
  const hold = l.words.at(-1).end + 15;
  l.to = next ? Math.min(next.from, hold) : hold;
});

console.log(`${words.length} script words, ${matched} matched to whisper, ${out.length} caption lines`);
out.forEach((l) => console.log(`${(l.from / FPS).toFixed(1).padStart(6)}  ${l.words.map((w) => w.word).join(' ')}`));

const here = dirname(fileURLToPath(import.meta.url));
const outJson = process.argv[3];
if (outJson) {
  writeFileSync(outJson, JSON.stringify(out));
  console.log('wrote', outJson);
  process.exit(0);
}
writeFileSync(
  join(here, 'captions.ts'),
  `// Generated by build-captions.mjs from whisper output + the script. Do not edit, regenerate.\n` +
    `export type CapWord = {word: string; at: number; end: number};\n` +
    `export type CapLine = {from: number; to: number; words: CapWord[]; intro?: boolean};\n` +
    `export const CAPTIONS: CapLine[] = ${JSON.stringify(out)};\n`,
);
