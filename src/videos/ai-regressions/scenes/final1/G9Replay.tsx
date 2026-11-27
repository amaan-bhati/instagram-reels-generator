import React from 'react';
import {AbsoluteFill} from 'remotion';
import {CapStage} from '../../../../kit/CapStage';
import {Lens} from '../../../../kit/Camera';
import {DepFlow} from '../../../../kit/DepFlow';
import {CAP} from '../../timelineFinal1';
import {CAP_LINES} from '../../capLinesFinal1';
import {W} from '../../wordsFinal1';
import {REPLAY_DEPS} from './deps';

/**
 * "Then replays every test against what it recorded."
 *
 * Three and a bit seconds, so nothing here but the diagram. The dependency
 * cards are dashed, read `mocked` and `0ms`, and sit inside the dashed orange
 * sandbox: individually dashed cards said each one is faked, and the box says
 * they are one thing Keploy owns and answers from. That is what makes the
 * traffic visibly go into the sandbox rather than out to the real Stripe.
 *
 * The hub label is "REPLAYING". It read "REPLAYING EVERY ONE", which claimed
 * more than the picture shows and was longer than the beat can carry.
 */
export const G9Replay: React.FC = () => (
  <AbsoluteFill>
    <CapStage words={W.replay} capSize={50} capLines={CAP_LINES.replay}>
      <Lens duration={CAP.replay} zoom={0.018} origin="50% 42%">
        <DepFlow
          cards="tall"
          logos
          phase="replay"
          hubAt={2}
          hubLabel="REPLAYING"
          app="Your app"
          dependencies={REPLAY_DEPS}
          flowAt={6}
        />
      </Lens>
    </CapStage>
  </AbsoluteFill>
);
