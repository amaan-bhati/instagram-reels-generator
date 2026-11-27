import React from 'react';
import {Chip, EXPO, Mark, OUT, ServerGlyph, ShadowGlyph, Skel, SOFT, T, curveAt, curveD, hcurve, land, lerp, pr} from './kit';

/**
 * Production, drawn as a real running system: users on the left sending
 * requests, the app in the middle, ten real dependencies fanned out on the
 * right. `grey` draws the same system lifeless: no colour, no traffic, dashed.
 *
 * `Split` is the shared shadow move used by S1 and S2: a grey copy is pulled out
 * of the production card itself and slides away, draining of colour as it goes.
 */

export const SYS_W = 780;
export const SYS_H = 470;

const APP = {x: 300, y: 197, w: 176, h: 80};
const APP_C = {x: APP.x + APP.w / 2, y: APP.y + APP.h / 2};

export const DEPS: {name: string; color: string}[] = [
  {name: 'logo-postgresql', color: '#4169E1'},
  {name: 'logo-redis', color: '#FF4438'},
  {name: 'logo-stripe', color: '#635BFF'},
  {name: 'apachekafka', color: '#231F20'},
  {name: 'mongodb', color: '#47A248'},
  {name: 'elasticsearch', color: '#00A3B4'},
  {name: 'twilio', color: '#F22F46'},
  {name: 'mysql', color: '#4479A1'},
  {name: 'auth0', color: '#EB5424'},
];
const TILE = 58;
const depPos = (i: number) => {
  const a = lerp(-72, 72, i / (DEPS.length - 1)) * (Math.PI / 180);
  return {x: 432 + Math.cos(a) * 280, y: APP_C.y + Math.sin(a) * 196};
};

// users: a hex cluster, plus a faint halo of many more
const PASTEL = ['#FDE68A', '#BFDBFE', '#C7D2FE', '#FBCFE8', '#BBF7D0', '#FED7AA', '#DDD6FE', '#A5F3FC'];
const UC = {x: 128, y: APP_C.y};
const USERS = (() => {
  const out: {x: number; y: number; d: number}[] = [];
  const sp = 31;
  for (let r = -4; r <= 4; r++) {
    for (let c = -4; c <= 4; c++) {
      const x = c * sp + (r % 2 ? sp / 2 : 0);
      const y = r * sp * 0.87;
      const d = Math.hypot(x, y);
      if (d <= 104) out.push({x: UC.x + x, y: UC.y + y, d});
    }
  }
  return out;
})();
const HALO = Array.from({length: 46}, (_, k) => {
  const a = k * 2.399;
  const r = 118 + ((k * 37) % 40);
  return {x: UC.x + Math.cos(a) * r * 0.82, y: UC.y + Math.sin(a) * r, s: 2 + (k % 3)};
});
const REQ = [-60, -20, 20, 60].map((dy) => hcurve({x: UC.x + 96, y: UC.y + dy * 1.1}, {x: APP.x, y: APP_C.y + dy * 0.35}));

/** the system, drawn in local coordinates (0..SYS_W, 0..SYS_H) */
export const ProdSystem: React.FC<{f: number; at?: number; grey?: boolean}> = ({f, at = 0, grey = false}) => {
  const t = f - at;
  const card: React.CSSProperties = {
    position: 'absolute',
    inset: 0,
    borderRadius: 32,
    background: grey ? 'linear-gradient(180deg, #F3F5F8 0%, #ECEFF3 100%)' : T.white,
    border: grey ? `1.5px dashed ${T.s300}` : `1px solid ${T.edge}`,
    boxShadow: grey ? '0 20px 40px -30px rgba(15,23,42,0.18)' : `${T.shRaised}, ${T.hl}`,
  };
  const live = grey ? 0 : pr(t, 30, 40);
  return (
    <div style={{position: 'relative', width: SYS_W, height: SYS_H}}>
      <div style={card} />
      <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={SYS_W} height={SYS_H}>
        {/* requests from users */}
        {REQ.map((c, k) => {
          const draw = pr(t, 14 + k * 2, 30 + k * 2, OUT);
          const per = 34;
          const p = curveAt(c, ((t + k * 9) % per) / per);
          return (
            <g key={k}>
              <path d={curveD(c)} fill="none" stroke={T.s300} strokeWidth={1.6} strokeDasharray={grey ? '5 6' : `${draw} 1`} pathLength={grey ? undefined : 1} />
              {live > 0 ? <circle cx={p.x} cy={p.y} r={4} fill={T.s600} opacity={0.7 * live} /> : null}
            </g>
          );
        })}
        {/* app to dependencies */}
        {DEPS.map((d, i) => {
          const q = depPos(i);
          const c = hcurve({x: APP.x + APP.w, y: APP_C.y}, {x: q.x - TILE / 2, y: q.y});
          const draw = pr(t, 10 + i * 1.5, 28 + i * 1.5, OUT);
          const per = 40;
          const p1 = curveAt(c, ((t + i * 7) % per) / per);
          const p2 = curveAt(c, 1 - ((t + i * 7 + 20) % per) / per);
          return (
            <g key={d.name}>
              <path
                d={curveD(c)}
                fill="none"
                stroke={grey ? T.s300 : d.color}
                strokeOpacity={grey ? 1 : 0.3}
                strokeWidth={1.6}
                strokeDasharray={grey ? '5 6' : `${draw} 1`}
                pathLength={grey ? undefined : 1}
              />
              {live > 0 ? (
                <>
                  <circle cx={p1.x} cy={p1.y} r={4} fill={d.color} opacity={0.9 * live} />
                  <circle cx={p2.x} cy={p2.y} r={3} fill={d.color} opacity={0.45 * live} />
                </>
              ) : null}
            </g>
          );
        })}
        {/* the halo: many more users, faint */}
        {HALO.map((h, k) => {
          const o = pr(t, 16 + (k % 10), 30 + (k % 10));
          const tw = grey ? 0.5 : 0.5 + 0.5 * Math.sin((t + k * 11) / 9);
          return <circle key={k} cx={h.x} cy={h.y} r={h.s} fill={grey ? T.s300 : PASTEL[k % PASTEL.length]} opacity={o * (0.35 + 0.4 * tw)} />;
        })}
        {/* users */}
        {USERS.map((u, k) => {
          const s = Math.min(1.08, land(t, 2 + u.d / 9, 14));
          const fill = grey ? '#DDE2E8' : PASTEL[k % PASTEL.length];
          const ink = grey ? '#C3CAD3' : 'rgba(15,23,42,0.28)';
          const per = 52;
          const ph = (t + k * 13) % per;
          const ring = !grey && t > 30 && ph < 14 ? ph / 14 : -1;
          return (
            <g key={k} transform={`translate(${u.x} ${u.y}) scale(${s})`}>
              {ring >= 0 ? <circle r={12 + ring * 10} fill="none" stroke={fill} strokeWidth={2} opacity={1 - ring} /> : null}
              <circle r={12} fill={fill} />
              <circle cy={-3} r={3.6} fill={ink} />
              <path d="M-6.5 7 Q0 0.5 6.5 7" fill="none" stroke={ink} strokeWidth={2.6} strokeLinecap="round" />
            </g>
          );
        })}
      </svg>

      {/* app */}
      <div
        style={{
          position: 'absolute',
          left: APP.x,
          top: APP.y,
          width: APP.w,
          height: APP.h,
          borderRadius: 22,
          background: grey ? '#F7F8FA' : T.white,
          border: grey ? `1.5px dashed ${T.s300}` : `1px solid ${T.edge}`,
          boxShadow: grey ? 'none' : `${T.shRaised}, ${T.hl}`,
          display: 'flex',
          alignItems: 'center',
          gap: 14,
          padding: '0 18px',
          boxSizing: 'border-box',
          transform: `scale(${Math.min(1.06, land(t, 4, 16))})`,
        }}
      >
        <div style={{width: 44, height: 44, borderRadius: 13, background: grey ? T.white : T.s50, border: `1px solid ${T.s200}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
          <ServerGlyph size={24} color={grey ? T.s400 : T.s600} />
        </div>
        <div style={{display: 'flex', flexDirection: 'column', gap: 8}}>
          <Skel w={80} h={11} c={grey ? T.s300 : '#CFD7E1'} />
          <Skel w={54} h={8} />
        </div>
        {!grey ? (
          <div style={{position: 'absolute', right: 10, top: 10, width: 8, height: 8, borderRadius: 8, background: T.cov, boxShadow: `0 0 0 ${3 + 3 * Math.sin(t / 6) ** 2}px rgba(45,164,78,0.18)`}} />
        ) : null}
      </div>

      {/* dependencies */}
      {DEPS.map((d, i) => {
        const q = depPos(i);
        const s = Math.min(1.08, land(t, 8 + i * 2, 16));
        return (
          <div
            key={d.name}
            style={{
              position: 'absolute',
              left: q.x - TILE / 2,
              top: q.y - TILE / 2,
              width: TILE,
              height: TILE,
              borderRadius: 18,
              background: grey ? '#F7F8FA' : T.white,
              border: grey ? `1.5px dashed ${T.s300}` : `1px solid ${T.edge}`,
              boxShadow: grey ? 'none' : `${T.shCard}, ${T.hl}`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transform: `scale(${s})`,
              opacity: Math.min(1, s * 1.4),
            }}
          >
            <Mark name={d.name} size={28} color={grey ? T.s400 : d.color} />
          </div>
        );
      })}
    </div>
  );
};

/**
 * Production and its shadow.
 * buildAt: production assembles. splitAt: the grey copy is pulled out of it.
 * fold (optional): the shadow folds into the small shadow card (S1 only).
 */
export const SPLIT_DUR = 50;
export const PROD_X = 515;
export const SHADOW_X = 1405;

export const Split: React.FC<{f: number; buildAt: number; splitAt: number; cy: number; fold?: {at: number}}> = ({f, buildAt, splitAt, cy, fold}) => {
  const e = pr(f, splitAt, splitAt + SPLIT_DUR, EXPO);
  const eSoft = pr(f, splitAt, splitAt + SPLIT_DUR, SOFT);
  const vel = Math.sin(Math.PI * eSoft);

  const prodX = lerp(960, PROD_X, e);
  const sc = lerp(1.06, 0.98, e);
  const copyX = lerp(960, SHADOW_X, e);
  const drain = pr(f, splitAt + 2, splitAt + 22, SOFT);

  // fold into the small card
  const fo = fold ? pr(f, fold.at, fold.at + 32, EXPO) : 0;
  const foldScale = lerp(1, 0.32, fo);
  const foldO = fold ? 1 - pr(f, fold.at + 10, fold.at + 30, SOFT) : 1;
  const prodFade = fold ? 1 - pr(f, fold.at + 10, fold.at + 60, SOFT) : 1;
  const prodBlur = fold ? lerp(0, 10, pr(f, fold.at, fold.at + 60, SOFT)) : 0;

  const chipY = cy - (SYS_H / 2) * sc - 40;
  const echoes = [3, 2, 1];

  return (
    <>
      <Chip x={prodX} y={chipY} label="PRODUCTION" icon="prod" o={pr(f, buildAt + 12, buildAt + 26) * prodFade} s={lerp(0.9, 1, pr(f, buildAt + 12, buildAt + 28, EXPO))} />
      <Chip x={SHADOW_X} y={chipY} label="SHADOW" icon="shadow" dashed o={pr(f, splitAt + SPLIT_DUR - 8, splitAt + SPLIT_DUR + 6) * foldO} s={lerp(0.9, 1, pr(f, splitAt + SPLIT_DUR - 8, splitAt + SPLIT_DUR + 10, EXPO))} />

      {f >= splitAt ? (
        <>
          {/* motion echoes trailing the copy */}
          {echoes.map((k) => {
            const ek = pr(f, splitAt + k * 3, splitAt + SPLIT_DUR + k * 3, EXPO);
            const x = lerp(960, SHADOW_X, ek);
            const o = vel * (0.14 / k) * foldO;
            if (o < 0.01) return null;
            return (
              <div
                key={k}
                style={{
                  position: 'absolute',
                  left: x - SYS_W / 2,
                  top: cy - SYS_H / 2,
                  width: SYS_W,
                  height: SYS_H,
                  borderRadius: 32,
                  border: `1.5px dashed ${T.s400}`,
                  background: 'rgba(226,232,240,0.35)',
                  transform: `scale(${sc})`,
                  opacity: o,
                }}
              />
            );
          })}
          {/* the copy */}
          <div
            style={{
              position: 'absolute',
              left: copyX - SYS_W / 2,
              top: cy - SYS_H / 2,
              width: SYS_W,
              height: SYS_H,
              transform: `scale(${sc * foldScale})`,
              opacity: foldO,
              filter: vel > 0.05 ? `blur(${vel * 3}px)` : undefined,
            }}
          >
            {/* colour drains as it leaves */}
            <div style={{position: 'absolute', inset: 0, opacity: 1 - drain}}>
              <ProdSystem f={f} at={buildAt} />
            </div>
            <div style={{position: 'absolute', inset: 0, opacity: drain}}>
              <ProdSystem f={f} at={buildAt} grey />
            </div>
          </div>
        </>
      ) : null}

      {/* production */}
      <div
        style={{
          position: 'absolute',
          left: prodX - SYS_W / 2,
          top: cy - SYS_H / 2,
          width: SYS_W,
          height: SYS_H,
          transform: `scale(${sc * lerp(0.94, 1, Math.min(1, land(f, buildAt, 20)))})`,
          opacity: Math.min(1, pr(f, buildAt, buildAt + 10)) * prodFade,
          filter: prodBlur > 0.1 ? `blur(${prodBlur}px)` : undefined,
        }}
      >
        <ProdSystem f={f} at={buildAt} />
      </div>
    </>
  );
};

/** the small shadow card the shadow folds into */
export const ShadowCardFace: React.FC<{o?: number}> = ({o = 1}) => (
  <div style={{display: 'flex', alignItems: 'center', gap: 14, opacity: o}}>
    <ShadowGlyph size={30} />
    <div style={{display: 'flex', flexDirection: 'column', gap: 8}}>
      <Skel w={120} h={11} c={T.s300} />
      <Skel w={80} h={9} />
    </div>
  </div>
);
