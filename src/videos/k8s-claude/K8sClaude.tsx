import React from 'react';
import {AbsoluteFill, OffthreadVideo, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {colors as C} from '../../theme';
import {sans} from '../../kit/fonts';
import {CAPTIONS} from './captions';

export const K8S_FPS = 30;
export const K8S_WIDTH = 1864;
export const K8S_HEIGHT = 1080;
/** 214.03s source */
export const K8S_FRAMES = 6421;
/** width left of the webcam bubble, bottom right of the recording */
const CAPTION_AREA = 1440;

/**
 * The demo recording with the spoken line captioned along the bottom.
 *
 * Same idea as SpokenCaption in the reels: the whole line is on screen, and
 * the word being said gets an orange pill. Every word carries the same box on
 * every frame and only the fill changes, so the line never reflows.
 *
 * The line sits on a dark plate because the footage underneath is a mix of
 * light dashboards and dark terminals, and white text has to hold on both.
 */
const Caption: React.FC = () => {
  const frame = useCurrentFrame();
  const line = CAPTIONS.find((l) => frame >= l.from && frame < l.to);
  if (!line) return null;

  const fade = interpolate(frame, [line.from, line.from + 4, line.to - 4, line.to], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    // centred in the area left of the webcam bubble (which starts at ~x 1460)
    <AbsoluteFill style={{justifyContent: 'flex-end', alignItems: 'center', paddingBottom: 48, width: CAPTION_AREA}}>
      <div
        style={{
          opacity: fade,
          maxWidth: CAPTION_AREA - 60,
          padding: '10px 18px',
          borderRadius: 14,
          background: 'rgba(12,14,18,0.78)',
          fontFamily: sans,
          fontSize: 40,
          fontWeight: 700,
          lineHeight: 1.3,
          letterSpacing: -0.5,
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
                padding: '2px 9px',
                margin: '0 1px',
                borderRadius: 8,
                background: live ? C.orange : 'transparent',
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

export const K8sClaude: React.FC = () => (
  <AbsoluteFill style={{backgroundColor: '#000'}}>
    <OffthreadVideo src={staticFile('k8s-claude/source.mp4')} />
    <Caption />
  </AbsoluteFill>
);
