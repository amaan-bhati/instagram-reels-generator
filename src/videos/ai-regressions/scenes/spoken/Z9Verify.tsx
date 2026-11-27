import React from 'react';
import {AbsoluteFill} from 'remotion';
import {CapStage, CAP_STAGE} from '../../../../kit/CapStage';
import {Lens} from '../../../../kit/Camera';
import {TestRunStack, type RunItem} from '../../../../kit/TestRunStack';
import {CAP} from '../../timelineCaptions';
import {W} from '../../words';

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
 * PINNED. The rows return null until they arrive, so the block genuinely grows
 * as it fills and centring would walk it up the screen for five seconds.
 */
const RUN: RunItem[] = [
  {at: 8, result: 'pass', w: 0.72},
  {at: 15, result: 'pass', w: 0.54},
  {at: 22, result: 'fail', w: 0.83},
  {at: 29, result: 'pass', w: 0.46},
  {at: 36, result: 'pass', w: 0.66},
  {at: 43, result: 'fail', w: 0.58},
  {at: 50, result: 'pass', w: 0.78},
  {at: 57, result: 'fail', w: 0.5},
  {at: 64, result: 'pass', w: 0.62},
  {at: 71, result: 'pass', w: 0.74},
  {at: 78, result: 'fail', w: 0.68},
];

const ROW_H = 68;
const ROW_GAP = 12;
const DEPTH = 4;
const TOTAL = RUN.length * ROW_H + (RUN.length - 1) * ROW_GAP + DEPTH * 9;

export const Z9Verify: React.FC = () => (
  <AbsoluteFill>
    <CapStage
      words={W.verify}
      capSize={44}
      pin
      pinAt={Math.round((CAP_STAGE.height - TOTAL) / 2)}
    >
      <Lens duration={CAP.verify} zoom={0.014} origin="50% 30%">
        <div style={{height: TOTAL}}>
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
