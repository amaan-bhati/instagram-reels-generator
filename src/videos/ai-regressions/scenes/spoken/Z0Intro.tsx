import React from 'react';
import {AbsoluteFill} from 'remotion';
import {CapStage, CAP_STAGE} from '../../../../kit/CapStage';
import {Lens} from '../../../../kit/Camera';
import {FailureBanner} from '../../../../kit/TestRunStack';
import {WritingList, type WrittenRow} from '../../../../kit/WritingList';
import {CAP} from '../../timelineCaptions';
import {W} from '../../words';

/**
 * The claim and the proof of it, in one frame.
 *
 * The heading is gone. What used to be "Your app is going to break in
 * production if you're writing the tests with AI." as static type is now the
 * spoken line itself, lighting word by word as the voice says it. Same
 * sentence, one thing to read instead of two.
 *
 * PINNED, not centred. Rows arrive one at a time and the banner lands at the
 * end, so centring grew the block in both directions and walked everything up
 * the screen for four seconds. `pinAt` puts the block where centring would
 * have finished, without moving to get there.
 */
const ROWS: WrittenRow[] = [
  {at: 16, w: 0.68},
  {at: 25, w: 0.52},
  {at: 34, w: 0.79},
  {at: 43, w: 0.44},
  {at: 52, w: 0.63},
  {at: 61, w: 0.74},
  {at: 70, w: 0.57},
];

const ROW_H = 76;
const GAP = 16;
const H_LIST = ROWS.length * ROW_H + (ROWS.length - 1) * GAP; // 628
const H_BANNER = 104;
/** final measured height, so the pin lands where centring would have ended */
const TOTAL = H_LIST + 34 + H_BANNER; // 766

export const Z0Intro: React.FC = () => (
  <AbsoluteFill>
    <CapStage
      words={W.intro}
      capSize={42}
      pin
      pinAt={Math.round((CAP_STAGE.height - TOTAL) / 2)}
      gap={34}
    >
      <Lens duration={CAP.intro} zoom={0.016} origin="50% 20%">
        <div style={{width: CAP_STAGE.width, height: H_LIST}}>
          <WritingList rows={ROWS} width={CAP_STAGE.width} rowHeight={ROW_H} gap={GAP} />
        </div>
      </Lens>
      <div style={{height: H_BANNER}}>
        <FailureBanner
          label="N number of features broke in production"
          at={92}
          width={CAP_STAGE.width}
        />
      </div>
    </CapStage>
  </AbsoluteFill>
);
