import React from 'react';
import {AbsoluteFill} from 'remotion';
import {CapStage, CAP_STAGE} from '../../../../kit/CapStage';
import {Lens} from '../../../../kit/Camera';
import {FailureBanner} from '../../../../kit/TestRunStack';
import {WritingList, type WrittenRow} from '../../../../kit/WritingList';
import {CAP} from '../../timelineFinal0';
import {CAP_LINES} from '../../capLinesFinal0';
import {W} from '../../wordsFinal0';

/**
 * The claim and the proof of it, in one frame.
 *
 * The heading is gone. What used to be "Your app is going to break in
 * production if you're writing the tests with AI." as static type is now the
 * spoken line itself, lighting word by word as the voice says it. Same
 * sentence, one thing to read instead of two.
 *
 * Top aligned, so the rows start directly under the caption and stay put as
 * they land. Nothing here needs a measured height any more.
 */
/*
 * 120 frames in this take against 162, so the rows land on a 7 frame step
 * rather than 9 and the banner arrives at 74. The banner is the payload of the
 * beat and a spring takes about 20 frames to settle, so it has to be up well
 * before the cut rather than still arriving at it.
 */
const ROWS: WrittenRow[] = [
  {at: 12, w: 0.68},
  {at: 19, w: 0.52},
  {at: 26, w: 0.79},
  {at: 33, w: 0.44},
  {at: 40, w: 0.63},
  {at: 47, w: 0.74},
  {at: 54, w: 0.57},
];

const ROW_H = 108;
const GAP = 22;
const H_LIST = ROWS.length * ROW_H + (ROWS.length - 1) * GAP; // 628
const H_BANNER = 130;

export const F0Intro: React.FC = () => (
  <AbsoluteFill>
    <CapStage
      words={W.intro}
      capSize={46} capLines={CAP_LINES.intro}
      gap={38}
    >
      <Lens duration={CAP.intro} zoom={0.016} origin="50% 20%">
        <div style={{width: CAP_STAGE.width, height: H_LIST}}>
          <WritingList rows={ROWS} width={CAP_STAGE.width} rowHeight={ROW_H} gap={GAP} />
        </div>
      </Lens>
      <div style={{height: H_BANNER}}>
        <FailureBanner
          label="N number of features broke in production"
          at={74}
          width={CAP_STAGE.width}
        />
      </div>
    </CapStage>
  </AbsoluteFill>
);
