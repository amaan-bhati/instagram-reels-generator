import React from 'react';
import {AbsoluteFill} from 'remotion';
import {CapStage} from '../../../../kit/CapStage';
import {Lens} from '../../../../kit/Camera';
import {PersonaGraph} from '../../../../kit/PersonaGraph';
import {CAP} from '../../timelineCaptions';
import {W} from '../../words';

/**
 * "Something has to think of the missed cases to fix that, so Keploy studies,
 * learns, and understands your app."
 *
 * One sentence in the recording, so one scene. Earlier cuts split this across
 * two beats: a question ("So how do you stop that?") answered by a
 * requirement, then Keploy arriving. The voiceover asks and answers in a
 * single breath, and the note was that the written question did not match what
 * was being said. The caption now is what is being said.
 *
 * Nothing but the graph underneath it. This beat used to carry a heading, a
 * two line description AND a chip, on top of thirty six nodes landing, which
 * is far more than six and a half seconds can hold. The density IS the
 * argument here: five nodes in the previous beat, thirty six in this one, same
 * component. It does not need a sentence explaining it.
 */
export const Z5KeployUsers: React.FC = () => (
  <AbsoluteFill>
    <CapStage words={W.keployUsers} capSize={38}>
      <Lens duration={CAP.keployUsers} zoom={0.018} origin="50% 48%">
        <PersonaGraph
          hub="keploy"
          count={36}
          hubAt={14}
          spokeAt={26}
          stagger={2}
          width={936}
          height={960}
        />
      </Lens>
    </CapStage>
  </AbsoluteFill>
);
