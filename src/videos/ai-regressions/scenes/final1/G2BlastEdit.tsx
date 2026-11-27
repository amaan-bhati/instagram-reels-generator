import React from 'react';
import {AbsoluteFill} from 'remotion';
import {CapStage} from '../../../../kit/CapStage';
import {Lens} from '../../../../kit/Camera';
import {FeatureMap} from '../../../../kit/FeatureMap';
import {CAP} from '../../timelineFinal1';
import {CAP_LINES} from '../../capLinesFinal1';
import {W} from '../../wordsFinal1';
import {CALM, SOURCE, TILE} from './blastMap';

/**
 * "One feature added or updated by the AI."
 *
 * Three seconds, one idea, and nothing on screen but the map with a single
 * tile marked. No chips, no caption line, no count: the next beat is the one
 * with something to say, and arriving there with the map already read is what
 * makes it land.
 *
 * `rippleAt` is past the end of the scene so no wave draws here.
 */
export const G2BlastEdit: React.FC = () => (
  <AbsoluteFill>
    <CapStage words={W.blastEdit} capSize={50} capLines={CAP_LINES.blastEdit}>
      <Lens duration={CAP.blastEdit} zoom={0.02} origin="50% 50%">
        <FeatureMap
          features={CALM}
          source={SOURCE}
          rippleAt={9999}
          labelMode="skeleton"
          tileW={TILE.w}
          tileH={TILE.h}
          gap={TILE.gap}
          textScale={TILE.textScale}
        />
      </Lens>
    </CapStage>
  </AbsoluteFill>
);
