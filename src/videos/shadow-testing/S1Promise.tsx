import React from 'react';
import {AbsoluteFill} from 'remotion';
import {AGENTS, AgentTile, Cam, Check, EXPO, OUT, Skel, SOFT, T, card, curveAt, curveD, hcurve, land, lerp, pr, seam} from './kit';
import {useF} from './kit';
import {ShadowCardFace, SHADOW_X, Split} from './ProdSystem';

/**
 * S1 · Promise · 10.3 s
 * Production (users, app, real dependencies) is running. A grey, lifeless copy
 * is pulled out of it: the shadow. The shadow folds into a small card, the
 * camera drops to an editor that agents are writing into, and the card widens
 * into a band that sweeps the code top to bottom. One line is caught.
 */
export const S1_DUR = 298;

const CY = 480;
const BUILD_AT = 0;
const SPLIT_AT = 62;
const FOLD_AT = 136;

/* editor content: indent and coloured segments per line */
const SYN = {kw: '#A9C1F5', str: '#ABDDBF', fn: '#CDBEF8', id: '#D5DCE5', dim: '#E4E9EF'};
const LINES: {ind: number; seg: [number, string][]; agent: number}[] = [
  {ind: 0, seg: [[70, SYN.kw], [150, SYN.fn], [90, SYN.id]], agent: 0},
  {ind: 1, seg: [[60, SYN.kw], [110, SYN.id], [190, SYN.str]], agent: 0},
  {ind: 1, seg: [[90, SYN.id], [70, SYN.fn], [130, SYN.id]], agent: 1},
  {ind: 2, seg: [[50, SYN.kw], [220, SYN.str]], agent: 1},
  {ind: 2, seg: [[120, SYN.id], [80, SYN.fn]], agent: 2},
  {ind: 1, seg: [[40, SYN.dim]], agent: 2},
  {ind: 0, seg: [[70, SYN.kw], [170, SYN.fn], [70, SYN.id]], agent: 3},
  {ind: 1, seg: [[100, SYN.id], [60, SYN.kw], [160, SYN.str]], agent: 3},
  {ind: 1, seg: [[80, SYN.fn], [140, SYN.id], [60, SYN.kw]], agent: 4},
  {ind: 2, seg: [[60, SYN.kw], [200, SYN.str]], agent: 4},
  {ind: 1, seg: [[110, SYN.id], [90, SYN.fn]], agent: 5},
  {ind: 0, seg: [[40, SYN.dim]], agent: 5},
];
const CAUGHT = 8;

const ED = {x: 520, y: 196, w: 880, h: 650};
const LINE0 = ED.y + 96;
const LH = 42;
const DOCK_Y = ED.y + 62;
const SCAN_END_Y = ED.y + ED.h - 22;

/* agents scattered on both sides, each wired to the editor by a curve */
const AG_POS: {x: number; y: number; tx: number; ty: number; order: number}[] = [
  {x: 250, y: 318, tx: ED.x, ty: 340, order: 0}, // claude
  {x: 392, y: 512, tx: ED.x, ty: 512, order: 2}, // openai
  {x: 238, y: 716, tx: ED.x, ty: 690, order: 4}, // cursor
  {x: 1676, y: 306, tx: ED.x + ED.w, ty: 340, order: 1}, // copilot
  {x: 1532, y: 520, tx: ED.x + ED.w, ty: 512, order: 3}, // windsurf
  {x: 1690, y: 720, tx: ED.x + ED.w, ty: 690, order: 5}, // gemini
];
const AG_AT = 194;

// the band
const DROP_A = 172;
const DROP_B = 214;
const WIDEN_A = 204;
const WIDEN_B = 240;
const SCAN_A = 240;
const SCAN_B = 290;

/** the frame at which the band's eased path first reaches y */
const passFrame = (y: number) => {
  for (let t = SCAN_A; t <= SCAN_B; t++) {
    if (lerp(DOCK_Y, SCAN_END_Y, pr(t, SCAN_A, SCAN_B, SOFT)) >= y) return t;
  }
  return SCAN_B;
};

export const S1Promise: React.FC = () => {
  const f = useF();
  const sm = seam(f, S1_DUR);

  /* camera drop to the editor */
  const drop = pr(f, DROP_A, DROP_B, SOFT);
  const worldY = lerp(0, -1100, drop);
  const edIn = pr(f, DROP_A + 6, DROP_B + 4, EXPO);

  /* the small shadow card, then the band */
  const cardIn = pr(f, FOLD_AT + 10, FOLD_AT + 36, EXPO);
  const move = pr(f, DROP_A, DROP_B + 4, SOFT);
  const widen = pr(f, WIDEN_A, WIDEN_B, SOFT);
  const scanT = pr(f, SCAN_A, SCAN_B, SOFT);
  const cardX = lerp(SHADOW_X, ED.x + ED.w / 2, move);
  const cardY = f < SCAN_A ? lerp(CY, DOCK_Y, move) : lerp(DOCK_Y, SCAN_END_Y, scanT);
  const bandW = lerp(300, ED.w + 40, widen);
  const bandH = lerp(84, 64, widen);
  const bandR = lerp(22, 16, widen);
  const bandO = cardIn * (1 - pr(f, SCAN_B, SCAN_B + 10, SOFT));

  const creep = 1 + pr(f, 0, S1_DUR, SOFT) * 0.02;

  return (
    <Cam s={sm.s * creep} blur={sm.blur} o={sm.o}>
      <AbsoluteFill style={{transform: `translateY(${worldY}px)`}}>
        <Split f={f} buildAt={BUILD_AT} splitAt={SPLIT_AT} cy={CY} fold={{at: FOLD_AT}} />

        {/* ---------- the editor, one screen below ---------- */}
        <div style={{position: 'absolute', left: 0, top: 1100, width: 1920, height: 1080}}>
          {/* agent wires */}
          <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1920} height={1080}>
            {AG_POS.map((p, i) => {
              const at = AG_AT + p.order * 6;
              const left = p.tx <= ED.x;
              const c = hcurve({x: p.x + (left ? 44 : -44), y: p.y}, {x: p.tx, y: p.ty});
              const draw = pr(f, at + 8, at + 26, OUT);
              const per = 30;
              const live = pr(f, at + 24, at + 30);
              return (
                <g key={i}>
                  <path d={curveD(c)} fill="none" stroke={T.s300} strokeWidth={1.8} pathLength={1} strokeDasharray={`${draw} 1`} />
                  {[0, 1].map((k) => {
                    const q = curveAt(c, ((f + i * 5 + k * 15) % per) / per);
                    return <circle key={k} cx={q.x} cy={q.y} r={4.5} fill={AGENTS[i].color} opacity={0.85 * live} />;
                  })}
                  <circle cx={p.tx} cy={p.ty} r={5} fill={T.white} stroke={T.s300} strokeWidth={1.6} opacity={draw > 0.98 ? 1 : 0} />
                </g>
              );
            })}
          </svg>
          {AG_POS.map((p, i) => {
            const at = AG_AT + p.order * 6;
            const a = land(f, at, 20);
            const o = pr(f, at, at + 10);
            const blur = lerp(8, 0, pr(f, at, at + 14, OUT));
            const firstLine = LINES.findIndex((l) => l.agent === i);
            const tWrite = 214 + firstLine * 3;
            const act = Math.max(0, 1 - Math.abs(f - tWrite - 6) / 10);
            const bob = Math.sin((f + i * 17) / 22) * 4;
            return (
              <div key={i} style={{position: 'absolute', left: 0, top: (1 - Math.min(1, a)) * 18 + bob, filter: blur > 0.1 ? `blur(${blur}px)` : undefined}}>
                <AgentTile name={AGENTS[i].name} color={AGENTS[i].color} x={p.x} y={p.y} size={88} s={lerp(0.55, 1, Math.min(1.06, a))} o={o} active={act} />
              </div>
            );
          })}

          {/* editor */}
          <div
            style={{
              ...card({left: ED.x, top: ED.y, width: ED.w, height: ED.h, borderRadius: 26, overflow: 'hidden'}),
              opacity: edIn,
              transform: `translateY(${(1 - edIn) * 50}px)`,
            }}
          >
            <div style={{height: 56, borderBottom: `1px solid ${T.s200}`, display: 'flex', alignItems: 'center', gap: 9, padding: '0 22px', background: T.s50}}>
              {[0, 1, 2].map((k) => (
                <div key={k} style={{width: 12, height: 12, borderRadius: 12, background: T.s300}} />
              ))}
              <div style={{marginLeft: 22, display: 'flex', gap: 10}}>
                <div style={{padding: '8px 14px', background: T.white, border: `1px solid ${T.s200}`, borderRadius: 10, display: 'flex', gap: 8}}>
                  <Skel w={70} h={9} />
                </div>
                <div style={{padding: '8px 14px', display: 'flex'}}>
                  <Skel w={60} h={9} c={T.s100} />
                </div>
              </div>
            </div>
          </div>
          {/* lines */}
          {LINES.map((l, i) => {
            const t0 = 214 + i * 3;
            const grow = pr(f, t0, t0 + 10, OUT);
            const y = LINE0 + i * LH;
            const passAt = passFrame(y);
            const passed = f >= passAt + 1;
            const bead = land(f, passAt + 1, 12);
            const caught = i === CAUGHT && passed;
            const total = l.seg.reduce((a, s) => a + s[0] + 10, 0);
            return (
              <div key={i} style={{position: 'absolute', left: ED.x, top: y - 16, width: ED.w, height: 32, opacity: edIn}}>
                {caught ? <div style={{position: 'absolute', left: 8, right: 8, top: -4, bottom: -4, borderRadius: 10, background: T.uncTint, opacity: pr(f, passAt, passAt + 8)}} /> : null}
                <div style={{position: 'absolute', left: 26, top: 11, width: 22, height: 10, borderRadius: 5, background: T.s100}} />
                <div style={{position: 'absolute', left: 64, top: 12, width: 8, height: 8, borderRadius: 8, background: AGENTS[l.agent].color, opacity: 0.55 * grow}} />
                <div style={{position: 'absolute', left: 92 + l.ind * 44, top: 9, display: 'flex', gap: 10, width: total * grow, overflow: 'hidden'}}>
                  {l.seg.map((s, k) => (
                    <Skel key={k} w={s[0]} h={14} c={caught ? '#F4B4B8' : s[1]} />
                  ))}
                </div>
                {passed ? (
                  <div style={{position: 'absolute', right: 30, top: 3}}>
                    <Check size={26} s={Math.min(1.1, bead)} tone={i === CAUGHT ? 'fail' : 'pass'} />
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>
      </AbsoluteFill>

      {/* the shadow card, then the scan band (screen space) */}
      {f >= FOLD_AT + 10 ? (
        <div
          style={{
            position: 'absolute',
            left: cardX - bandW / 2,
            top: cardY - bandH / 2,
            width: bandW,
            height: bandH,
            borderRadius: bandR,
            opacity: bandO,
            transform: `scale(${lerp(1.5, 1, cardIn)})`,
            overflow: 'hidden',
          }}
        >
          {/* card material, fading into the band material */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              borderRadius: bandR,
              background: 'linear-gradient(180deg, rgba(248,250,252,0.97) 0%, rgba(238,242,246,0.97) 100%)',
              border: `1.5px dashed ${T.s300}`,
              boxShadow: T.shRaised,
              opacity: 1 - widen,
            }}
          />
          <div
            style={{
              position: 'absolute',
              inset: 0,
              borderRadius: bandR,
              background: 'linear-gradient(180deg, rgba(100,116,139,0.03) 0%, rgba(100,116,139,0.11) 100%)',
              border: '1.5px dashed rgba(100,116,139,0.35)',
              backdropFilter: 'blur(1.5px)',
              opacity: widen,
            }}
          />
          <div
            style={{
              position: 'absolute',
              left: '50%',
              bottom: 0,
              height: 3,
              width: `${widen * 100}%`,
              transform: 'translateX(-50%)',
              background: T.accentGrad,
              boxShadow: '0 0 18px rgba(247,107,28,0.6)',
            }}
          />
          <div style={{position: 'absolute', left: 22, top: '50%', transform: 'translateY(-50%)'}}>
            <ShadowCardFace o={1 - pr(f, WIDEN_A, WIDEN_A + 16, SOFT)} />
          </div>
        </div>
      ) : null}
    </Cam>
  );
};
