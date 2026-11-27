import React from 'react';
import {Img, staticFile} from 'remotion';
import {AGENTS, AgentTile, Cam, Chip, EXPO, Mark, OUT, ServerGlyph, Skel, SOFT, T, card, geist, ip, land, lerp, pr, seam, useF} from './kit';

/**
 * S3 · No scripts, no real environment, fewer tokens, real coverage · 6.7 s
 * Authored in film frames (1:1), timed to the line:
 *   "You don't need test scripts,"       a script is backspaced away
 *   "a real environment,"                the editor becomes an environment that powers down
 *   "or a lot of token bandwidth"        it folds into a token card ringed by agents, the line falls
 *   "to reach maximum regression coverage."  it opens into a schema coverage view
 */
export const S3_DUR = 200;

const SCRIPT: {ind: number; w: number[]}[] = [
  {ind: 0, w: [80, 160, 60]},
  {ind: 1, w: [110, 90, 150]},
  {ind: 1, w: [70, 200]},
  {ind: 2, w: [130, 80, 90]},
  {ind: 2, w: [60, 220]},
  {ind: 1, w: [140, 70]},
  {ind: 1, w: [90, 120, 80]},
  {ind: 2, w: [180, 60]},
  {ind: 1, w: [100, 140]},
  {ind: 0, w: [40]},
];
const SC = ['#A9C1F5', '#D5DCE5', '#ABDDBF', '#CDBEF8'];

// backspace schedule: last line first, accelerating
const DEL_START = 8;
export const S3_DEL = (() => {
  const out: {a: number; b: number}[] = new Array(SCRIPT.length);
  let t = DEL_START;
  for (let k = SCRIPT.length - 1, n = 0; k >= 0; k--, n++) {
    const d = Math.max(2, 5 - n * 0.4);
    out[k] = {a: t, b: t + d};
    t += d;
  }
  return out;
})();
const DEL_END = S3_DEL[0].b;

// phases
export const S3_ENV_A = DEL_END + 2; // editor -> environment
export const S3_ENV_OFF = 64; // "environment": it powers down
export const S3_TOK_A = 86; // environment -> token card
export const S3_RING_A = 96;
export const S3_COV_A = 132; // token card -> coverage view
export const S3_FILL_A = 146;
const FILL_B = 186;

const CX = 960;
const CY = 450;

// schema coverage lines: indent, widths, state (g covered, y partial, r not covered)
const COV: {ind: number; w: number[]; s: 'g' | 'y' | 'r'}[] = [
  {ind: 1, w: [90, 40], s: 'g'},
  {ind: 1, w: [110, 40], s: 'g'},
  {ind: 1, w: [80], s: 'g'},
  {ind: 2, w: [70, 120], s: 'g'},
  {ind: 2, w: [100], s: 'g'},
  {ind: 3, w: [90, 150], s: 'g'},
  {ind: 3, w: [80, 150], s: 'g'},
  {ind: 3, w: [70, 130], s: 'g'},
  {ind: 3, w: [100, 150], s: 'g'},
  {ind: 3, w: [120, 150], s: 'r'},
  {ind: 3, w: [110, 150], s: 'g'},
  {ind: 3, w: [90, 260], s: 'y'},
  {ind: 2, w: [20], s: 'g'},
  {ind: 1, w: [90, 40], s: 'g'},
  {ind: 1, w: [80, 40], s: 'g'},
];
const TINT = {g: 'rgba(45,164,78,0.13)', y: 'rgba(212,167,44,0.18)', r: 'rgba(207,34,46,0.12)'};
const BAR = {g: 'rgba(45,164,78,0.32)', y: 'rgba(154,103,0,0.3)', r: 'rgba(207,34,46,0.3)'};
const COVERAGE = 94.6;

export const S3Effort: React.FC = () => {
  const f = useF();
  const sm = seam(f, S3_DUR);

  /* ----- the morphing box: editor -> environment -> token card -> coverage view ----- */
  const toEnv = pr(f, S3_ENV_A, S3_ENV_A + 16, EXPO);
  const toTok = pr(f, S3_TOK_A, S3_TOK_A + 14, EXPO);
  const toCov = pr(f, S3_COV_A, S3_COV_A + 16, EXPO);
  const bw = lerp(lerp(lerp(900, 560, toEnv), 380, toTok), 1000, toCov);
  const bh = lerp(lerp(lerp(520, 330, toEnv), 250, toTok), 500, toCov);

  const editorO = 1 - pr(f, S3_ENV_A, S3_ENV_A + 8);
  const envO = pr(f, S3_ENV_A + 8, S3_ENV_A + 16) * (1 - pr(f, S3_TOK_A - 2, S3_TOK_A + 6));
  const off = pr(f, S3_ENV_OFF, S3_ENV_OFF + 14, SOFT);
  const tokenO = pr(f, S3_TOK_A + 10, S3_TOK_A + 18) * (1 - pr(f, S3_COV_A - 2, S3_COV_A + 6));
  const covO = pr(f, S3_COV_A + 10, S3_COV_A + 18);

  const caretOn = Math.floor(f / 6) % 2 === 0 || (f > DEL_START && f < DEL_END);
  let caretLine = SCRIPT.length - 1;
  for (let k = SCRIPT.length - 1; k >= 0; k--) if (f >= S3_DEL[k].a) caretLine = k;
  if (f >= DEL_END) caretLine = 0;
  const cl = SCRIPT[caretLine];
  const caretX = 70 + cl.ind * 44 + cl.w.reduce((a, b) => a + b + 10, 0) * (1 - pr(f, S3_DEL[caretLine].a, S3_DEL[caretLine].b, (x) => x));

  /* ----- agents ring ----- */
  const ringIn = (i: number) => land(f, S3_RING_A + i * 3, 16);
  const ringOut = pr(f, S3_COV_A - 6, S3_COV_A + 8, SOFT);
  const orbit = f * 0.005;

  /* ----- token line ----- */
  const draw = pr(f, S3_RING_A + 6, S3_COV_A - 2, SOFT);
  const N = 40;
  const pts = Array.from({length: N + 1}, (_, k) => {
    const x = k / N;
    const base = 0.12 + 0.72 * Math.pow(x, 0.85);
    const wob = Math.sin(k * 1.7) * 0.035 + Math.sin(k * 0.6) * 0.03;
    return {x, y: Math.min(0.92, base + wob * (1 - x * 0.5))};
  });
  const GW = 320;
  const GH = 140;
  const shown = pts.filter((p) => p.x <= draw + 1e-6);
  const head = shown[shown.length - 1] ?? pts[0];
  const lineD = shown.map((p, k) => `${k === 0 ? 'M' : 'L'}${(p.x * GW).toFixed(1)},${(p.y * GH).toFixed(1)}`).join(' ');
  const areaD = shown.length > 1 ? `${lineD} L${(head.x * GW).toFixed(1)},${GH} L0,${GH} Z` : '';

  /* ----- coverage ----- */
  const pct = ip(f, [S3_FILL_A, FILL_B], [0, COVERAGE], OUT);

  const creep = 1 + pr(f, 0, S3_DUR, SOFT) * 0.025;

  return (
    <Cam s={sm.s * creep} blur={sm.blur} o={sm.o}>
      <Chip x={CX} y={CY - 260 - 40} label="TEST SCRIPTS" o={pr(f, 2, 12) * editorO} />
      <Chip x={CX} y={CY - 165 - 42} label="ENVIRONMENT" icon="prod" o={envO} s={lerp(0.9, 1, envO)} />
      <Chip x={CX} y={CY - 125 - 42} label="TOKENS" o={tokenO} s={lerp(0.9, 1, tokenO)} />

      {/* beams from agents to the card */}
      <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1920} height={1080}>
        {AGENTS.map((a, i) => {
          const ang = (i / AGENTS.length) * Math.PI * 2 - Math.PI / 2 + orbit;
          const r = ringIn(i);
          const ax = CX + Math.cos(ang) * 430 * lerp(1, 0.1, ringOut);
          const ay = CY + Math.sin(ang) * 300 * lerp(1, 0.1, ringOut);
          const o = Math.min(1, r) * (1 - ringOut) * tokenO;
          const per = 30;
          const t = ((f + i * 9) % per) / per;
          const ex = lerp(ax, CX, 0.62);
          const ey = lerp(ay, CY, 0.62);
          return (
            <g key={a.name} opacity={o}>
              <line x1={ax} y1={ay} x2={ex} y2={ey} stroke={T.s300} strokeWidth={1.6} strokeDasharray="5 7" strokeDashoffset={-f * 0.8} />
              <circle cx={lerp(ax, ex, t)} cy={lerp(ay, ey, t)} r={4.5} fill={a.color} opacity={0.75 * (1 - t * 0.6)} />
            </g>
          );
        })}
      </svg>

      <div
        style={{
          ...card({left: CX - bw / 2, top: CY - bh / 2, width: bw, height: bh, borderRadius: 26, overflow: 'hidden'}),
          border: toEnv > 0.5 && toTok < 0.5 && off > 0.5 ? `1.5px dashed ${T.s300}` : `1px solid ${T.edge}`,
        }}
      >
        {/* editor */}
        <div style={{position: 'absolute', inset: 0, opacity: editorO}}>
          <div style={{height: 54, borderBottom: `1px solid ${T.s200}`, background: T.s50, display: 'flex', alignItems: 'center', gap: 9, padding: '0 22px'}}>
            {[0, 1, 2].map((k) => (
              <div key={k} style={{width: 12, height: 12, borderRadius: 12, background: T.s300}} />
            ))}
            <Skel w={90} h={9} style={{marginLeft: 20}} />
          </div>
          {SCRIPT.map((l, i) => {
            const keep = 1 - pr(f, S3_DEL[i].a, S3_DEL[i].b, (x) => x);
            const full = l.w.reduce((a, b) => a + b + 10, 0);
            return (
              <div key={i} style={{position: 'absolute', top: 84 + i * 42, left: 0, right: 0, height: 20}}>
                <div style={{position: 'absolute', left: 24, top: 4, width: 22, height: 10, borderRadius: 5, background: T.s100}} />
                <div style={{position: 'absolute', left: 70 + l.ind * 44, top: 2, width: full * keep, overflow: 'hidden', display: 'flex', gap: 10}}>
                  {l.w.map((w, k) => (
                    <Skel key={k} w={w} h={14} c={SC[(i + k) % SC.length]} />
                  ))}
                </div>
              </div>
            );
          })}
          <div style={{position: 'absolute', left: caretX + 4, top: 84 + caretLine * 42 - 4, width: 3, height: 26, borderRadius: 2, background: T.ink, opacity: caretOn ? 0.85 : 0}} />
        </div>

        {/* environment: three live tiers, then it powers down */}
        <div style={{position: 'absolute', left: (bw - 500) / 2, top: (bh - 280) / 2, width: 500, height: 280, opacity: envO, display: 'flex', flexDirection: 'column', gap: 14}}>
          {(['app', 'redis', 'pg'] as const).map((k, i) => (
            <div
              key={k}
              style={{
                flex: 1,
                borderRadius: 16,
                border: `1px solid ${T.s200}`,
                background: T.s50,
                display: 'flex',
                alignItems: 'center',
                gap: 16,
                padding: '0 18px',
                opacity: lerp(1, 0.45, pr(f, S3_ENV_OFF + i * 3, S3_ENV_OFF + 12 + i * 3, SOFT)),
                filter: `grayscale(${pr(f, S3_ENV_OFF + i * 3, S3_ENV_OFF + 12 + i * 3, SOFT)})`,
              }}
            >
              <div style={{width: 50, height: 50, borderRadius: 14, background: T.white, border: `1px solid ${T.s200}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                {k === 'app' ? <ServerGlyph size={26} /> : null}
                {k === 'redis' ? <Mark name="logo-redis" size={28} color="#FF4438" /> : null}
                {k === 'pg' ? <Mark name="logo-postgresql" size={28} color="#4169E1" /> : null}
              </div>
              <div style={{display: 'flex', flexDirection: 'column', gap: 9}}>
                <Skel w={[170, 130, 190][i]} h={12} c="#D5DCE5" />
                <Skel w={[100, 150, 90][i]} h={9} />
              </div>
              <div
                style={{
                  marginLeft: 'auto',
                  width: 11,
                  height: 11,
                  borderRadius: 11,
                  background: f > S3_ENV_OFF + 4 + i * 3 ? T.s400 : T.cov,
                  boxShadow: f > S3_ENV_OFF + 4 + i * 3 ? 'none' : `0 0 0 ${4 + 3 * Math.sin(f / 5) ** 2}px rgba(45,164,78,0.16)`,
                }}
              />
            </div>
          ))}
        </div>

        {/* token graph */}
        <div style={{position: 'absolute', left: (bw - GW) / 2, top: (bh - GH) / 2 + 8, width: GW, height: GH, opacity: tokenO}}>
          <svg width={GW} height={GH} style={{overflow: 'visible'}}>
            <defs>
              <linearGradient id="tokA" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#64748b" stopOpacity="0.16" />
                <stop offset="100%" stopColor="#64748b" stopOpacity="0" />
              </linearGradient>
            </defs>
            {[0, 0.5, 1].map((g) => (
              <line key={g} x1={0} x2={GW} y1={g * GH} y2={g * GH} stroke={T.s200} strokeDasharray="3 6" />
            ))}
            {areaD ? <path d={areaD} fill="url(#tokA)" /> : null}
            <path d={lineD} fill="none" stroke={T.s600} strokeWidth={3} strokeLinejoin="round" strokeLinecap="round" />
            {draw > 0.01 ? (
              <>
                <circle cx={head.x * GW} cy={head.y * GH} r={13} fill="rgba(247,107,28,0.18)" />
                <circle cx={head.x * GW} cy={head.y * GH} r={6} fill={T.orange} />
              </>
            ) : null}
          </svg>
        </div>

        {/* schema coverage */}
        <div style={{position: 'absolute', inset: 0, opacity: covO}}>
          <div style={{display: 'flex', alignItems: 'center', height: 74, padding: '0 28px', borderBottom: `1px solid ${T.s200}`, background: T.s50}}>
            <div
              style={{
                display: 'flex',
                alignItems: 'baseline',
                gap: 10,
                padding: '8px 16px',
                borderRadius: 12,
                border: '1.5px solid rgba(247,107,28,0.55)',
                background: '#FFF6EE',
                fontFamily: geist,
              }}
            >
              <span style={{fontSize: 20, fontWeight: 500, color: T.s600}}>coverage</span>
              <span style={{fontSize: 26, fontWeight: 700, color: T.orangeDeep, fontVariantNumeric: 'tabular-nums', minWidth: 78}}>{pct.toFixed(1)}%</span>
            </div>
            <Img src={staticFile('shadow/keploy-mark.svg')} style={{width: 22, height: 25, marginLeft: 'auto', opacity: 0.9}} />
          </div>
          {COV.map((l, i) => {
            const at = S3_FILL_A + i * 2.4;
            const lit = pr(f, at, at + 8, OUT);
            return (
              <div key={i} style={{position: 'absolute', left: 0, right: 0, top: 86 + i * 26.5, height: 24, display: 'flex', alignItems: 'center'}}>
                <div style={{position: 'absolute', inset: 0, background: TINT[l.s], opacity: lit}} />
                <div style={{position: 'relative', width: 54, textAlign: 'right', paddingRight: 14, fontFamily: geist, fontSize: 14, color: T.s400, fontVariantNumeric: 'tabular-nums'}}>{i + 7}</div>
                <div style={{position: 'relative', marginLeft: 12 + l.ind * 26, display: 'flex', gap: 10}}>
                  {l.w.map((w, k) => (
                    <Skel key={k} w={w} h={9} c={lit > 0.5 ? BAR[l.s] : T.s200} />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* agents */}
      {AGENTS.map((a, i) => {
        const ang = (i / AGENTS.length) * Math.PI * 2 - Math.PI / 2 + orbit;
        const r = ringIn(i);
        const ax = CX + Math.cos(ang) * 430 * lerp(1, 0.1, ringOut);
        const ay = CY + Math.sin(ang) * 300 * lerp(1, 0.1, ringOut);
        if (f < S3_RING_A - 2) return null;
        return <AgentTile key={a.name} name={a.name} color={a.color} x={ax} y={ay} size={84} s={lerp(0.5, 1, Math.min(1.05, r)) * lerp(1, 0.3, ringOut)} o={Math.min(1, r) * (1 - ringOut)} />;
      })}
    </Cam>
  );
};
