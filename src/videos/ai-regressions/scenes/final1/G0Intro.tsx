import React from 'react';
import {AbsoluteFill} from 'remotion';
import {CapStage, CAP_STAGE} from '../../../../kit/CapStage';
import {Lens} from '../../../../kit/Camera';
import {WritingList} from '../../../../kit/WritingList';
import {CAP_LINES} from '../../capLinesFinal1';
import {CAP} from '../../timelineFinal1';
import {W} from '../../wordsFinal1';
import {GAP, LIST_H, ROW_H, WRITTEN_FIRST} from './writingList';

/**
 * "Your app is going to break in production."
 *
 * The AI is writing the tests, and that is ALL this beat shows. The failure
 * banner used to be here and it was the wrong place for it: the line is the
 * claim, not yet the evidence, and putting "N number of features broke in
 * production" under it answered the question before the reel had asked it.
 *
 * The banner now lands on the next beat, once the list has finished writing,
 * which is the moment it actually means something.
 *
 * The list is deliberately unfinished at the cut: four of seven rows down and
 * the cursor still moving. It carries on in the next scene from exactly there.
 */
export const G0Intro: React.FC = () => (
  <AbsoluteFill>
    <CapStage words={W.intro} capSize={50} capLines={CAP_LINES.intro}>
      <Lens duration={CAP.intro} zoom={0.018} origin="50% 30%">
        {/* full height reserved, so the rows still to come do not move these */}
        <div style={{width: CAP_STAGE.width, height: LIST_H}}>
          <WritingList
            rows={WRITTEN_FIRST}
            width={CAP_STAGE.width}
            rowHeight={ROW_H}
            gap={GAP}
          />
        </div>
      </Lens>
    </CapStage>
  </AbsoluteFill>
);
