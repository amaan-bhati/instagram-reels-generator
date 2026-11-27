import React from 'react';
import {AbsoluteFill} from 'remotion';
import {CapStage, CAP_STAGE} from '../../../../kit/CapStage';
import {Lens} from '../../../../kit/Camera';
import {TestRunStack, type RunItem} from '../../../../kit/TestRunStack';
import {CAP} from '../../timelineZara';
import {CAP_LINES} from '../../capLinesZara';
import {W} from '../../wordsZara';

/**
 * "Keploy will figure out passes and failures together, so nothing slips
 * through."
 *
 * Eleven rows and four failures, because five rows with one failure read as a
 * tidy demo and a real run is messier than that. The pile underneath says
 * these eleven are the top of it, with no number on it: a count here would be
 * a statistic nobody measured.
 *
 * The chip that read "every test and every edge case, checked and verified"
 * is gone. It restated the caption, which now says it out loud.
 *
 * Top aligned, so the rows fill in downward from just under the caption and
 * the block never walks up the screen as it grows.
 */
/*
 * Eleven rows on a 6 frame cadence, not the 7 the longer take used. This beat
 * is 121 frames against 146, and a row does not finish saying anything until
 * RESOLVE_AFTER (20 frames) past its arrival: at 7 frames the last verdict
 * landed with 3 frames of the scene left, which is not long enough to register
 * as a result. At 6 it lands with 23.
 */
const RUN: RunItem[] = [
  {at: 6, result: 'pass', w: 0.72},
  {at: 12, result: 'pass', w: 0.54},
  {at: 18, result: 'fail', w: 0.83},
  {at: 24, result: 'pass', w: 0.46},
  {at: 30, result: 'pass', w: 0.66},
  {at: 36, result: 'fail', w: 0.58},
  {at: 42, result: 'pass', w: 0.78},
  {at: 48, result: 'fail', w: 0.5},
  {at: 54, result: 'pass', w: 0.62},
  {at: 60, result: 'pass', w: 0.74},
  {at: 66, result: 'fail', w: 0.68},
];

const ROW_H = 84;
const ROW_GAP = 13;
const DEPTH = 4;

export const V9Verify: React.FC = () => (
  <AbsoluteFill>
    <CapStage
      words={W.verify}
      capSize={48} capLines={CAP_LINES.verify}
    >
      <Lens duration={CAP.verify} zoom={0.014} origin="50% 30%">
        <div>
          <TestRunStack
            items={RUN}
            depth={DEPTH}
            width={CAP_STAGE.width}
            rowHeight={ROW_H}
            rowGap={ROW_GAP}
          />
        </div>
      </Lens>
    </CapStage>
  </AbsoluteFill>
);
