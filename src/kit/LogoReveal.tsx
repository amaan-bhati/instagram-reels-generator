import React from 'react';
import {Easing, Img, interpolate, staticFile, useCurrentFrame} from 'remotion';

/**
 * The mark alone, then the wordmark sliding out from inside it.
 *
 * One image, not two, and no cross fade. `keploy-logo.svg` is the full 654x211
 * lockup; inside it the mark occupies x 0..185 and the wordmark group starts at
 * x 214 (read off the SVG's own group transform). So clipping the lockup at
 * x=199, midway through that gap, shows the complete mark and not one pixel of
 * a letter.
 *
 * Widening that clip to the full 654 uncovers the letters left to right, and
 * translating the element by half the still hidden width keeps whatever is
 * visible centred on the frame the whole way through. The consequence is the
 * effect that was asked for and it falls out of the geometry rather than being
 * animated separately: the mark drifts left because the box it is centred in
 * is growing to the right, and the wordmark appears to come out from behind it.
 *
 * There is no second asset to keep in sync, and nothing scales, so the mark's
 * edges stay sharp for the whole reveal.
 */
const LOCKUP_W = 654;
const LOCKUP_H = 211;
/** midway through the gap between the mark (ends 185) and the wordmark (starts 214) */
const MARK_CLIP = 199;

export const LogoReveal: React.FC<{
  /** rendered height of the lockup, in px */
  height: number;
  /** frame the mark lands */
  at?: number;
  /** frame the wordmark starts emerging */
  revealAt?: number;
  /** frames the reveal takes */
  revealFor?: number;
}> = ({height, at = 0, revealAt = 18, revealFor = 26}) => {
  const frame = useCurrentFrame();

  const fullW = (height * LOCKUP_W) / LOCKUP_H;
  const markW = (fullW * MARK_CLIP) / LOCKUP_W;

  // the mark's own arrival: scale up from 0.82 and fade, no rise
  const land = interpolate(frame, [at, at + 14], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  const t = interpolate(frame, [revealAt, revealAt + revealFor], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });

  const visibleW = markW + (fullW - markW) * t;
  const hiddenW = fullW - visibleW;

  return (
    <div
      style={{
        width: fullW,
        height,
        position: 'relative',
        opacity: land,
        transform: `scale(${0.82 + land * 0.18})`,
      }}
    >
      <div
        style={{
          width: fullW,
          height,
          // the visible slice stays centred while it grows rightward, so the
          // mark travels left by exactly half of what the wordmark uncovers
          transform: `translateX(${hiddenW / 2}px)`,
          clipPath: `inset(0 ${hiddenW}px 0 0)`,
        }}
      >
        <Img src={staticFile('keploy-logo.svg')} style={{width: fullW, height}} />
      </div>
    </div>
  );
};
