import React from 'react';
import {Cam, Cursor, OUT, ShadowGlyph, SOFT, Sweep, T, geist, land, lerp, pr, seam} from './kit';
import {useF} from './kit';
import {Split} from './ProdSystem';

/**
 * S2 · Minimal effort · 6.5 s
 * The same production system and the same shadow move as S1, this time
 * triggered by one press of a "Shadow" button.
 */
export const S2_DUR = 150;

const CY = 450;
const BTN_Y = 860;
const SPLIT_AT = 84;

export const S2Replica: React.FC = () => {
  const f = useF();
  const sm = seam(f, S2_DUR);

  const btnIn = land(f, 26, 18);
  const btnOut = pr(f, 104, 124, SOFT);
  const curT = pr(f, 38, 66, SOFT);
  const curX = lerp(1380, 1000, curT);
  const curY = lerp(1060, BTN_Y + 18, curT) + Math.sin(curT * Math.PI) * -30;
  const press = Math.max(0, 1 - Math.abs(f - 72) / 5);
  const armed = pr(f, 73, 83, OUT);
  const ripple = pr(f, 73, 100, OUT);

  const creep = 1 + pr(f, 0, S2_DUR, SOFT) * 0.02;

  return (
    <Cam s={sm.s * creep} blur={sm.blur} o={sm.o}>
      <Split f={f} buildAt={0} splitAt={SPLIT_AT} cy={CY} />

      {/* Shadow button */}
      <div
        style={{
          position: 'absolute',
          left: 960 - 120,
          top: BTN_Y - 34 + btnOut * 24,
          width: 240,
          height: 68,
          borderRadius: 999,
          transform: `scale(${Math.min(1.05, btnIn) * (1 - press * 0.05)})`,
          opacity: Math.min(1, btnIn) * (1 - btnOut),
          background: armed > 0 ? `linear-gradient(135deg, #FBC94A 0%, #F98A2B 45%, ${T.orange} 100%)` : T.white,
          border: armed > 0 ? '1px solid rgba(217,83,15,0.4)' : `1px solid ${T.edge}`,
          boxShadow: armed > 0 ? `${T.shGlow}, inset 0 1px 0 rgba(255,255,255,0.5)` : `${T.shRaised}, ${T.hl}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 12,
          fontFamily: geist,
          fontWeight: 600,
          fontSize: 26,
          letterSpacing: '-0.01em',
          color: armed > 0.5 ? '#fff' : T.ink,
          overflow: 'hidden',
        }}
      >
        <ShadowGlyph size={24} color={armed > 0.5 ? '#fff' : T.s600} />
        Shadow
        <Sweep t={pr(f, 77, 97)} radius={999} />
      </div>
      {ripple > 0 && ripple < 1 ? (
        <div
          style={{
            position: 'absolute',
            left: 960 - 120 - 36 * ripple,
            top: BTN_Y - 34 - 36 * ripple,
            width: 240 + 72 * ripple,
            height: 68 + 72 * ripple,
            borderRadius: 999,
            border: `2px solid rgba(247,107,28,${0.5 * (1 - ripple)})`,
          }}
        />
      ) : null}
      <Cursor x={curX} y={curY} press={press} o={pr(f, 36, 44) * (1 - pr(f, 92, 106))} />
    </Cam>
  );
};
