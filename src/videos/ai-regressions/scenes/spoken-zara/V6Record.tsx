import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {CapStage} from '../../../../kit/CapStage';
import {Heading} from '../../../../kit/Text';
import {Lens} from '../../../../kit/Camera';
import {DepFlow} from '../../../../kit/DepFlow';
import {CAP} from '../../timelineZara';
import {W} from '../../wordsZara';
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
 * WRITTEN HEADING, not the spoken caption, for the same reason as the Keploy
 * graph beat: the requested copy names the app's live traffic and its network
 * calls, and the recording says "your app and everything your app calls". Too
 * different to highlight honestly, so it is set as plain type. Re-recording
 * restores the highlight; see scripts/SCRIPT-NEXT-RECORD.md.
 *
 * Broken 5/6/6 words across three rows at 44px, which measures 789/672/566
 * inside the 936px column. No row under four words.
 *
 * The chip that used to sit under this is gone. The hub says RECORDING and the
 * dots are moving; a line of text saying "every call in and out, captured" was
 * narrating a picture that already showed it.
 */
const HUB_AT = 50;

export const V6Record: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      <CapStage
        words={W.record}
        heading={
          <Heading size={44}>
            Keploy safely observes your application
            <br />
            live traffic and its network calls
            <br />
            to turn them into test cases.
          </Heading>
        }
        headingSize={44}
      >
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
