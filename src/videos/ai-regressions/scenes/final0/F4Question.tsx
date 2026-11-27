import React from 'react';
import {AbsoluteFill} from 'remotion';
import {CapStage} from '../../../../kit/CapStage';
import {Lens} from '../../../../kit/Camera';
import {PersonaGraph} from '../../../../kit/PersonaGraph';
import {CAP_LINES} from '../../capLinesFinal0';
import {CAP} from '../../timelineFinal0';
import {W} from '../../wordsFinal0';

/**
 * "Something has to think of the missed cases to fix that."
 *
 * A new beat: this take breaks the sentence that used to run straight from the
 * problem into Keploy, so there is now a moment that states the requirement
 * before anything answers it.
 *
 * It reuses the AI graph rather than inventing a picture, and the addition is
 * the point: the five nodes AI reached stay joined to the hub, and around them
 * sit the ones it never considered, faint and unconnected. That IS "the missed
 * cases", and it sets up the next beat where the same layout fills in.
 *
 * 2.83s, so nothing else is in frame. The graph is the whole visual.
 */
export const F4Question: React.FC = () => (
  <AbsoluteFill>
    <CapStage words={W.question} capSize={48} capLines={CAP_LINES.question}>
      <Lens duration={CAP.question} zoom={0.02} origin="50% 45%">
        <PersonaGraph
          hub="ai"
          count={5}
          ghosts={22}
          ghostAt={16}
          hubAt={2}
          spokeAt={6}
          stagger={6}
          width={936}
          height={940}
          spread={1.34}
          nodeR={62}
        />
      </Lens>
    </CapStage>
  </AbsoluteFill>
);
