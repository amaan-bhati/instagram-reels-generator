import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {enter} from '../../../../lib/anim';
import {CapStage} from '../../../../kit/CapStage';
import {Lens} from '../../../../kit/Camera';
import {Chip} from '../../../../kit/Chip';
import {FeatureMap} from '../../../../kit/FeatureMap';
import {CAP} from '../../timelineFinal1';
import {CAP_LINES} from '../../capLinesFinal1';
import {W} from '../../wordsFinal1';
import {BREAKING, SOURCE, TILE} from './blastMap';

/**
 * "Three others broke due to the blast radius and regressions shipped."
 *
 * Same map, continuing. No entrance animation on it, so the cut from the
 * previous beat shows the wave starting rather than the map arriving.
 *
 * Two pieces of copy survive the cut, and both were asked for by name:
 *
 *   the tag, because without it the viewer assumes CI would have caught this
 *   and the reel loses its problem. Three chips used to say this in pieces
 *   ("1 endpoint changed", "3 broken elsewhere", "its own tests still
 *   passed"); one tag says it as a sentence, and the map is already showing
 *   the counts.
 *
 * The gradient line this beat used to carry is gone. It read "regressions
 * shipped, users found them before you", and the caption above it now ends on
 * "regressions shipped" out loud, so the line was saying it twice.
 *
 * Both wrappers render on every frame and animate with transform and opacity
 * only, so neither can shift the map above them when it arrives.
 *
 * They land at 48 and 62 rather than 56 and 72: this beat is 100 frames in
 * this take against 115, and the closing line needs to be fully up before the
 * cut rather than still springing into place as it happens.
 */
export const G3BlastBreak: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return (
    <AbsoluteFill>
      <CapStage words={W.blastBreak} capSize={48} capLines={CAP_LINES.blastBreak} gap={36}>
        <Lens duration={CAP.blastBreak} zoom={0.022} origin="50% 40%">
          <FeatureMap
            features={BREAKING}
            source={SOURCE}
            rippleAt={6}
            labelMode="skeleton"
            tileW={TILE.w}
            tileH={TILE.h}
            gap={TILE.gap}
            textScale={TILE.textScale}
          />
        </Lens>
        <div style={enter(frame, fps, 56)}>
          <Chip label="its own tests passed, but few others failed" tone="orange" size={36} />
        </div>
      </CapStage>
    </AbsoluteFill>
  );
};
