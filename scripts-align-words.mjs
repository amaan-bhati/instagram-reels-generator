/**
 * Turns whisper.cpp word-level output into caption data and a scene timeline.
 *
 * Both come from the same source, which is the point. Earlier cuts derived
 * scene lengths from silencedetect and would have had to guess word positions
 * inside each line by syllable weight. On a seventeen word line that drifts by
 * a few hundred milliseconds mid sentence, which is exactly where a
 * word-by-word highlight is most obviously wrong.
 *
 * Here every word has a measured onset, so the scene boundaries and the
 * highlight timing cannot disagree with each other or with the audio.
 *
 *   whisper-cli -m <model> -f vo.wav -ml 1 -oj -of vo
 *   node scripts-align-words.mjs .models/vo.json --fps 30 --out-timeline <ts> --out-words <json>
 */
import {readFileSync, writeFileSync} from 'fs';

const src = process.argv[2];
const opt = (n, d) => {
  const i = process.argv.indexOf(`--${n}`);
  return i > -1 ? process.argv[i + 1] : d;
};
const fps = Number(opt('fps', '30'));
const outTimeline = opt('out-timeline', null);
const outWords = opt('out-words', null);
const names = opt('names', '').split(',').map((s) => s.trim()).filter(Boolean);
const tail = Number(opt('tail', '0.3'));

const raw = JSON.parse(readFileSync(src, 'utf8')).transcription ?? [];

/**
 * whisper emits punctuation and stray quote marks as their own tokens. They
 * belong to the word before them: a highlight box around a lone full stop
 * looks like a bug, and it steals a beat from the word it follows.
 *
 * The same is true of the tail of a contraction or a possessive. base.en
 * splits "app's" into "app" + "'s" and "you're" into "you" + "'re", which
 * renders as "app 's" with a gap and two separate highlights. Anything shaped
 * like an apostrophe followed by letters is a suffix, never a word, so it
 * glues back the same way punctuation does. That is general: it covers 's, 're,
 * 've, 'll, 'd, 'm and 't without naming any of them.
 */
const words = [];
for (const t of raw) {
  const text = (t.text ?? '').trim();
  if (!text) continue;
  const start = t.offsets.from / 1000;
  const end = t.offsets.to / 1000;
  const isPunct = /^[.,!?;:'"’“”)\]]+$/.test(text);
  const isSuffix = /^['’][a-z]{1,3}$/i.test(text);
  if ((isPunct || isSuffix) && words.length) {
    // glue to the previous word, and let it keep the punctuation's end time
    const prev = words[words.length - 1];
    prev.word += text.replace(/["“”]/g, '');
    prev.end = end;
    continue;
  }
  if (/^["“”(\[]+$/.test(text)) continue; // opening quote, drop it
  words.push({word: text.replace(/["“”]/g, ''), start, end});
}

/**
 * Correct the transcription without losing the timing.
 *
 * base.en hears "Keploy" as "Kepler" and splits a few words across tokens.
 * The captions have to read correctly, so merges join consecutive tokens and
 * keep the first one's start with the last one's end: the corrected word then
 * still lights at the moment it actually begins being spoken.
 */
const fixPath = opt('fix', null);
if (fixPath) {
  const fx = JSON.parse(readFileSync(fixPath, 'utf8'));
  for (const [seq, into] of fx.merge ?? []) {
    for (let i = 0; i <= words.length - seq.length; i++) {
      const hit = seq.every((t, k) => words[i + k].word.replace(/[.,!?]$/, '') === t);
      if (!hit) continue;
      const last = words[i + seq.length - 1];
      const trailing = (last.word.match(/[.,!?]+$/) ?? [''])[0];
      words.splice(i, seq.length, {word: into + trailing, start: words[i].start, end: last.end});
    }
  }
  for (const w of words) {
    const bare = w.word.replace(/[.,!?]+$/, '');
    const trailing = (w.word.match(/[.,!?]+$/) ?? [''])[0];
    if (fx.substitute?.[bare]) w.word = fx.substitute[bare] + trailing;
    else if (fx.substitute?.[w.word]) w.word = fx.substitute[w.word];
  }
}

/**
 * Give short words back the time the word before them took.
 *
 * base.en systematically over-runs a stressed word and squeezes the unstressed
 * function word after it. In this recording 12 of 150 words ended up under 4
 * frames and four of them landed on a single frame, against a median of 10:
 * "them" held 19 frames and left "into" exactly one, so that highlight would
 * flash for 33ms and effectively never appear.
 *
 * The fix borrows, it does not invent. A word under MIN_SPAN takes frames from
 * its neighbour, and only from a neighbour that has more than MIN_SPAN to
 * spare, so the total is conserved and no word is pushed below the floor. It
 * borrows backwards first, since the previous word is the one that took the
 * time; forwards is the fallback for the first word of a line, which cannot
 * reach back across a scene boundary.
 *
 * This moves only WHEN A HIGHLIGHT SWITCHES. Line onsets, and therefore the
 * scene cuts derived from them, are untouched.
 */
const MIN_SPAN = 5;
/**
 * No word is still being spoken after 24 frames (800ms).
 *
 * whisper hands the trailing pause to the last word of a line, which in this
 * take gave "AI." a 52 frame span: the word takes about 15 and the other 37
 * are silence. Left alone the highlight sits stuck on one word for 1.7s, which
 * reads as the caption having frozen. Capping the span lets the highlight
 * RELEASE when the word actually finishes, so the line rests fully read
 * through the pause, which is what the pause should look like.
 */
const MAX_SPAN = 24;
const balance = (line) => {
  // release over-long spans first, so the borrowing below sees honest numbers
  for (const w of line) {
    if (w.end - w.at > MAX_SPAN) w.end = w.at + MAX_SPAN;
  }
  for (let i = 0; i < line.length; i++) {
    const span = () => line[i].end - line[i].at;
    if (span() >= MIN_SPAN) continue;

    // backwards: the previous word in the SAME line
    if (i > 0) {
      const prev = line[i - 1];
      const spare = prev.end - prev.at - MIN_SPAN;
      const give = Math.min(MIN_SPAN - span(), Math.max(0, spare));
      if (give > 0) {
        line[i].at -= give;
        prev.end = line[i].at;
      }
    }
    if (span() >= MIN_SPAN) continue;

    // forwards, for the first word of a line
    if (i < line.length - 1) {
      const next = line[i + 1];
      const spare = next.end - next.at - MIN_SPAN;
      const give = Math.min(MIN_SPAN - span(), Math.max(0, spare));
      if (give > 0) {
        next.at += give;
        line[i].end = next.at;
      }
    }
  }
  return line;
};

// a line ends at a word whose text finishes a sentence
const lines = [];
let cur = [];
for (const w of words) {
  cur.push(w);
  if (/[.!?]$/.test(w.word)) {
    lines.push(cur);
    cur = [];
  }
}
if (cur.length) lines.push(cur);

const total = Number(opt('duration', '0')) || words[words.length - 1].end;

console.log(`  ${words.length} words, ${lines.length} lines\n`);
lines.forEach((l, i) => {
  const a = l[0].start;
  const b = l[l.length - 1].end;
  const text = l.map((w) => w.word).join(' ');
  console.log(
    `  ${String(i + 1).padStart(2)}  ${a.toFixed(2).padStart(6)}..${b.toFixed(2).padEnd(6)}  ${String(l.length).padStart(2)}w  ${text.slice(0, 62)}${text.length > 62 ? '...' : ''}`,
  );
});

// Scene boundaries: floor of each line's first word onset, so a cut always
// precedes the line it introduces. Same rule as the silence based pass.
const bounds = [0];
for (let i = 1; i < lines.length; i++) bounds.push(Math.floor(lines[i][0].start * fps));
bounds.push(Math.ceil((total + tail) * fps));

const scenes = lines.map((l, i) => ({
  name: names[i] ?? `scene${i + 1}`,
  frames: bounds[i + 1] - bounds[i],
  startFrame: bounds[i],
  // word times relative to the START OF THE SCENE, which is what a Sequence sees,
  // then balanced so no highlight is too brief to see
  /*
   * `end` is clamped to the scene length. The next boundary is FLOORED so the
   * cut precedes its line, while a word end is ROUNDED, so the last word of a
   * line can round to one frame past the scene. Clamping changes nothing on
   * screen (a scene of N frames renders 0..N-1, and the word is lit for every
   * frame below `end` either way) and it keeps the emitted data honest.
   */
  words: balance(
    l.map((w) => ({
      word: w.word,
      at: Math.round(w.start * fps) - bounds[i],
      end: Math.min(Math.round(w.end * fps) - bounds[i], bounds[i + 1] - bounds[i]),
    })),
  ),
}));

let bad = 0;
scenes.forEach((s, i) => {
  const first = lines[i][0].start;
  if (first < bounds[i] / fps - 1e-9) {
    console.error(`  BOUNDARY ${s.name}: line starts ${first.toFixed(3)} before scene ${(bounds[i] / fps).toFixed(3)}`);
    bad++;
  }
});
if (bad) process.exit(1);

const totalFrames = scenes.reduce((a, s) => a + s.frames, 0);
console.log(`\n  scene durations, ${fps}fps`);
for (const s of scenes) {
  console.log(`    ${s.name.padEnd(14)} ${String(s.frames).padStart(4)}f  ${(s.frames / fps).toFixed(2)}s  ${String(s.words.length).padStart(2)} words`);
}
console.log(`    ${'TOTAL'.padEnd(14)} ${String(totalFrames).padStart(4)}f  ${(totalFrames / fps).toFixed(2)}s`);

if (outWords) {
  writeFileSync(outWords, JSON.stringify({fps, scenes}, null, 2) + '\n');
  console.log(`\n  wrote ${outWords}`);
}
if (outTimeline) {
  const body = scenes
    .map((s) => `  ${s.name}: ${s.frames},${' '.repeat(Math.max(1, 14 - s.name.length))}// ${(s.frames / fps).toFixed(2)}s`)
    .join('\n');
  writeFileSync(
    outTimeline,
    `/**\n * Scene durations and caption word timings, both measured from the recording.\n *\n * Generated by scripts-align-words.mjs from whisper.cpp word level output.\n * Do not edit. Regenerate when the voiceover changes.\n */\nexport const CAP = {\n${body}\n} as const;\n\nexport const TOTAL_CAP = Object.values(CAP).reduce((a, b) => a + b, 0); // ${totalFrames} = ${(totalFrames / fps).toFixed(2)}s\n`,
  );
  console.log(`  wrote ${outTimeline}`);
}
