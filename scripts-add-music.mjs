/**
 * Lays a background bed under a finished cut.
 *
 * Three things have to be true at once, and only the first is obvious:
 *
 *   1. the music is trimmed to an exact window of the source track
 *   2. it is quiet enough that the voice stays the thing you listen to
 *   3. it gets out of the way DURING speech, not just overall
 *
 * (3) is the one a flat volume cut cannot do. Turned down far enough to never
 * compete, a bed is inaudible in the pauses, which is where it was supposed to
 * do its work; left loud enough to hear in the pauses, it fights the voice.
 * So the bed is sidechained to the voice: it ducks while words are being said
 * and comes back between them. That is how this is done on anything with a
 * voiceover, and it is why the bed can sit higher than a flat mix would allow.
 *
 * Trimming is sample accurate. `atrim` is used rather than `-ss` before `-i`,
 * which seeks to the nearest keyframe and would land the window somewhere near
 * the asked-for second rather than on it.
 *
 *   node scripts-add-music.mjs <video.mp4> <music.mp3> --start 39 --out <out.mp4>
 *
 *   --start   seconds into the music to begin. Default 0.
 *   --gain    linear gain on the bed before ducking. Default 0.2, which is the
 *             "10 down to 2" ask, about -14 dB.
 *   --duck    amount the bed drops under speech, in dB. Default 9. 0 disables
 *             ducking and leaves a flat bed.
 *   --fade-in   fade up on the bed, seconds. Default 1.5.
 *   --fade-out  fade down at the end, seconds. Default 2.5.
 *   --even      level out the bed over time, so a quiet passage in the source
 *               does not disappear under the voice. Off by default.
 */
import {execFileSync, spawnSync} from 'child_process';
import {existsSync} from 'fs';

const args = process.argv.slice(2);
const opt = (n, d) => {
  const i = args.indexOf(`--${n}`);
  return i === -1 ? d : args[i + 1];
};
const positional = args.filter((a, i) => !a.startsWith('--') && !args[i - 1]?.startsWith('--'));
const [video, music] = positional;
const out = opt('out', null);
const start = Number(opt('start', '0'));
const gain = Number(opt('gain', '0.2'));
const duckDb = Number(opt('duck', '9'));
const fadeIn = Number(opt('fade-in', '1.5'));
const fadeOut = Number(opt('fade-out', '2.5'));

if (!video || !music || !out) {
  console.error('usage: node scripts-add-music.mjs <video.mp4> <music.mp3> --start <sec> --out <out.mp4>');
  process.exit(1);
}
for (const f of [video, music]) {
  if (!existsSync(f)) {
    console.error(`missing file: ${f}`);
    process.exit(1);
  }
}

/**
 * Duration, with a fallback that matters.
 *
 * A stream written by Remotion carries no per-stream duration tag, so
 * `stream=duration` comes back as N/A and parses to NaN. Unchecked that NaN
 * flows straight into the atrim expression and ffmpeg fails on a message about
 * option parsing, which says nothing about where the bad number came from. So
 * fall back to the container duration and refuse anything that is still not a
 * number.
 */
const probe = (f, stream) => {
  const read = (args) =>
    execFileSync('ffprobe', ['-v', 'error', ...args, '-of', 'csv=p=0', f])
      .toString()
      .trim()
      .split('\n')
      .map(Number)
      .find((n) => Number.isFinite(n) && n > 0);

  const fromStream = read(['-select_streams', stream, '-show_entries', 'stream=duration']);
  const fromFormat = read(['-show_entries', 'format=duration']);
  const d = fromStream ?? fromFormat;
  if (!Number.isFinite(d)) {
    console.error(`could not read a duration from ${f}`);
    process.exit(1);
  }
  return d;
};

const vidDur = probe(video, 'v:0');
const musDur = probe(music, 'a:0');
const end = start + vidDur;

console.log(`  video   ${vidDur.toFixed(2)}s  ${video}`);
console.log(`  music   ${musDur.toFixed(2)}s  ${music}`);
console.log(`  window  ${start.toFixed(2)}s to ${end.toFixed(2)}s  (${vidDur.toFixed(2)}s of bed)`);

if (start + vidDur > musDur + 0.05) {
  console.error(
    `\n  the requested window runs past the end of the music.\n` +
      `  need ${end.toFixed(2)}s, the track is ${musDur.toFixed(2)}s.\n` +
      `  pick a --start at or below ${(musDur - vidDur).toFixed(2)}.`,
  );
  process.exit(1);
}

/*
 * `apad` then `atrim` a second time: if the chosen window lands a hair short of
 * the video (rounding on a VBR mp3), the bed is padded with silence rather than
 * letting amix end the whole track early.
 */
/*
 * `--even` exists because a bed is judged by its quietest moment, not its
 * average. A track with a build, a breakdown or a quiet intro inside the chosen
 * window will vanish under the voice there while measuring fine overall: this
 * one sits 17.5 dB below its own window average for the first three seconds,
 * which is exactly where a viewer decides whether there is music at all.
 *
 * dynaudnorm evens the bed out over a moving window before the gain is applied,
 * so the quiet passage comes up to meet the rest instead of the whole bed being
 * pushed up to compensate for it (which would make the loud passages fight the
 * voice).
 */
const even = args.includes('--even');
const bed =
  `[1:a]atrim=start=${start}:end=${end},asetpts=PTS-STARTPTS,` +
  (even ? `dynaudnorm=f=200:g=11:p=0.9:m=12:s=6,` : '') +
  `volume=${gain},` +
  `afade=t=in:st=0:d=${fadeIn},afade=t=out:st=${Math.max(0, vidDur - fadeOut)}:d=${fadeOut},` +
  `apad,atrim=duration=${vidDur},asetpts=PTS-STARTPTS[bed]`;

const ratio = duckDb > 0 ? Math.max(1.5, duckDb / 2) : 1;
const chain =
  duckDb > 0
    ? [
        `[0:a]asplit=2[voice][key]`,
        bed,
        // the voice is the key: the bed drops whenever there is speech in it
        `[bed][key]sidechaincompress=threshold=0.02:ratio=${ratio}:attack=5:release=350:makeup=1[ducked]`,
        `[voice][ducked]amix=inputs=2:duration=first:normalize=0[mix]`,
      ].join(';')
    : [bed, `[0:a][bed]amix=inputs=2:duration=first:normalize=0[mix]`].join(';');

const run = (a) => {
  const r = spawnSync('ffmpeg', a, {encoding: 'utf8'});
  if (r.status !== 0) {
    console.error((r.stdout ?? '') + (r.stderr ?? ''));
    process.exit(1);
  }
  return (r.stdout ?? '') + (r.stderr ?? '');
};

run([
  '-y', '-v', 'error',
  '-i', video,
  '-i', music,
  '-filter_complex', chain,
  '-map', '0:v', '-map', '[mix]',
  '-c:v', 'copy',
  '-c:a', 'aac', '-b:a', '192k',
  '-movflags', '+faststart',
  out,
]);

/*
 * Report the separation rather than asserting it sounds right. The number that
 * matters is how far the bed sits under the voice: around 18 to 25 dB is a bed
 * you feel and do not listen to.
 */
const meanOf = (file, extra = []) => {
  const o = run(['-v', 'info', '-i', file, ...extra, '-af', 'volumedetect', '-f', 'null', '-']);
  const m = o.split('\n').find((l) => l.includes('mean_volume'));
  if (!m) {
    console.error('volumedetect produced nothing; refusing to report a level');
    process.exit(1);
  }
  return Number(m.trim().split(' ').slice(-2)[0]);
};

// the bed on its own, through the same gain and trim, so the comparison is real
run([
  '-y', '-v', 'error',
  '-i', music,
  '-filter_complex', bed.replace('[1:a]', '[0:a]'),
  '-map', '[bed]',
  '-f', 'wav', '/tmp/_bed_check.wav',
]);

const voiceLvl = meanOf(video, ['-map', '0:a']);
const bedLvl = meanOf('/tmp/_bed_check.wav');
const outLvl = meanOf(out, ['-map', '0:a']);
const outPeak = Number(
  run(['-v', 'info', '-i', out, '-map', '0:a', '-af', 'volumedetect', '-f', 'null', '-'])
    .split('\n')
    .find((l) => l.includes('max_volume'))
    .trim()
    .split(' ')
    .slice(-2)[0],
);

console.log(`\n  voice          ${voiceLvl.toFixed(1)} dB mean`);
console.log(`  bed (trimmed)  ${bedLvl.toFixed(1)} dB mean   gain ${gain} (${(20 * Math.log10(gain)).toFixed(1)} dB)`);
console.log(`  separation     ${(voiceLvl - bedLvl).toFixed(1)} dB below the voice`);
console.log(`  ducking        ${duckDb > 0 ? `${duckDb} dB under speech (ratio ${ratio.toFixed(1)})` : 'off'}`);
console.log(`  output         ${outLvl.toFixed(1)} dB mean, ${outPeak.toFixed(1)} dB peak${outPeak > -0.5 ? '   CLIPPING' : ''}`);
console.log(`\n  wrote ${out}`);
