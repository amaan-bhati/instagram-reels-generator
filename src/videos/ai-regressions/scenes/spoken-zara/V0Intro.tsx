import React from 'react';
import {AbsoluteFill} from 'remotion';
import {CapStage, CAP_STAGE} from '../../../../kit/CapStage';
import {Lens} from '../../../../kit/Camera';
import {FailureBanner} from '../../../../kit/TestRunStack';
import {WritingList, type WrittenRow} from '../../../../kit/WritingList';
import {CAP} from '../../timelineZara';
import {CAP_LINES} from '../../capLinesZara';
import {W} from '../../wordsZara';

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
const ROWS: WrittenRow[] = [
  {at: 16, w: 0.68},
  {at: 25, w: 0.52},
  {at: 34, w: 0.79},
  {at: 43, w: 0.44},
  {at: 52, w: 0.63},
  {at: 61, w: 0.74},
  {at: 70, w: 0.57},
];

const ROW_H = 108;
const GAP = 22;
const H_LIST = ROWS.length * ROW_H + (ROWS.length - 1) * GAP; // 628
const H_BANNER = 130;

export const V0Intro: React.FC = () => (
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
          at={92}
          width={CAP_STAGE.width}
        />
      </div>
    </CapStage>
  </AbsoluteFill>
);
