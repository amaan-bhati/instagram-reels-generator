import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Cam, Chip, EXPO, OUT, Pool, Skel, SOFT, T, card, ip, land, lerp, pr, seam} from './kit';
import {useF} from './kit';

/**
 * S5 · Isolated, and it scales · 5 s
 * One sandboxed suite in the centre. The camera pulls back through a tilted
 * plane of thousands of identical sandboxes, each running the same suite, lit
 * in a wave from the centre outwards.
 */
export const S5_DUR = 150;

const COLS = 81;
const ROWS = 49;
const CELL = 46;
const GAP = 14;
const STEP = CELL + GAP;
const PW = COLS * STEP;
const PH = ROWS * STEP;
const MC = Math.floor(COLS / 2);
const MR = Math.floor(ROWS / 2);

// deterministic jitter so the wave is not a perfect circle
const jit = (c: number, r: number) => {
  const s = Math.sin(c * 12.9898 + r * 78.233) * 43758.5453;
  return s - Math.floor(s);
};

export const S5Scale: React.FC = () => {
  const f = useF();
  const sm = seam(f, S5_DUR);

  // hero card shrinks into the centre cell while the plane tilts and pulls back
  const pull = pr(f, 18, 120, Easing2);
  const zoom = Math.exp(lerp(Math.log(3.2), Math.log(0.62), pull));
  const tilt = ip(f, [18, 110], [0, 56], SOFT);
  const heroO = 1 - pr(f, 22, 40);
  const heroS = land(f, 0, 18);

  const wave = ip(f, [24, 140], [0, 48], (x) => x);

  return (
    <Cam s={sm.s} blur={sm.blur} o={sm.o}>
      <Pool x={960} y={470} r={760} o={0.12} />
      <AbsoluteFill style={{perspective: 1500, perspectiveOrigin: '50% 30%'}}>
        <div
          style={{
            position: 'absolute',
            left: 960 - PW / 2,
            top: 470 - PH / 2,
            width: PW,
            height: PH,
            transformOrigin: '50% 50%',
            transform: `rotateX(${tilt}deg) scale(${zoom})`,
            opacity: pr(f, 14, 26),
          }}
        >
          <svg width={PW} height={PH}>
            {Array.from({length: COLS * ROWS}, (_, k) => {
              const c = k % COLS;
              const r = Math.floor(k / COLS);
              const d = Math.hypot(c - MC, (r - MR) * 1.15) + jit(c, r) * 3;
              const since = wave - d;
              const lit = Math.max(0, Math.min(1, since / 2));
              const ping = since > 0 && since < 3 ? 1 - since / 3 : 0;
              const done = Math.max(0, Math.min(1, (since - 4) / 3));
              const fill = lit > 0 ? `rgba(${lerp(255, 236, done)},${lerp(247, 253, done)},${lerp(240, 243, done)},1)` : '#F4F6F9';
              const x = c * STEP;
              const y = r * STEP;
              return (
                <g key={k}>
                  <rect x={x} y={y} width={CELL} height={CELL} rx={11} fill={fill} stroke={lit > 0 ? (done > 0.5 ? 'rgba(45,164,78,0.45)' : 'rgba(247,107,28,0.6)') : '#E3E8EE'} strokeWidth={1.4} strokeDasharray="4 4" />
                  {lit > 0 ? <circle cx={x + CELL / 2} cy={y + CELL / 2} r={5 + ping * 6} fill={done > 0.5 ? T.cov : T.orange} opacity={0.35 + 0.6 * lit - ping * 0.3} /> : null}
                </g>
              );
            })}
          </svg>
        </div>
      </AbsoluteFill>

      {/* fog toward the horizon so the plane feels endless */}
      <AbsoluteFill
        style={{
          background: 'linear-gradient(180deg, rgba(253,252,251,1) 0%, rgba(253,252,251,0.85) 18%, rgba(253,252,251,0) 46%)',
          opacity: pr(f, 50, 100),
        }}
      />

      {/* the hero sandbox */}
      <div
        style={{
          ...card({left: 960 - 170, top: 470 - 100, width: 340, height: 200, borderRadius: 26, padding: 24, boxSizing: 'border-box'}),
          border: '1.5px dashed rgba(247,107,28,0.55)',
          background: 'linear-gradient(180deg, #FFFFFF 0%, #FFF8F2 100%)',
          transform: `scale(${Math.min(1.05, heroS) * lerp(1, 0.25, pr(f, 18, 40, EXPO))})`,
          opacity: heroO,
          display: 'flex',
          flexDirection: 'column',
          gap: 14,
        }}
      >
        {[0, 1, 2].map((j) => (
          <div key={j} style={{display: 'flex', alignItems: 'center', gap: 12}}>
            <div style={{width: 18, height: 18, borderRadius: 18, background: j === 0 ? T.orange : T.s200}} />
            <Skel w={[200, 160, 220][j]} h={12} c="#D5DCE5" />
          </div>
        ))}
      </div>
      <Chip x={960} y={470 - 100} label="KEPLOY SANDBOX" icon="keploy" tone="orange" o={pr(f, 2, 12) * heroO} />
      <Chip x={960} y={150} label="ISOLATED  ·  IN PARALLEL" icon="keploy" tone="orange" o={pr(f, 70, 88)} s={lerp(0.9, 1, pr(f, 70, 92, EXPO))} />
      <AbsoluteFill />
    </Cam>
  );
};

const Easing2 = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
void OUT;
