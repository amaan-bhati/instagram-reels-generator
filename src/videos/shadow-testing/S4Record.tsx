import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {
  Cam,
  Check,
  Chip,
  EXPO,
  Frame,
  Mark,
  OUT,
  P,
  Pool,
  ServerGlyph,
  Skel,
  SOFT,
  T,
  card,
  curveAt,
  curveD,
  geist,
  geistMono,
  hcurve,
  ip,
  land,
  lerp,
  pr,
  seam,
} from './kit';
import {useF} from './kit';

/**
 * S4 · How it works · 9 s
 * Real calls reach the app. Keploy wraps it and records; the dependencies it
 * talked to become mocks inside a Keploy sandbox; the calls become a regression
 * suite. Then the suite replays into the app with live traffic gone and every
 * dependency answered by its mock.
 */
export const S4_DUR = 270;

const ROW_X = 150;
const ROW_W = 320;
const ROWS: {m?: 'GET' | 'POST'; path?: string}[] = [
  {m: 'POST', path: '/orders'},
  {m: 'GET', path: '/orders/:id'},
  {m: 'POST', path: '/checkout'},
  {},
  {},
  {},
  {},
  {},
];
const rowY = (i: number) => 262 + i * 60;

const API: P = {x: 820, y: 500};
const DEPS = [
  {name: 'Postgres', logo: 'logo-postgresql', color: '#4169E1'},
  {name: 'Redis', logo: 'logo-redis', color: '#FF4438'},
  {name: 'Payment service', logo: 'logo-stripe', color: '#635BFF'},
  {name: '+2 more dependencies', logo: '', color: '#94a3b8'},
];
const DEP_X = 1084;
const DEP_W = 300;
const depY = (i: number) => 344 + i * 104;

const SUITE = {x: 1490, y: 236, w: 320, h: 540};
const FOLDERS = [6, 4, 3];

const RECORD_AT = 34;
const SANDBOX_AT = 76;
const SUITE_AT = 104;
const REPLAY_AT = 150;

const replayArc = {p0: {x: SUITE.x + 40, y: SUITE.y + SUITE.h}, p1: {x: 1380, y: 900}, p2: {x: 940, y: 880}, p3: {x: API.x, y: API.y + 52}};

const DashBox: React.FC<{x: number; y: number; w: number; h: number; t: number; o?: number}> = ({x, y, w, h, t, o = 1}) => {
  const per = 2 * (w + h);
  return (
    <svg style={{position: 'absolute', left: x - 4, top: y - 4, overflow: 'visible', opacity: o}} width={w + 8} height={h + 8}>
      <rect x={4} y={4} width={w} height={h} rx={28} fill={`rgba(255,247,240,${0.55 * t})`} stroke="none" />
      <rect
        x={4}
        y={4}
        width={w}
        height={h}
        rx={28}
        fill="none"
        stroke="rgba(247,107,28,0.7)"
        strokeWidth={2}
        strokeDasharray={`8 8`}
        pathLength={per}
        style={{clipPath: `inset(0 ${(1 - t) * 100}% 0 0 round 28px)`}}
      />
    </svg>
  );
};

/* ---------------- where the replay runs ----------------
 * Timed (source frames) to "replay it later, locally or on non-prod images,
 * without any test data or environment." The live request column is gone by
 * then; this panel takes its place. */
export const S4_TARGETS = {panel: 166, local: 179, image: 201, data: 228, env: 260};

const TGlyph: React.FC<{k: 'laptop' | 'image' | 'data' | 'env'; c: string}> = ({k, c}) => (
  <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    {k === 'laptop' ? (
      <>
        <rect x="4" y="5" width="16" height="11" rx="1.6" />
        <path d="M2 19.5 H22" />
      </>
    ) : null}
    {k === 'image' ? (
      <>
        <path d="M12 2.8 L20.5 7.4 V16.6 L12 21.2 L3.5 16.6 V7.4 Z" />
        <path d="M3.5 7.4 L12 12 L20.5 7.4 M12 12 V21.2" />
      </>
    ) : null}
    {k === 'data' ? (
      <>
        <ellipse cx="12" cy="5.5" rx="7.5" ry="2.8" />
        <path d="M4.5 5.5 V18.5 Q12 22.8 19.5 18.5 V5.5 M4.5 12 Q12 16.3 19.5 12" />
      </>
    ) : null}
    {k === 'env' ? (
      <>
        <rect x="3.5" y="3.5" width="17" height="5.5" rx="1.6" />
        <rect x="3.5" y="9.5" width="17" height="5.5" rx="1.6" />
        <rect x="3.5" y="15.5" width="17" height="5.5" rx="1.6" />
      </>
    ) : null}
  </svg>
);

const ReplayTargets: React.FC<{f: number}> = ({f}) => {
  const T0 = S4_TARGETS;
  const o = pr(f, T0.panel, T0.panel + 12);
  const row = (k: 'laptop' | 'image', label: string, at: number, y: number) => {
    const lit = pr(f, at, at + 10, OUT);
    const ok = land(f, at + 4, 12);
    return (
      <div
        style={{
          ...card({left: ROW_X, top: y, width: ROW_W, height: 74, borderRadius: 18}),
          display: 'flex',
          alignItems: 'center',
          gap: 14,
          padding: '0 16px',
          boxSizing: 'border-box',
          border: lit > 0.5 ? '1.5px solid rgba(247,107,28,0.55)' : `1px solid ${T.edge}`,
          background: lit > 0.5 ? '#FFFAF5' : T.white,
          opacity: lerp(0.5, 1, lit),
          transform: `scale(${1 + Math.max(0, 1 - Math.abs(f - at - 4) / 6) * 0.03})`,
        }}
      >
        <div style={{width: 46, height: 46, borderRadius: 14, background: T.s50, border: `1px solid ${T.s200}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
          <TGlyph k={k} c={lit > 0.5 ? T.orangeDeep : T.s500} />
        </div>
        <div style={{fontFamily: geist, fontWeight: 600, fontSize: 21, color: T.ink}}>{label}</div>
        <div style={{marginLeft: 'auto'}}>{f >= at + 4 ? <Check size={26} s={Math.min(1.1, ok)} /> : null}</div>
      </div>
    );
  };
  const gone = (k: 'data' | 'env', at: number, x: number) => {
    const cut = pr(f, at, at + 12, OUT);
    return (
      <div
        style={{
          ...card({left: x, top: 528, width: 150, height: 120, borderRadius: 18}),
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          border: `1.5px dashed ${T.s300}`,
          background: T.s50,
          boxShadow: 'none',
          opacity: lerp(1, 0.45, cut),
        }}
      >
        <TGlyph k={k} c={T.s400} />
        <svg style={{position: 'absolute', inset: 0}} width={150} height={120}>
          {cut > 0.02 ? <line x1={28} y1={96} x2={28 + 94 * cut} y2={96 - 72 * cut} stroke={T.unc} strokeWidth={3} strokeLinecap="round" opacity={0.75} /> : null}
        </svg>
      </div>
    );
  };
  return (
    <div style={{position: 'absolute', left: 0, top: 0, opacity: o}}>
      <Chip x={ROW_X + ROW_W / 2} y={292} label="REPLAYS ON" icon="keploy" tone="orange" />
      {row('laptop', 'Local', T0.local, 330)}
      {row('image', 'Non-prod image', T0.image, 420)}
      {gone('data', T0.data, ROW_X)}
      {gone('env', T0.env, ROW_X + ROW_W - 150)}
    </div>
  );
};

export const S4Record: React.FC = () => {
  const f = useF();
  const sm = seam(f, S4_DUR);

  const rec = pr(f, RECORD_AT, RECORD_AT + 22, EXPO);
  const sand = pr(f, SANDBOX_AT, SANDBOX_AT + 24, EXPO);
  const suite = pr(f, SUITE_AT, SUITE_AT + 22, EXPO);
  const replay = pr(f, REPLAY_AT, REPLAY_AT + 18, SOFT);
  const captured = f > RECORD_AT + 16;

  // camera: close on the app, pull back as the sandbox and suite arrive

  const camFx = f < 40 ? 720 + pr(f, 0, 40) * 40 : ip(f, [40, 140], [760, 980], SOFT);

  const camFy = ip(f, [0, 140], [500, 500]);
  const camS = f < 40 ? 1.22 - pr(f, 0, 40) * 0.03 : ip(f, [40, 140], [1.19, 0.98], SOFT) - pr(f, 140, S4_DUR) * 0.0;
  const creep = 1 + pr(f, 140, S4_DUR, SOFT) * 0.03;

  const liveO = (1 - 0.7 * replay) * (1 - pr(f, S4_TARGETS.panel - 10, S4_TARGETS.panel + 4));

  return (
    <Cam s={sm.s} blur={sm.blur} o={sm.o}>
      <Frame fx={camFx} fy={camFy} s={camS * creep}>
        <Pool x={API.x + 200} y={API.y} r={700} o={0.1} />

        {/* edges */}
        <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1920} height={1080}>
          {ROWS.map((_, i) => {
            const c = hcurve({x: ROW_X + ROW_W, y: rowY(i)}, {x: API.x - 125, y: API.y});
            const draw = pr(f, 4 + i * 2, 22 + i * 2, OUT);
            const per = 38;
            const t = ((f + i * 5) % per) / per;
            const p = curveAt(c, t);
            const col = captured ? T.orange : T.s400;
            return (
              <g key={i} opacity={liveO}>
                <path d={curveD(c)} fill="none" stroke={captured ? 'rgba(247,107,28,0.35)' : T.s300} strokeWidth={1.6} pathLength={1} strokeDasharray={`${draw} 1`} />
                {draw > 0.95 && replay < 0.98 ? <circle cx={p.x} cy={p.y} r={4.5} fill={col} opacity={0.9 * (1 - replay)} /> : null}
              </g>
            );
          })}
          {DEPS.map((d, i) => {
            const c = hcurve({x: API.x + 125, y: API.y}, {x: DEP_X, y: depY(i)});
            const draw = pr(f, 10 + i * 2, 28 + i * 2, OUT);
            const per = 44;
            const t = ((f + i * 11) % per) / per;
            const out = curveAt(c, t);
            const back = curveAt(c, 1 - ((f + i * 11 + 22) % per) / per);
            const live = f > 26;
            const mocked = f > SANDBOX_AT + 10;
            const col = mocked ? T.orange : d.color;
            return (
              <g key={d.name}>
                <path d={curveD(c)} fill="none" stroke={mocked ? 'rgba(247,107,28,0.4)' : T.s300} strokeWidth={1.6} pathLength={1} strokeDasharray={`${draw} 1`} />
                {live ? (
                  <>
                    <circle cx={out.x} cy={out.y} r={4.5} fill={col} opacity={0.9} />
                    <circle cx={back.x} cy={back.y} r={3.5} fill={col} opacity={0.5} />
                  </>
                ) : null}
              </g>
            );
          })}
          {/* sandbox -> suite */}
          {(() => {
            const c = hcurve({x: DEP_X + DEP_W + 22, y: 500}, {x: SUITE.x, y: 500});
            const draw = suite;
            return (
              <g>
                <path d={curveD(c)} fill="none" stroke="rgba(247,107,28,0.55)" strokeWidth={2} pathLength={1} strokeDasharray={`${draw} 1`} />
                {suite > 0.5 ? <circle cx={DEP_X + DEP_W + 22} cy={500} r={7} fill={T.orange} /> : null}
                {suite > 0.9 && replay < 0.5
                  ? [0, 1].map((k) => {
                      const t = ((f + k * 12) % 24) / 24;
                      const p = curveAt(c, t);
                      return <circle key={k} cx={p.x} cy={p.y} r={4} fill={T.orange} />;
                    })
                  : null}
              </g>
            );
          })()}
          {/* replay arc: suite back into the app */}
          {replay > 0 ? (
            <g>
              <path d={curveD(replayArc)} fill="none" stroke="rgba(247,107,28,0.5)" strokeWidth={2} strokeDasharray="7 8" strokeDashoffset={f * 1.2} pathLength={undefined} opacity={replay} />
              {[0, 1, 2].map((k) => {
                const t = ((f - REPLAY_AT + k * 10) % 30) / 30;
                if (f < REPLAY_AT + 10 + k * 10) return null;
                const p = curveAt(replayArc, t);
                return <circle key={k} cx={p.x} cy={p.y} r={6} fill={T.orange} opacity={replay} />;
              })}
            </g>
          ) : null}
        </svg>

        {/* request rows */}
        {ROWS.map((r, i) => {
          const s = land(f, 2 + i * 2, 16);
          const tone = r.m === 'GET' ? T.get : T.post;
          return (
            <div
              key={i}
              style={{
                ...card({left: ROW_X, top: rowY(i) - 22, width: ROW_W, height: 44, borderRadius: 14}),
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                padding: '0 14px',
                boxSizing: 'border-box',
                opacity: Math.min(1, s) * liveO,
                transform: `translateX(${(1 - Math.min(1, s)) * -40}px)`,
                filter: replay > 0 ? `grayscale(${replay})` : undefined,
              }}
            >
              {r.m ? (
                <>
                  <div
                    style={{
                      fontFamily: geistMono,
                      fontSize: 13,
                      fontWeight: 500,
                      color: tone,
                      background: r.m === 'GET' ? 'rgba(5,150,105,0.1)' : 'rgba(37,99,235,0.1)',
                      padding: '4px 8px',
                      borderRadius: 7,
                      width: 40,
                      textAlign: 'center',
                    }}
                  >
                    {r.m}
                  </div>
                  <div style={{fontFamily: geistMono, fontSize: 17, fontWeight: 500, color: T.ink}}>{r.path}</div>
                </>
              ) : (
                <>
                  <Skel w={52} h={20} c={T.s100} style={{borderRadius: 7}} />
                  <Skel w={[150, 110, 170, 130, 90][i % 5]} h={11} />
                </>
              )}
              <div style={{marginLeft: 'auto', width: 8, height: 8, borderRadius: 8, background: captured ? T.orange : T.cov}} />
            </div>
          );
        })}

        {/* recording ring */}
        <DashBox x={API.x - 160} y={API.y - 80} w={320} h={160} t={rec} />
        <Chip x={API.x} y={API.y - 80} label="KEPLOY RECORDING" icon="keploy" tone="orange" o={pr(f, RECORD_AT + 8, RECORD_AT + 18) * (1 - replay)} s={lerp(0.85, 1, pr(f, RECORD_AT + 8, RECORD_AT + 22, EXPO))} />
        <Chip x={API.x} y={API.y - 80} label="KEPLOY REPLAY" icon="keploy" tone="orange" o={replay} s={lerp(0.85, 1, replay)} />

        {/* app */}
        <div
          style={{
            ...card({left: API.x - 125, top: API.y - 48, width: 250, height: 96, borderRadius: 24}),
            display: 'flex',
            alignItems: 'center',
            gap: 16,
            padding: '0 22px',
            boxSizing: 'border-box',
            transform: `scale(${Math.min(1.05, land(f, 0, 18))})`,
          }}
        >
          <div style={{width: 50, height: 50, borderRadius: 14, background: T.s50, border: `1px solid ${T.s200}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
            <ServerGlyph size={26} />
          </div>
          <div style={{fontFamily: geist, fontWeight: 600, fontSize: 24, color: T.ink, letterSpacing: '-0.01em'}}>orders-api</div>
        </div>

        {/* sandbox */}
        <DashBox x={DEP_X - 22} y={depY(0) - 70} w={DEP_W + 44} h={depY(3) - depY(0) + 140} t={sand} />
        <Chip x={DEP_X + DEP_W / 2} y={depY(0) - 70} label="KEPLOY SANDBOX" icon="keploy" tone="orange" o={pr(f, SANDBOX_AT + 10, SANDBOX_AT + 20)} s={lerp(0.85, 1, pr(f, SANDBOX_AT + 10, SANDBOX_AT + 24, EXPO))} />
        {DEPS.map((d, i) => {
          const s = land(f, 8 + i * 3, 16);
          const mock = pr(f, SANDBOX_AT + 14 + i * 4, SANDBOX_AT + 26 + i * 4, OUT);
          return (
            <div
              key={d.name}
              style={{
                ...card({left: DEP_X, top: depY(i) - 36, width: DEP_W, height: 72, borderRadius: 18}),
                display: 'flex',
                alignItems: 'center',
                gap: 14,
                padding: '0 16px',
                boxSizing: 'border-box',
                transform: `scale(${Math.min(1.05, s)})`,
                opacity: Math.min(1, s),
              }}
            >
              <div style={{width: 40, height: 40, borderRadius: 12, background: T.s50, border: `1px solid ${T.s200}`, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative'}}>
                {d.logo ? <Mark name={d.logo} size={24} color={d.color} /> : <Img src={staticFile('shadow/keploy-mark.svg')} style={{width: 18, height: 20, opacity: mock}} />}
                {d.logo ? (
                  <div style={{position: 'absolute', right: -7, top: -7, width: 20, height: 20, borderRadius: 20, background: T.white, border: `1px solid ${T.s200}`, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${mock})`}}>
                    <Img src={staticFile('shadow/keploy-mark.svg')} style={{width: 11, height: 12}} />
                  </div>
                ) : null}
              </div>
              <div style={{display: 'flex', flexDirection: 'column', gap: 6}}>
                <div style={{fontFamily: geist, fontWeight: 600, fontSize: i === 3 ? 16 : 19, color: T.ink}}>{d.name}</div>
                {i === 3 ? (
                  <div style={{fontFamily: geist, fontWeight: 500, fontSize: 14, color: T.orangeDeep, opacity: mock}}>mocked by Keploy</div>
                ) : (
                  <div style={{width: 200, height: 5, borderRadius: 5, background: T.s100, overflow: 'hidden'}}>
                    <div style={{width: `${100 * mock}%`, height: '100%', background: T.accentGrad, borderRadius: 5}} />
                  </div>
                )}
              </div>
            </div>
          );
        })}

        {/* regression suite */}
        <DashBox x={SUITE.x} y={SUITE.y} w={SUITE.w} h={SUITE.h} t={suite} />
        <Chip x={SUITE.x + SUITE.w / 2} y={SUITE.y} label="KEPLOY REGRESSION SUITE" icon="keploy" tone="orange" o={pr(f, SUITE_AT + 8, SUITE_AT + 18)} s={lerp(0.85, 1, pr(f, SUITE_AT + 8, SUITE_AT + 22, EXPO))} />
        {FOLDERS.map((n, k) => {
          const s = land(f, SUITE_AT + 10 + k * 5, 16);
          const top = SUITE.y + 40 + k * 162;
          return (
            <div
              key={k}
              style={{
                ...card({left: SUITE.x + 20, top, width: SUITE.w - 40, height: 146, borderRadius: 16, padding: '14px 16px', boxSizing: 'border-box'}),
                transform: `scale(${Math.min(1.05, s)})`,
                opacity: Math.min(1, s),
              }}
            >
              <div style={{display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12}}>
                <svg width="22" height="18" viewBox="0 0 22 18">
                  <path d="M1.5 3.5 Q1.5 1.5 3.5 1.5 H8.5 L10.5 4 H18.5 Q20.5 4 20.5 6 V14.5 Q20.5 16.5 18.5 16.5 H3.5 Q1.5 16.5 1.5 14.5 Z" fill="rgba(247,107,28,0.12)" stroke={T.orange} strokeWidth="1.6" />
                </svg>
                <Skel w={[130, 110, 120][k]} h={10} c="#D5DCE5" />
                <div style={{marginLeft: 'auto', fontFamily: geist, fontSize: 14, fontWeight: 600, color: T.s500, background: T.s50, border: `1px solid ${T.s200}`, borderRadius: 8, padding: '2px 8px'}}>
                  {Math.round(n * pr(f, SUITE_AT + 14 + k * 5, SUITE_AT + 40 + k * 5, OUT))}
                </div>
              </div>
              {[0, 1, 2].map((j) => {
                const rowIn = pr(f, SUITE_AT + 18 + k * 5 + j * 4, SUITE_AT + 28 + k * 5 + j * 4, OUT);
                const passAt = REPLAY_AT + 30 + (k * 3 + j) * 8;
                const ok = land(f, passAt, 12);
                return (
                  <div key={j} style={{display: 'flex', alignItems: 'center', gap: 10, height: 28, opacity: rowIn}}>
                    <svg width="14" height="16" viewBox="0 0 14 16">
                      <path d="M2 1.5 H8.5 L12 5 V14.5 H2 Z" fill="none" stroke={T.s400} strokeWidth="1.4" />
                    </svg>
                    <Skel w={[150, 120, 170][j] * rowIn} h={8} />
                    <div style={{marginLeft: 'auto', width: 22, height: 22}}>{f >= passAt ? <Check size={22} s={Math.min(1.1, ok)} /> : null}</div>
                  </div>
                );
              })}
            </div>
          );
        })}
        <ReplayTargets f={f} />
      </Frame>
      <AbsoluteFill />
    </Cam>
  );
};
