import React from 'react';
import {AbsoluteFill} from 'remotion';
import {CAP_LINES} from '../../capLinesFinal1';
import {CapStage} from '../../../../kit/CapStage';
import {Lens} from '../../../../kit/Camera';
import {PersonaGraph} from '../../../../kit/PersonaGraph';
import {CAP} from '../../timelineFinal1';
import {W} from '../../wordsFinal1';

/**
 * "Something has to think of the missed cases to fix that, so Keploy studies,
 * learns, and understands your app."
 *
 * Back on a spoken caption, because this take records the rewritten line:
 * "So Keploy learns and understands your app's traffic." The previous take
 * said something else here, so the copy had to be set as static type with no
 * highlight; now the words on screen are the words being said and the
 * highlight tracks them again.
 *
 * 2.67s, so the graph has to land fast: thirty six spokes on a 1 frame stagger
 * from frame 8, all in by frame 55 of 80.
 *
 * Nothing but the graph underneath it. This beat used to carry a heading, a
 * two line description AND a chip, on top of thirty six nodes landing, which
 * is far more than six and a half seconds can hold. The density IS the
 * argument here: five nodes in the previous beat, thirty six in this one, same
 * component. It does not need a sentence explaining it.
 */
export const G6KeployUsers: React.FC = () => (
  <AbsoluteFill>
    <CapStage words={W.keployUsers} capSize={50} capLines={CAP_LINES.keployUsers}>
      <Lens duration={CAP.keployUsers} zoom={0.018} origin="50% 48%">
        <PersonaGraph
          hub="keploy"
          count={36}
          hubAt={2}
          spokeAt={10}
          stagger={1.6}
          width={936}
          height={1040}
        />
      </Lens>
    </CapStage>
  </AbsoluteFill>
);
