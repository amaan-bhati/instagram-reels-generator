import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {enter} from '../../../../lib/anim';
import {CapStage} from '../../../../kit/CapStage';
import {Lens} from '../../../../kit/Camera';
import {Chip} from '../../../../kit/Chip';
import {PersonaGraph} from '../../../../kit/PersonaGraph';
import {CAP} from '../../timelineFinal1';
import {CAP_LINES} from '../../capLinesFinal1';
import {W} from '../../wordsFinal1';

/**
 * "While writing the tests, AI could only imagine few test cases and handful
 * of people using it."
 *
 * Five nodes, because five is what you can infer from a file you just wrote.
 * `spread` and `nodeR` are set here rather than left at the defaults: five
 * nodes at the default radius sat in the middle third of the box with a lot of
 * white around them, which read as a small picture rather than as a sparse one.
 * Sparse is the point, small is not.
 * The tag is the ceiling on that: the artefact AI produced, not the system it
 * lives in. "Only what the code it wrote implied" used to sit under the graph
 * saying the same thing a second time, and it is gone.
 */
export const G4AiUsers: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return (
    <AbsoluteFill>
      <CapStage words={W.aiUsers} capSize={46} capLines={CAP_LINES.aiUsers} gap={26}>
        <Lens duration={CAP.aiUsers} zoom={0.024} origin="50% 45%">
          <PersonaGraph
            hub="ai"
            count={5}
            hubAt={10}
            spokeAt={36}
            stagger={14}
            width={936}
            height={900}
            spread={1.34}
            nodeR={64}
          />
        </Lens>
        <div style={enter(frame, fps, 140)}>
          <Chip label="AI guessed the scenarios from its own code only" tone="orange" size={36} />
        </div>
      </CapStage>
    </AbsoluteFill>
  );
};
