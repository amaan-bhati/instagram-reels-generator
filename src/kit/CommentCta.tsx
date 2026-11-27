import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {canvas, colors as C} from '../theme';
import {sans} from './fonts';

/**
 * The call to action: comment "keploy" for free credits.
 *
 * Deliberately quiet. It runs under everything for the whole reel, so it has to
 * be legible without ever competing with the beat on screen: small, one line,
 * centred, and the only emphasis is the word the viewer has to type.
 *
 * Both colours clear WCAG AA at this size, which matters because it is small
 * body text rather than a headline: colors.textDim measures 4.76:1 on the page
 * and the brand stop used for "keploy" measures 4.85:1. `colors.orangeDeep`
 * would have been the obvious pick for the accent and is 3.58:1, fine for a
 * shape and short of the floor for text this size.
 *
 * Sits below `canvas.stageFloor`, in the band the layout already keeps clear,
 * so it cannot collide with a diagram no matter how tall that beat is.
 */
export const CTA_TEXT_Y = 1704;

export const CommentCta: React.FC<{
  /** frame it fades up */
  at?: number;
  /** frame it fades out again. Omit to hold to the end. */
  hideFrom?: number;
  y?: number;
  size?: number;
  /** centre it on the frame at this y instead of pinning a top edge */
  centred?: boolean;
}> = ({at = 10, hideFrom, y = CTA_TEXT_Y, size = 27, centred = false}) => {
  const frame = useCurrentFrame();

  const up = interpolate(frame, [at, at + 14], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const down =
    hideFrom === undefined
      ? 1
      : interpolate(frame, [hideFrom - 10, hideFrom], [1, 0], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });

  return (
    <div
      style={{
        position: 'absolute',
        top: y,
        left: canvas.gutter,
        right: canvas.gutter,
        textAlign: 'center',
        fontFamily: sans,
        fontSize: size,
        fontWeight: 500,
        letterSpacing: 0.1,
        color: C.textDim,
        opacity: up * down,
        transform: centred ? 'translateY(-50%)' : undefined,
      }}
    >
      comment{' '}
      <span style={{fontWeight: 700, color: C.ctaAccent}}>&ldquo;keploy&rdquo;</span> for free
      credits
    </div>
  );
};
