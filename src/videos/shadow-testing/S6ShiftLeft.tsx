import React from 'react';
import {Cam, Check, Chip, EXPO, OUT, Pool, ShadowGlyph, Skel, SOFT, T, card, geist, ip, land, lerp, pr, seam, useF} from './kit';

/**
 * S6 · Shift left · 15.4 s (film frames, 1:1), timed to the two lines:
 *   "and shifts testing left."          the shadow leaves production and docks between Commit and Pull request
 *   "run it locally before you commit"  a small copy hops onto the laptop and runs there
 *   "or in CI on every push."           the gate is labelled CI and pulses on the push
 *   "before anything reaches your real users"  a change travels to the gate
 *   "catch regressions"                 it is caught
 *   "before anything goes wrong."       the fixed change passes through to production and users
 */
export const S6_DUR = 462;

const RAIL_Y = 470;
type Ico = 'laptop' | 'commit' | 'pr' | 'prod' | 'users';
const ST: {x: number; label: string; ico: Ico}[] = [
  {x: 230, label: 'Code', ico: 'laptop'},
  {x: 510, label: 'Commit', ico: 'commit'},
  {x: 1090, label: 'Pull request', ico: 'pr'},
  {x: 1400, label: 'Production', ico: 'prod'},
  {x: 1690, label: 'Users', ico: 'users'},
];
const GATE_X = 800;

// beats (film frames from the start of the scene)
export const S6_SLIDE = 58;
export const S6_DOCK = 96;
export const S6_LOCAL = 128;
export const S6_LOCAL_OK = 166;
export const S6_CI = 206;
export const S6_PUSH = 246;
export const S6_C1 = 262;
export const S6_C1_COMMIT = 292;
export const S6_C1_GATE = 352;
export const S6_CAUGHT = 386;
export const S6_C2 = 410;
export const S6_C2_PASS = 434;
export const S6_USERS = 452;

const Icon: React.FC<{i: Ico; c: string}> = ({i, c}) => (
  <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
    {i === 'laptop' ? (
      <>
        <rect x="4" y="5" width="16" height="11" rx="1.6" />
        <path d="M2 19.5 H22" />
      </>
    ) : null}
    {i === 'commit' ? (
      <>
        <circle cx="12" cy="12" r="3.6" />
        <path d="M2.5 12 H8.4 M15.6 12 H21.5" />
      </>
    ) : null}
    {i === 'pr' ? (
      <>
        <circle cx="6" cy="5.5" r="2.3" />
        <circle cx="6" cy="18.5" r="2.3" />
        <circle cx="18" cy="18.5" r="2.3" />
        <path d="M6 7.8 V16.2 M18 16.2 V10 Q18 7 15 7 H11 M13 5 L11 7 L13 9" />
      </>
    ) : null}
    {i === 'prod' ? (
      <>
        <rect x="3.5" y="4" width="17" height="6.5" rx="2" />
        <rect x="3.5" y="13.5" width="17" height="6.5" rx="2" />
      </>
    ) : null}
    {i === 'users' ? (
      <>
        <circle cx="9" cy="8.5" r="3.2" />
        <path d="M3 19.5 Q3 14 9 14 Q15 14 15 19.5" />
        <circle cx="17" cy="9" r="2.6" />
        <path d="M16.5 13.6 Q21 13.8 21 18.5" />
      </>
    ) : null}
  </svg>
);

/** a change travelling along the rail */
const Change: React.FC<{x: number; o: number; state: 'idle' | 'fail' | 'pass'; s?: number}> = ({x, o, state, s = 1}) => (
  <div
    style={{
      ...card({left: x - 62, top: RAIL_Y - 104, width: 124, height: 62, borderRadius: 16, padding: '12px 14px', boxSizing: 'border-box'}),
      opacity: o,
      transform: `scale(${s})`,
      border: state === 'fail' ? '1.5px solid rgba(207,34,46,0.45)' : state === 'pass' ? '1.5px solid rgba(45,164,78,0.45)' : `1px solid ${T.edge}`,
      background: state === 'fail' ? '#FFF6F6' : T.white,
      display: 'flex',
      flexDirection: 'column',
      gap: 8,
    }}
  >
    <Skel w={70} h={9} c="#A9C1F5" />
    <Skel w={52} h={9} c="#D5DCE5" />
    <div style={{position: 'absolute', right: -10, top: -10}}>
      {state === 'pass' ? <Check size={26} /> : null}
      {state === 'fail' ? <Check size={26} tone="fail" /> : null}
    </div>
  </div>
);

export const S6ShiftLeft: React.FC = () => {
  const f = useF();
  const sm = seam(f, S6_DUR);

  const rail = pr(f, 0, 30, OUT);

  // the shadow: appears by production, slides left, docks as the CI gate
  const shIn = land(f, 18, 16);
  const slide = pr(f, S6_SLIDE, S6_DOCK, EXPO);
  const shX = lerp(ST[3].x, GATE_X, slide);
  const hop = Math.sin(Math.PI * pr(f, S6_SLIDE, S6_DOCK, SOFT)) * -70;
  const dock = pr(f, S6_DOCK - 8, S6_DOCK + 10, OUT);
  const gateH = lerp(84, 180, dock);
  const gateW = lerp(150, 110, dock);
  const shY = lerp(RAIL_Y - 150, RAIL_Y, dock) + hop * (1 - dock);

  // local copy hops from the gate onto the laptop
  const lHop = pr(f, S6_LOCAL, S6_LOCAL + 26, EXPO);
  const lX = lerp(GATE_X, ST[0].x, lHop);
  const lY = lerp(RAIL_Y, RAIL_Y - 150, lHop) - Math.sin(Math.PI * lHop) * 60;
  const lO = pr(f, S6_LOCAL, S6_LOCAL + 6);
  const lScan = Math.max(0, 1 - Math.abs(f - (S6_LOCAL_OK - 10)) / 10);
  const lOk = land(f, S6_LOCAL_OK, 12);

  // changes
  const c1x = f < S6_C1_COMMIT + 4 ? ip(f, [S6_C1, S6_C1_COMMIT], [ST[0].x, ST[1].x], SOFT) : ip(f, [S6_C1_COMMIT + 6, S6_C1_GATE], [ST[1].x, GATE_X - 120], SOFT);
  const c1fail = f > S6_CAUGHT;
  const c1o = pr(f, S6_C1 - 2, S6_C1 + 6) * (1 - pr(f, S6_C2 + 4, S6_C2 + 18));
  const commitPulse = Math.max(0, 1 - Math.abs(f - S6_C1_COMMIT) / 10);
  const c2x = f < S6_C2_PASS ? ip(f, [S6_C2, S6_C2_PASS], [ST[0].x, GATE_X], SOFT) : ip(f, [S6_C2_PASS, S6_USERS], [GATE_X, ST[4].x - 20], SOFT);
  const c2pass = f > S6_C2_PASS - 2;
  const scan =
    Math.max(0, 1 - Math.abs(f - S6_PUSH) / 8) + Math.max(0, 1 - Math.abs(f - (S6_CAUGHT - 4)) / 8) + Math.max(0, 1 - Math.abs(f - (S6_C2_PASS - 2)) / 6);
  const usersGlow = Math.max(pr(f, S6_USERS - 6, S6_USERS + 6), Math.max(0, 1 - Math.abs(f - 340) / 14) * 0.6);

  const creep = 1 + pr(f, 0, S6_DUR, SOFT) * 0.03;

  return (
    <Cam s={sm.s * creep * 1.12} y={30} blur={sm.blur} o={sm.o}>
      <Pool x={GATE_X} y={RAIL_Y} r={560} />

      {/* rail */}
      <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1920} height={1080}>
        <defs>
          <linearGradient id="safe" x1="0" x2="1">
            <stop offset="0" stopColor={T.cov} stopOpacity="0" />
            <stop offset="1" stopColor={T.cov} stopOpacity="0.5" />
          </linearGradient>
          <linearGradient id="left" x1="1" x2="0">
            <stop offset="0" stopColor={T.orange} stopOpacity="0" />
            <stop offset="1" stopColor={T.orange} stopOpacity="0.45" />
          </linearGradient>
        </defs>
        <line x1={ST[0].x} y1={RAIL_Y} x2={lerp(ST[0].x, ST[4].x, rail)} y2={RAIL_Y} stroke={T.s300} strokeWidth={3} strokeLinecap="round" />
        {/* the tested stretch, left of the gate */}
        <line x1={GATE_X} y1={RAIL_Y} x2={lerp(GATE_X, ST[0].x, pr(f, S6_DOCK, S6_LOCAL + 30, OUT))} y2={RAIL_Y} stroke="url(#left)" strokeWidth={4} strokeLinecap="round" opacity={1 - pr(f, S6_C2_PASS, S6_USERS)} />
        <line x1={GATE_X} y1={RAIL_Y} x2={lerp(GATE_X, ST[4].x, pr(f, S6_C2_PASS, S6_USERS, OUT))} y2={RAIL_Y} stroke="url(#safe)" strokeWidth={4} strokeLinecap="round" />
        {slide > 0 && slide < 1 ? (
          <line x1={shX} y1={RAIL_Y - 150 + hop} x2={ST[3].x} y2={RAIL_Y - 150} stroke="rgba(100,116,139,0.25)" strokeWidth={2} strokeDasharray="4 8" opacity={1 - slide} />
        ) : null}
      </svg>

      {/* stations */}
      {ST.map((s, i) => {
        const a = land(f, 4 + i * 4, 16);
        const isUsers = s.ico === 'users';
        const glow = isUsers && usersGlow > 0;
        const cp = s.ico === 'commit' && commitPulse > 0;
        return (
          <React.Fragment key={s.label}>
            <div
              style={{
                ...card({left: s.x - 38, top: RAIL_Y - 38, width: 76, height: 76, borderRadius: 24}),
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transform: `scale(${Math.min(1.06, a)})`,
                opacity: Math.min(1, a),
                boxShadow: glow
                  ? `${T.shCard}, 0 0 0 ${8 * usersGlow}px rgba(45,164,78,${0.14 * usersGlow})`
                  : cp
                    ? `${T.shRaised}, 0 0 0 ${7 * commitPulse}px rgba(247,107,28,${0.22 * commitPulse})`
                    : `${T.shRaised}, ${T.hl}`,
              }}
            >
              <Icon i={s.ico} c={glow && usersGlow > 0.5 ? T.cov : T.s600} />
            </div>
            <div style={{position: 'absolute', left: s.x - 100, width: 200, top: RAIL_Y + 58, textAlign: 'center', fontFamily: geist, fontWeight: 500, fontSize: 21, color: T.s600, opacity: Math.min(1, a)}}>
              {s.label}
            </div>
          </React.Fragment>
        );
      })}

      {/* the local run: a small shadow above the laptop */}
      {f >= S6_LOCAL ? (
        <div
          style={{
            ...card({left: lX - 70, top: lY - 30, width: 140, height: 60, borderRadius: 18}),
            border: '1.5px dashed rgba(100,116,139,0.45)',
            background: 'linear-gradient(180deg, #F8FAFC 0%, #EEF2F6 100%)',
            boxShadow: `${T.shRaised}${lScan > 0 ? `, 0 0 0 ${6 * lScan}px rgba(247,107,28,${0.25 * lScan})` : ''}`,
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            padding: '0 16px',
            boxSizing: 'border-box',
            opacity: lO,
            transform: `scale(${lerp(0.5, 1, Math.min(1, lHop * 1.4))})`,
          }}
        >
          <ShadowGlyph size={24} />
          <Skel w={50} h={9} c={T.s300} />
          <div style={{position: 'absolute', right: -10, top: -10}}>{f >= S6_LOCAL_OK ? <Check size={24} s={Math.min(1.1, lOk)} /> : null}</div>
        </div>
      ) : null}
      <Chip x={ST[0].x} y={RAIL_Y - 218} label="LOCAL" icon="shadow" dashed o={pr(f, S6_LOCAL + 18, S6_LOCAL + 30)} s={lerp(0.9, 1, pr(f, S6_LOCAL + 18, S6_LOCAL + 32, EXPO))} />

      {/* the shadow, then the CI gate */}
      <div
        style={{
          ...card({left: shX - gateW / 2, top: shY - (dock > 0 ? gateH / 2 : 42), width: gateW, height: dock > 0 ? gateH : 84, borderRadius: lerp(22, 30, dock)}),
          border: '1.5px dashed rgba(100,116,139,0.45)',
          background: 'linear-gradient(180deg, #F8FAFC 0%, #EEF2F6 100%)',
          boxShadow: `${T.shRaised}${scan > 0 ? `, 0 0 0 ${6 * Math.min(1, scan)}px rgba(247,107,28,${0.25 * Math.min(1, scan)})` : ''}`,
          transform: `scale(${Math.min(1.05, shIn)})`,
          opacity: Math.min(1, shIn),
          display: 'flex',
          alignItems: dock > 0.5 ? 'flex-start' : 'center',
          justifyContent: 'center',
          paddingTop: dock > 0.5 ? 18 : 0,
          boxSizing: 'border-box',
          gap: 12,
          overflow: 'hidden',
        }}
      >
        <ShadowGlyph size={30} />
        {dock < 0.5 ? <Skel w={60} h={10} c={T.s300} style={{opacity: 1 - dock * 2}} /> : null}
        {scan > 0 ? <div style={{position: 'absolute', left: 0, right: 0, top: `${(1 - Math.min(1, scan)) * 100}%`, height: 3, background: T.accentGrad, opacity: Math.min(1, scan)}} /> : null}
      </div>
      <Chip x={ST[3].x} y={RAIL_Y - 220} label="SHADOW" icon="shadow" dashed o={pr(f, 24, 34) * (1 - pr(f, S6_SLIDE, S6_SLIDE + 10))} />
      <Chip x={GATE_X} y={RAIL_Y - 138} label="SHADOW TESTS" icon="keploy" tone="orange" o={pr(f, S6_DOCK, S6_DOCK + 12) * (1 - pr(f, S6_CI - 6, S6_CI + 4))} />
      <Chip x={GATE_X} y={RAIL_Y - 138} label="CI · EVERY PUSH" icon="keploy" tone="orange" o={pr(f, S6_CI, S6_CI + 10)} s={lerp(0.9, 1, pr(f, S6_CI, S6_CI + 14, EXPO))} />

      {/* changes */}
      {f > S6_C1 - 2 ? <Change x={c1x} o={c1o} state={c1fail ? 'fail' : 'idle'} s={c1fail ? 1 + Math.max(0, 1 - Math.abs(f - S6_CAUGHT - 2) / 5) * 0.05 : 1} /> : null}
      {f > S6_C2 - 2 ? <Change x={c2x} o={pr(f, S6_C2 - 2, S6_C2 + 6)} state={c2pass ? 'pass' : 'idle'} /> : null}
    </Cam>
  );
};
