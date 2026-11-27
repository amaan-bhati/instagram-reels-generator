import React from 'react';
import {AbsoluteFill, Audio, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {sans} from '../../kit/fonts';
import {CAPTIONS, type CapLine} from './captions';
import INTRO from './intro.json';
import {IntroMotionV3} from './IntroMotionV3';

export const K8S_VO5_FPS = 30;
export const K8S_VO5_WIDTH = 1920;
export const K8S_VO5_HEIGHT = 1048;
/** opening still + the 91.1s screen recording, from intro.json */
export const K8S_VO5_FRAMES = INTRO.totalFrames;
const INTRO_FRAMES = INTRO.introFrames;

/** dark outline around white text, so it holds on light dashboards too */
const STROKE = [
  '-1.5px -1.5px 0 rgba(0,0,0,0.85)',
  '1.5px -1.5px 0 rgba(0,0,0,0.85)',
  '-1.5px 1.5px 0 rgba(0,0,0,0.85)',
  '1.5px 1.5px 0 rgba(0,0,0,0.85)',
  '0 2px 6px rgba(0,0,0,0.5)',
].join(', ');

/**
 * The spoken line captioned along the bottom of the demo.
 *
 * The whole line is on screen while it is spoken and the current word flips
 * to a white pill with dark text. Every word keeps the same box on every frame
 * and only the fill changes, so lighting a word never reflows the line.
 */
const Caption: React.FC<{captions: CapLine[]}> = ({captions}) => {
  const frame = useCurrentFrame();
  // the intro draws its own caption; bottom captions start once the recording does
  if (frame < INTRO_FRAMES) return null;
  const line = captions.find((l) => !l.intro && frame >= l.from && frame < l.to);
  if (!line) return null;

  const fade = interpolate(frame, [line.from, line.from + 4, line.to - 4, line.to], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{justifyContent: 'flex-end', alignItems: 'center', paddingBottom: 40}}>
      <div
        style={{
          opacity: fade,
          maxWidth: 1500,
          padding: '8px 14px',
          borderRadius: 12,
          background: 'rgba(0,0,0,0.45)',
          fontFamily: sans,
          fontSize: 32,
          fontWeight: 700,
          lineHeight: 1.35,
          letterSpacing: -0.3,
          textAlign: 'center',
          color: '#FFFFFF',
        }}
      >
        {line.words.map((w, i) => {
          const live = frame >= w.at && frame < w.end;
          return (
            <span
              key={i}
              style={{
                display: 'inline-block',
                padding: '1px 8px',
                margin: '0 1px',
                borderRadius: 7,
                background: live ? '#FFFFFF' : 'transparent',
                color: live ? '#0B0B0F' : '#FFFFFF',
                textShadow: live ? 'none' : STROKE,
                whiteSpace: 'nowrap',
              }}
            >
              {w.word}
            </span>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

/**
 * The opening line, over a still of the first frame.
 *
 * The recording opens on code, which says nothing about what the video is.
 * So the first line plays over a still of that frame, blurred from the bottom
 * up so the big centred caption owns the screen, and the recording starts
 * from its first frame once the line ends.
 */
export type K8sVO5Props = {
  /** staticFile path of the mixed voice-over + music */
  audio: string;
  /** captions built from that voice-over by build-captions-v5.mjs */
  captions: CapLine[];
};

export const K8S_VO5_DEFAULTS: K8sVO5Props = {audio: 'k8s-claude-vo/voiceover-v2.wav', captions: CAPTIONS};

/** v5: the v4 cut with the voice-over and captions passed in, one render per voice */
export const K8sClaudeVO5: React.FC<K8sVO5Props> = ({audio, captions}) => (
  <AbsoluteFill style={{backgroundColor: '#000'}}>
    <Sequence durationInFrames={INTRO_FRAMES}>
      <IntroMotionV3 durationInFrames={INTRO_FRAMES} captions={captions} />
    </Sequence>
    <Sequence from={INTRO_FRAMES}>
      <OffthreadVideo src={staticFile('k8s-claude-vo/screen.mp4')} muted />
    </Sequence>
    <Caption captions={captions} />
    <Audio src={staticFile(audio)} />
  </AbsoluteFill>
);
