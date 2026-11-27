import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {driftX, pushIn} from '../lib/anim';

/**
 * DESIGN §0.5: the camera is always moving subtly.
 * Wrap every scene body in this. Never render a static frame.
 */
export const Camera: React.FC<{
  duration: number;
  zoom?: number;
  pan?: number;
  origin?: string;
  children: React.ReactNode;
}> = ({duration, zoom = 0.03, pan = 0, origin = '50% 46%', children}) => {
  const frame = useCurrentFrame();
  const scale = pushIn(frame, duration, zoom);
  const x = pan ? driftX(frame, duration, pan) : 0;
  return (
    <AbsoluteFill
      style={{transform: `scale(${scale}) translateX(${x}px)`, transformOrigin: origin}}
    >
      {children}
    </AbsoluteFill>
  );
};

/**
 * The same push-in, applied in flow instead of over the whole frame.
 *
 * `Camera` is an AbsoluteFill, so anything it wraps includes the caption, and
 * scaling the caption is the one thing this layout cannot do: the caption sits
 * where the heading used to and has to be nailed down. `Lens` scales only the
 * content it is given, which keeps DESIGN 0.5's "never render a static frame"
 * while leaving the top band untouched.
 */
export const Lens: React.FC<{
  duration: number;
  zoom?: number;
  origin?: string;
  children: React.ReactNode;
}> = ({duration, zoom = 0.022, origin = '50% 38%', children}) => {
  const frame = useCurrentFrame();
  const scale = pushIn(frame, duration, zoom);
  return <div style={{transform: `scale(${scale})`, transformOrigin: origin}}>{children}</div>;
};
