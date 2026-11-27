import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {enter} from '../../../../lib/anim';
import {CapStage, CAP_STAGE} from '../../../../kit/CapStage';
import {Lens} from '../../../../kit/Camera';
import {Chip} from '../../../../kit/Chip';
import {DotRow, PipelineStep} from '../../../../kit/Pipeline';
import {Heading} from '../../../../kit/Text';
import {CAP} from '../../timelineFinal0';
import {CAP_LINES} from '../../capLinesFinal0';
import {W} from '../../wordsFinal0';

/**
 * The three CI steps that all went green.
 *
 * "Everything looked fine." is the one piece of written copy left in this beat
 * and it stays, because it is three words and it is the twist: the chips above
 * it say succeeded, passed, production, and the line underneath is what makes
 * that a setup rather than a win.
 *
 * The fills run long on purpose. An earlier cut had every bar finished by
 * frame 142 with fifty frames of nothing after it, which reads as fast
 * followed by dead air. The motion now lasts as long as the beat does.
 */
export const F1Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return (
    <AbsoluteFill>
      <CapStage words={W.hook} capSize={46} capLines={CAP_LINES.hook} gap={56}>
        <Lens duration={CAP.hook} zoom={0.02} origin="50% 40%">
          <div style={{display: 'flex', flexDirection: 'column', gap: 46}}>
            <div style={enter(frame, fps, 4)}>
              <PipelineStep
                label="build"
                startAt={10}
                fillFrames={26}
                width={CAP_STAGE.width}
                big
                detail={<Chip label="succeeded" tone="pass" size={32} />}
              />
            </div>
            <div style={enter(frame, fps, 12)}>
              <PipelineStep
                label="12 tests passed"
                startAt={42}
                fillFrames={52}
                width={CAP_STAGE.width}
                big
                detail={<DotRow n={12} startAt={44} step={4} size={21} />}
              />
            </div>
            <div style={enter(frame, fps, 20)}>
              <PipelineStep
                label="deployed"
                startAt={100}
                fillFrames={24}
                width={CAP_STAGE.width}
                big
                detail={<Chip label="production" tone="brand" size={32} />}
              />
            </div>
          </div>
        </Lens>
        <div style={enter(frame, fps, 100)}>
          <Heading size={66}>Everything looked fine.</Heading>
        </div>
      </CapStage>
    </AbsoluteFill>
  );
};
