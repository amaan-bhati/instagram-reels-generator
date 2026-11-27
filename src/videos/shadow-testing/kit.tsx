import React, {createContext, useContext} from 'react';
import {AbsoluteFill, Easing, interpolate, Img, staticFile, useCurrentFrame} from 'remotion';
import {loadFont} from '@remotion/google-fonts/Geist';
import {loadFont as loadMono} from '@remotion/google-fonts/GeistMono';

/**
 * Shadow testing film (16:9, light world only, by the user's brief).
 * Tokens are the house light-world values from keploy-video rules/look.json.
 */
export const {fontFamily: geist} = loadFont('normal', {weights: ['400', '500', '600', '700'], subsets: ['latin']});

export const {fontFamily: geistMono} = loadMono('normal', {weights: ['500'], subsets: ['latin']});

export const W = 1920;
export const H = 1080;
export const FPS = 30;
/** Bottom band kept clear for captions added later. */
export const CAPTION_TOP = 930;

export const T = {
  page: '#FDFCFB',
  white: '#fff',
  ink: '#0f172a',
  s600: '#475569',
  s500: '#64748b',
  s400: '#94a3b8',
  s300: '#cbd5e1',
  s200: '#e2e8f0',
  /** card edge on the white page: visible, still quiet */
  edge: '#d3dbe5',
  s100: '#EEF2F6',
  s50: '#f8fafc',
  orange: '#F76B1C',
  amber: '#FAD961',
  orangeDeep: '#D9530F',
  cov: '#2da44e',
  covBadge: '#059669',
  covTint: '#e6ffed',
  unc: '#cf222e',
  uncTint: '#ffebe9',
  get: '#059669',
  post: '#2563eb',
  put: '#d97706',
  shCard: '0 1px 3px rgba(15,23,42,.07), 0 14px 34px -14px rgba(15,23,42,.18)',
  shRaised: '0 1px 3px rgba(15,23,42,.07), 0 24px 56px -22px rgba(15,23,42,.26)',
  shWarm: '0 2px 4px rgba(15,23,42,.04), 0 40px 70px -36px rgba(150,60,10,.35)',
  shGlow: '0 26px 50px -18px rgba(247,107,28,.75)',
  hl: 'inset 0 1px 0 rgba(255,255,255,.95)',
  accentGrad: 'linear-gradient(135deg, #FAD961 0%, #F76B1C 100%)',
} as const;

/* ------------------------------------------------------------- time warp */
/**
 * Per scene speed map. keys are [sourceFrame, filmFrame] pairs; a scene keeps
 * authoring in source frames and useF() hands it the source frame for the
 * current film frame. Holds can be squeezed harder than motion.
 */
type MapFn = (f: number) => number;
const WarpCtx = createContext<MapFn>((f) => f);
export const warpFn = (keys: [number, number][]): MapFn => (film) => {
  for (let i = 1; i < keys.length; i++) {
    const [s0, f0] = keys[i - 1];
    const [s1, f1] = keys[i];
    if (film <= f1 || i === keys.length - 1) return s0 + ((film - f0) * (s1 - s0)) / (f1 - f0);
  }
  return film;
};
export const Warp: React.FC<{keys: [number, number][]; children: React.ReactNode}> = ({keys, children}) => (
  <WarpCtx.Provider value={warpFn(keys)}>{children}</WarpCtx.Provider>
);
/** the scene's source frame */
export const useF = () => useContext(WarpCtx)(useCurrentFrame());

/* ---------------------------------------------------------------- easing */
export const EXPO = Easing.bezier(0.16, 1, 0.3, 1);
export const SOFT = Easing.bezier(0.65, 0, 0.35, 1);
export const OUT = Easing.bezier(0.22, 1, 0.36, 1);
export const IN = Easing.bezier(0.55, 0, 0.75, 0.2);

/** clamped interpolate with an ease */
export const ip = (f: number, inp: [number, number], out: [number, number], ease: (t: number) => number = SOFT) =>
  interpolate(f, inp, out, {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease});

/** 0..1 progress */
export const pr = (f: number, a: number, b: number, ease: (t: number) => number = SOFT) => ip(f, [a, b], [0, 1], ease);

/** a settle with a tiny overshoot, for objects that land */
export const land = (f: number, a: number, dur = 18) => {
  const t = Math.max(0, Math.min(1, (f - a) / dur));
  const c1 = 1.4;
  const c3 = c1 + 1;
  return t === 0 ? 0 : 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
};

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/* --------------------------------------------------------------- bezier */
export type P = {x: number; y: number};
/** horizontal S curve between two points */
export const hcurve = (a: P, b: P) => {
  const dx = (b.x - a.x) * 0.5;
  return {p0: a, p1: {x: a.x + dx, y: a.y}, p2: {x: b.x - dx, y: b.y}, p3: b};
};
export const curveD = (c: ReturnType<typeof hcurve>) =>
  `M${c.p0.x},${c.p0.y} C${c.p1.x},${c.p1.y} ${c.p2.x},${c.p2.y} ${c.p3.x},${c.p3.y}`;
export const curveAt = (c: ReturnType<typeof hcurve>, t: number): P => {
  const u = 1 - t;
  return {
    x: u * u * u * c.p0.x + 3 * u * u * t * c.p1.x + 3 * u * t * t * c.p2.x + t * t * t * c.p3.x,
    y: u * u * u * c.p0.y + 3 * u * u * t * c.p1.y + 3 * u * t * t * c.p2.y + t * t * t * c.p3.y,
  };
};

/* ------------------------------------------------------------ background */
/** Plain white with a faint dot grid, as in the earlier reels (src/kit/DotGrid), at lower opacity. */
export const Backdrop: React.FC = () => (
  <AbsoluteFill style={{backgroundColor: '#FFFFFF'}}>
    <AbsoluteFill
      style={{
        backgroundImage: 'radial-gradient(rgba(203,213,225,0.28) 2px, transparent 2.2px)',
        backgroundSize: '44px 44px',
        backgroundPosition: '22px 22px',
      }}
    />
  </AbsoluteFill>
);

/** moving film grain; never applied on text (sits under the stage) */
export const Grain: React.FC<{opacity?: number}> = ({opacity = 0.05}) => {
  const f = useCurrentFrame();
  const seed = Math.floor(f / 2) % 97;
  return (
    <AbsoluteFill style={{opacity, mixBlendMode: 'multiply', pointerEvents: 'none'}}>
      <svg width={W} height={H}>
        <filter id={`g${seed}`}>
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={2} seed={seed} stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width={W} height={H} filter={`url(#g${seed})`} />
      </svg>
    </AbsoluteFill>
  );
};

/** warm pools are off: the user asked for a plain background */
export const Pool: React.FC<{x: number; y: number; r?: number; o?: number}> = () => null;

/* ---------------------------------------------------------------- camera */
export const Cam: React.FC<{
  s?: number;
  x?: number;
  y?: number;
  blur?: number;
  rot?: number;
  o?: number;
  children: React.ReactNode;
}> = ({s = 1, x = 0, y = 0, blur = 0, rot = 0, o = 1, children}) => (
  <AbsoluteFill
    style={{
      transform: `translate(${x}px, ${y}px) scale(${s}) rotate(${rot}deg)`,
      transformOrigin: '50% 50%',
      filter: blur > 0.05 ? `blur(${blur}px)` : undefined,
      opacity: o,
    }}
  >
    {children}
  </AbsoluteFill>
);

/**
 * Camera that frames a world point: focus (fx,fy) lands on screen centre at zoom s.
 */
export const Frame: React.FC<{fx: number; fy: number; s: number; blur?: number; o?: number; children: React.ReactNode}> = ({
  fx,
  fy,
  s,
  blur = 0,
  o = 1,
  children,
}) => (
  <AbsoluteFill
    style={{
      transform: `translate(${W / 2 - fx * s}px, ${H / 2 - 60 - fy * s}px) scale(${s})`,
      transformOrigin: '0 0',
      filter: blur > 0.05 ? `blur(${blur}px)` : undefined,
      opacity: o,
    }}
  >
    {children}
  </AbsoluteFill>
);

/* ------------------------------------------------------------- materials */
export const card = (extra: React.CSSProperties = {}): React.CSSProperties => ({
  position: 'absolute',
  background: T.white,
  border: `1px solid ${T.edge}`,
  borderRadius: 22,
  boxShadow: `${T.shCard}, ${T.hl}`,
  ...extra,
});

export const Skel: React.FC<{w: number; h?: number; c?: string; style?: React.CSSProperties}> = ({w, h = 12, c = T.s200, style}) => (
  <div style={{width: w, height: h, borderRadius: h / 2, background: c, flexShrink: 0, ...style}} />
);

/** small uppercase heading that sits above an asset */
export const Chip: React.FC<{
  x: number;
  y: number;
  label: string;
  tone?: 'slate' | 'orange';
  icon?: 'keploy' | 'shadow' | 'prod' | null;
  o?: number;
  s?: number;
  dashed?: boolean;
}> = ({x, y, label, tone = 'slate', icon = null, o = 1, s = 1, dashed = false}) => {
  const col = tone === 'orange' ? T.orangeDeep : T.s600;
  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        transform: `translate(-50%, -50%) scale(${s})`,
        opacity: o,
        display: 'flex',
        alignItems: 'center',
        gap: 10,
        padding: '9px 16px 9px 13px',
        borderRadius: 999,
        background: tone === 'orange' ? 'rgba(255,247,240,0.96)' : 'rgba(255,255,255,0.94)',
        border: `1px ${dashed ? 'dashed' : 'solid'} ${tone === 'orange' ? 'rgba(247,107,28,0.45)' : T.s200}`,
        boxShadow: T.shCard,
        fontFamily: geist,
        fontWeight: 600,
        fontSize: 15,
        letterSpacing: '0.14em',
        color: col,
        whiteSpace: 'nowrap',
      }}
    >
      {icon === 'keploy' ? <Img src={staticFile('shadow/keploy-mark.svg')} style={{width: 16, height: 18}} /> : null}
      {icon === 'shadow' ? <ShadowGlyph size={18} /> : null}
      {icon === 'prod' ? (
        <div style={{width: 9, height: 9, borderRadius: 9, background: T.cov, boxShadow: `0 0 0 4px rgba(45,164,78,0.16)`}} />
      ) : null}
      {label}
    </div>
  );
};

/** the shadow glyph: a solid disc with its grey offset twin */
export const ShadowGlyph: React.FC<{size?: number; color?: string}> = ({size = 20, color = T.s500}) => (
  <svg width={size} height={size} viewBox="0 0 20 20">
    <circle cx="12.5" cy="12.5" r="6.5" fill={color} opacity="0.28" />
    <circle cx="8" cy="8" r="6.2" fill="none" stroke={color} strokeWidth="1.8" />
  </svg>
);

/** brand mark rendered as a mask so it can take any colour */
export const Mark: React.FC<{name: string; size: number; color: string; style?: React.CSSProperties}> = ({name, size, color, style}) => {
  const url = `url(${staticFile(`shadow/${name}.svg`)})`;
  return (
    <div
      style={{
        width: size,
        height: size,
        background: color,
        WebkitMaskImage: url,
        maskImage: url,
        WebkitMaskSize: 'contain',
        maskSize: 'contain',
        WebkitMaskRepeat: 'no-repeat',
        maskRepeat: 'no-repeat',
        WebkitMaskPosition: 'center',
        maskPosition: 'center',
        flexShrink: 0,
        ...style,
      }}
    />
  );
};

export const AGENTS: {name: string; color: string}[] = [
  {name: 'claude', color: '#D97757'},
  {name: 'openai', color: '#0f172a'},
  {name: 'cursor', color: '#0f172a'},
  {name: 'githubcopilot', color: '#0f172a'},
  {name: 'windsurf', color: '#0B8E7E'},
  {name: 'googlegemini', color: '#3B7BF6'},
];

/** an agent logo on a glass tile */
export const AgentTile: React.FC<{
  name: string;
  color: string;
  x: number;
  y: number;
  size?: number;
  s?: number;
  o?: number;
  active?: number;
}> = ({name, color, x, y, size = 92, s = 1, o = 1, active = 0}) => (
  <div
    style={{
      position: 'absolute',
      left: x - size / 2,
      top: y - size / 2,
      width: size,
      height: size,
      borderRadius: size * 0.28,
      background: 'linear-gradient(180deg, #ffffff 0%, #f7f8fa 100%)',
      border: `1px solid ${T.edge}`,
      boxShadow: `${T.shRaised}, ${T.hl}${active > 0 ? `, 0 0 0 ${3 * active}px rgba(247,107,28,${0.22 * active})` : ''}`,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      transform: `scale(${s})`,
      opacity: o,
    }}
  >
    <Mark name={name} size={size * 0.46} color={color} />
  </div>
);

/** macOS style pointer, with a visible press */
export const Cursor: React.FC<{x: number; y: number; press?: number; o?: number}> = ({x, y, press = 0, o = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, opacity: o, transform: `scale(${1 - press * 0.14})`, transformOrigin: '6px 4px'}}>
    <svg width="40" height="48" viewBox="0 0 28 34" style={{filter: 'drop-shadow(0 10px 14px rgba(15,23,42,0.28))'}}>
      <path d="M3 2 L3 26 L9.2 20.4 L13.4 30.2 L17.6 28.4 L13.5 18.8 L22 18.8 Z" fill="#161618" stroke="#fff" strokeWidth="2.2" strokeLinejoin="round" />
    </svg>
  </div>
);

/** a check bead */
export const Check: React.FC<{size?: number; s?: number; tone?: 'pass' | 'fail'}> = ({size = 26, s = 1, tone = 'pass'}) => (
  <div
    style={{
      width: size,
      height: size,
      borderRadius: size,
      background: tone === 'pass' ? T.covBadge : T.unc,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      transform: `scale(${s})`,
      boxShadow: tone === 'pass' ? '0 6px 14px -4px rgba(5,150,105,0.5)' : '0 6px 14px -4px rgba(207,34,46,0.5)',
      flexShrink: 0,
    }}
  >
    <svg width={size * 0.56} height={size * 0.56} viewBox="0 0 14 14">
      {tone === 'pass' ? (
        <path d="M2.5 7.4 L5.6 10.3 L11.6 3.8" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      ) : (
        <path d="M3.5 3.5 L10.5 10.5 M10.5 3.5 L3.5 10.5" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" />
      )}
    </svg>
  </div>
);

/** server glyph used for the app node */
export const ServerGlyph: React.FC<{size?: number; color?: string}> = ({size = 26, color = T.s600}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round">
    <rect x="3.5" y="4" width="17" height="6.5" rx="2" />
    <rect x="3.5" y="13.5" width="17" height="6.5" rx="2" />
    <circle cx="7.5" cy="7.25" r="0.6" fill={color} />
    <circle cx="7.5" cy="16.75" r="0.6" fill={color} />
  </svg>
);

/** a light sweep across a box, once */
export const Sweep: React.FC<{t: number; radius?: number}> = ({t, radius = 22}) => {
  if (t <= 0 || t >= 1) return null;
  const p = -30 + t * 160;
  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        borderRadius: radius,
        background: `linear-gradient(105deg, transparent ${p - 22}%, rgba(255,255,255,0.85) ${p}%, transparent ${p + 22}%)`,
        mixBlendMode: 'screen',
        pointerEvents: 'none',
      }}
    />
  );
};

/** in/out camera carry used at every scene seam */
export const seam = (f: number, dur: number, tail = 12) => {
  const inT = pr(f, 0, 14, OUT);
  const outT = pr(f, dur, dur + tail, IN);
  return {
    s: lerp(0.94, 1, inT) * lerp(1, 1.14, outT),
    blur: lerp(12, 0, inT) + lerp(0, 16, outT),
    o: Math.min(pr(f, 0, 8, SOFT), 1 - pr(f, dur + 2, dur + tail, SOFT)),
  };
};
