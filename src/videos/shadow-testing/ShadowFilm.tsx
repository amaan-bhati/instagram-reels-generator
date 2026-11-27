import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile} from 'remotion';
import {Captions} from './Captions';
import {Backdrop, Warp} from './kit';
import {S1Promise, S1_DUR} from './S1Promise';
import {S2Replica, S2_DUR} from './S2Replica';
import {S3Effort, S3_DUR} from './S3Effort';
import {S4Record, S4_DUR} from './S4Record';
import {S5Scale, S5_DUR} from './S5Scale';
import {S6ShiftLeft, S6_DUR} from './S6ShiftLeft';
import {S7Cta, S7_DUR} from './S7Cta';

/** Shadow testing ad film, 16:9, silent animation pass (captions and voice come later). */
const SCENES: {C: React.FC; d: number; keys: [number, number][]}[] = [
  // holds squeezed hardest; the shadow pull-out and the fold stay closest to 1x
  {C: S1Promise, d: S1_DUR, keys: [[0, 0], [40, 28], [62, 38], [112, 72], [136, 84], [172, 106], [214, 132], [240, 150], [290, 182], [S1_DUR, 186]]},
  {C: S2Replica, d: S2_DUR, keys: [[0, 0], [30, 16], [72, 46], [134, 94], [S2_DUR, 107]]},
  {C: S3Effort, d: S3_DUR, keys: [[0, 0], [S3_DUR, S3_DUR]]},
  {C: S4Record, d: S4_DUR, keys: [[0, 0], [34, 88], [76, 118], [104, 138], [150, 166], [S4_DUR, 339]]},
  {C: S5Scale, d: S5_DUR, keys: [[0, 0], [S5_DUR, 138]]},
  {C: S6ShiftLeft, d: S6_DUR, keys: [[0, 0], [S6_DUR, S6_DUR]]},
  {C: S7Cta, d: S7_DUR, keys: [[0, 0], [S7_DUR, S7_DUR]]},
];
/** film length of each scene */
const FILM_D = SCENES.map((s) => s.keys[s.keys.length - 1][1]);
const TAIL = 12;

export const SHADOW_STARTS = FILM_D.reduce<number[]>((acc, d, i) => [...acc, i === 0 ? 0 : acc[i - 1] + FILM_D[i - 1]], []);
export const SHADOW_FRAMES = SHADOW_STARTS[SCENES.length - 1] + FILM_D[SCENES.length - 1];

export const ShadowFilm: React.FC = () => (
  <AbsoluteFill>
    <Backdrop />
    {SCENES.map(({C, keys}, i) => (
      <Sequence key={i} from={SHADOW_STARTS[i]} durationInFrames={i === SCENES.length - 1 ? FILM_D[i] : FILM_D[i] + TAIL}>
        <Warp keys={keys}>
          <C />
        </Warp>
      </Sequence>
    ))}
  </AbsoluteFill>
);

/** The final cut: same picture, the voice, and spoken captions in the bottom band. */
export const ShadowFinal: React.FC = () => (
  <AbsoluteFill>
    <ShadowFilm />
    <Captions />
    <Audio src={staticFile('shadow/vo.wav')} />
  </AbsoluteFill>
);
