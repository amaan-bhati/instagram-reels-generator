import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {CAP_LINES} from '../../capLinesFinal1';
import {CapStage} from '../../../../kit/CapStage';
import {Lens} from '../../../../kit/Camera';
import {DepFlow} from '../../../../kit/DepFlow';
import {CAP} from '../../timelineFinal1';
import {W} from '../../wordsFinal1';
import {RECORD_DEPS} from './deps';

/**
 * "Keploy then safely observes your app and everything your app calls to turn
 * them into test cases."
 *
 * Two phases, and the order is the whole point. For the first two seconds the
 * app calls its own dependencies with no Keploy anywhere; then Keploy lands
 * ON those exact paths. An earlier version opened with Keploy already in the
 * middle and a reviewer read it as Keploy turning into Postgres. You now watch
 * it interpose, which removes the ambiguity at the source.
 *
 * Back on a spoken caption. This take records the rewritten line, naming the
 * app's live traffic and the network calls it made, so the words on screen are
 * the words being said and the highlight tracks them again.
 *
 * The chip that used to sit under this is gone. The hub says RECORDING and the
 * dots are moving; a line of text saying "every call in and out, captured" was
 * narrating a picture that already showed it.
 */
const HUB_AT = 60;

export const G7Record: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      <CapStage words={W.record} capSize={42} capLines={CAP_LINES.record}>
        <Lens duration={CAP.record} zoom={0.016} origin="50% 42%">
          <DepFlow
            cards="tall"
            logos
            phase={frame >= HUB_AT ? 'record' : 'direct'}
            hubAt={HUB_AT}
            app="Your app"
            dependencies={RECORD_DEPS}
            flowAt={8}
          />
        </Lens>
      </CapStage>
    </AbsoluteFill>
  );
};
