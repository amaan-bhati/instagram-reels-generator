import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {enter} from '../../../../lib/anim';
import {CapStage, CAP_STAGE} from '../../../../kit/CapStage';
import {Lens} from '../../../../kit/Camera';
import {CardStack, TestCaseCard} from '../../../../kit/TestCaseCard';
import {sans} from '../../../../kit/fonts';
import {colors as C, grad, radius} from '../../../../theme';
import {CAP} from '../../timelineFinal1';
import {CAP_LINES} from '../../capLinesFinal1';
import {W} from '../../wordsFinal1';

type M = 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';

/**
 * "Then Keploy segregates it all into unique test suites, covering tests and
 * the edge cases as well."
 *
 * One column, not two. Normal and edge side by side read as two separate lists
 * of things; they are one suite, and the edge half is the part that normally
 * does not get written. Stacking them says that, and the pile under the second
 * label is visibly deeper than the one above it.
 *
 * The "Keploy GENERATING" pill that used to sit between the heading and the
 * cards is gone. It was a third thing to look at in a beat that already has
 * two labels and six cards, and the caption now names Keploy out loud anyway.
 */
/*
 * Bar widths are sized to the 936px card, not to the 430px card these numbers
 * were written for. At the old widths every card had a third of its width
 * empty on the right, which made six full bleed cards look like six
 * half finished ones.
 */
const NORMAL: {method: M; at: number; bars: number[]}[] = [
  {method: 'POST', at: 24, bars: [700, 428]},
  {method: 'GET', at: 36, bars: [612, 344]},
];
const EDGE: {method: M; at: number; bars: number[]}[] = [
  {method: 'PUT', at: 70, bars: [744, 486]},
  {method: 'DELETE', at: 84, bars: [576, 452]},
  {method: 'GET', at: 98, bars: [772, 376]},
  {method: 'PATCH', at: 112, bars: [660, 520]},
];

const SectionLabel: React.FC<{label: string; note?: string; brand?: boolean; at: number}> = ({
  label,
  note,
  brand,
  at,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return (
    <div
      style={{
        ...enter(frame, fps, at, 12),
        display: 'flex',
        alignItems: 'center',
        gap: 16,
        marginBottom: 4,
      }}
    >
      <span
        style={{
          fontFamily: sans,
          fontSize: 32,
          fontWeight: 700,
          letterSpacing: 1,
          // the LIGHT brand ramp with dark text. The deep ramp read as brown
          // on a pill; this measures 8.18:1 and 5.56:1 across its stops.
          color: brand ? C.onBrandLight : C.textDim,
          background: brand ? grad.brandLight : grad.neutral,
          border: `1.5px solid ${brand ? 'rgba(232,89,14,0.55)' : C.codeStroke}`,
          borderRadius: radius.pill,
          padding: '14px 26px',
          opacity: brand ? 1 : 0.8,
        }}
      >
        {label}
      </span>
      {note ? (
        <span style={{fontFamily: sans, fontSize: 34, fontWeight: 600, color: C.exposed}}>
          {note}
        </span>
      ) : null}
    </div>
  );
};

const CW = CAP_STAGE.width;

export const G8Generate: React.FC = () => (
  <AbsoluteFill>
    <CapStage words={W.generate} capSize={46} capLines={CAP_LINES.generate}>
      <Lens duration={CAP.generate} zoom={0.016} origin="50% 42%">
        <div style={{width: CW, display: 'flex', flexDirection: 'column', gap: 18}}>
          <SectionLabel label="NORMAL CASES" at={14} />
          {NORMAL.map((c, i) => (
            <TestCaseCard key={`n${i}`} method={c.method} at={c.at} bars={c.bars} width={CW} muted big />
          ))}

          <div style={{height: 16}} />

          <SectionLabel label="EDGE CASES" note="AI wrote none of these" brand at={58} />
          {EDGE.map((c, i) =>
            i === EDGE.length - 1 ? (
              <CardStack key={`e${i}`} depth={3} at={c.at} width={CW} cardHeight={100}>
                <TestCaseCard method={c.method} at={c.at} bars={c.bars} width={CW} big />
              </CardStack>
            ) : (
              <TestCaseCard key={`e${i}`} method={c.method} at={c.at} bars={c.bars} width={CW} big />
            ),
          )}
        </div>
      </Lens>
    </CapStage>
  </AbsoluteFill>
);
