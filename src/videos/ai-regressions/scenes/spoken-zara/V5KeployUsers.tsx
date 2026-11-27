import React from 'react';
import {AbsoluteFill} from 'remotion';
import {CapStage} from '../../../../kit/CapStage';
import {Heading} from '../../../../kit/Text';
import {Lens} from '../../../../kit/Camera';
import {PersonaGraph} from '../../../../kit/PersonaGraph';
import {CAP} from '../../timelineZara';
import {W} from '../../wordsZara';

/**
 * "Something has to think of the missed cases to fix that, so Keploy studies,
 * learns, and understands your app."
 *
 * WRITTEN HEADING, not the spoken caption, and this beat and the record beat
 * are the only two like it.
 *
 * The requested copy is "Keploy learns and understands your app's traffic."
 * The recording says "Something has to think of the missed cases to fix that,
 * so Keploy studies, learns, and understands your app." Those are different
 * sentences, so there is no word in the recording for most of this line to
 * light on. Rather than run a highlight against words the voice never says,
 * the line is set as plain type in the caption slot.
 *
 * Re-recording this line restores the highlight, and the paste-ready script is
 * in scripts/SCRIPT-NEXT-RECORD.md.
 *
 * 40px and one line: at 42 it measures 935px against a 936px column, and
 * seven words cannot break into two rows without leaving three on the second,
 * which is the orphan the line-break floor exists to prevent.
 *
 * Nothing but the graph underneath it. This beat used to carry a heading, a
 * two line description AND a chip, on top of thirty six nodes landing, which
 * is far more than six and a half seconds can hold. The density IS the
 * argument here: five nodes in the previous beat, thirty six in this one, same
 * component. It does not need a sentence explaining it.
 */
export const V5KeployUsers: React.FC = () => (
  <AbsoluteFill>
    <CapStage
      words={W.keployUsers}
      heading={<Heading size={40}>Keploy learns and understands your app&rsquo;s traffic.</Heading>}
      headingSize={40}
    >
      <Lens duration={CAP.keployUsers} zoom={0.018} origin="50% 48%">
        <PersonaGraph
          hub="keploy"
          count={36}
          hubAt={14}
          spokeAt={26}
          stagger={2}
          width={936}
          height={1096}
        />
      </Lens>
    </CapStage>
  </AbsoluteFill>
);
