import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {enter} from '../../../../lib/anim';
import {CapStage} from '../../../../kit/CapStage';
import {Lens} from '../../../../kit/Camera';
import {Chip} from '../../../../kit/Chip';
import {FeatureMap, type Feature} from '../../../../kit/FeatureMap';
import {CAP_LINES} from '../../capLinesFinal0';
import {CAP} from '../../timelineFinal0';
import {W} from '../../wordsFinal0';
import {SOURCE, TILE} from './blastMap';

/**
 * "One feature added or updated by the AI, three others broke due to the blast
 * radius and regressions shipped."
 *
 * One scene again. The previous take split this across two sentences, so it
 * was two beats rendering the same map at shared geometry; this take says it
 * in one breath, so it is one scene that changes partway through.
 *
 * The shockwave is placed on the WORDS, not on a fraction of the scene. From
 * the measured onsets: "AI," ends at frame 77 and "three" starts there, so the
 * ripple leaves at 68 and the three tiles fail at 80, 90 and 100, landing
 * across "three others broke" (77 to 99). The map is therefore calm for
 * exactly as long as the line is talking about one feature.
 *
 * The gradient closing line the previous cut carried here is gone: it read
 * "regressions shipped, users found them before you", and the caption above it
 * now says "regressions shipped" out loud. The tag stays, because nothing else
 * on screen says the suite was green while this happened, and without that the
 * viewer assumes CI would have caught it.
 */
const FEATURES: Feature[] = [
  {label: 'a', state: 'ok', breaksAt: 80},
  {label: 'b', state: 'edited'},
  {label: 'c', state: 'ok', breaksAt: 90},
  {label: 'd', state: 'ok'},
  {label: 'e', state: 'ok', breaksAt: 100},
  {label: 'f', state: 'ok'},
];

export const F2Blast: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return (
    <AbsoluteFill>
      <CapStage words={W.blast} capSize={42} capLines={CAP_LINES.blast} gap={36}>
        <Lens duration={CAP.blast} zoom={0.022} origin="50% 40%">
          <FeatureMap
            features={FEATURES}
            source={SOURCE}
            rippleAt={68}
            labelMode="skeleton"
            tileW={TILE.w}
            tileH={TILE.h}
            gap={TILE.gap}
            textScale={TILE.textScale}
          />
        </Lens>
        <div style={enter(frame, fps, 116)}>
          <Chip label="its own tests passed, but few others failed" tone="orange" size={36} />
        </div>
      </CapStage>
    </AbsoluteFill>
  );
};
