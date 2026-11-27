import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {sans} from '../../kit/fonts';

/**
 * V3 thumbnails (1280x720): V2 layout, frosted logo tiles on every variant, exact
 * brand colours in the primary heading (Keploy #FF914D from the wordmark, Claude
 * #D97757, Kubernetes #326CE5), and two MrBeast-style variants for A/B tests.
 *
 * V2 thumbnails (1280x720). Feedback on V1: the logos are the asset, so they are
 * centred, bigger, aligned on one optical centre line and sit lower; two headings
 * only (primary + secondary), smaller, with a real outline stroke, and fixed gaps
 * so nothing overlaps. No badges or pills.
 *
 * Layout is a single centred flex column, so spacing is exact and nothing can
 * collide: [logo row] gap [primary] gap [secondary].
 */

export const THUMB3_W = 1280;
export const THUMB3_H = 720;

const ORANGE = '#F76B1C';
/** exact brand colours */
const KEPLOY = '#FF914D';
const CLAUDE = '#D97757';
const K8S_BLUE = '#326CE5';
const MB_YELLOW = '#FFE600';

/** 8-direction outline + soft drop shadow: a true stroke around every glyph */
const stroke = (w: number, color = '#000') =>
  [
    [-w, 0], [w, 0], [0, -w], [0, w],
    [-w, -w], [w, -w], [-w, w], [w, w],
    [-w * 0.6, -w], [w * 0.6, -w], [-w * 0.6, w], [w * 0.6, w],
  ]
    .map(([x, y]) => `${x}px ${y}px 0 ${color}`)
    .concat(['0 6px 22px rgba(0,0,0,0.7)'])
    .join(', ');

const Backdrop: React.FC = () => {
  const fade = 'linear-gradient(to top, black 0%, black 50%, transparent 100%)';
  const cover: React.CSSProperties = {width: '100%', height: '100%', objectFit: 'cover'};
  return (
    <AbsoluteFill style={{backgroundColor: '#000'}}>
      <Img src={staticFile('k8s-claude-vo/intro.png')} style={cover} />
      <AbsoluteFill style={{WebkitMaskImage: fade, maskImage: fade}}>
        <Img src={staticFile('k8s-claude-vo/intro.png')} style={{...cover, filter: 'blur(12px)', transform: 'scale(1.05)'}} />
      </AbsoluteFill>
      <AbsoluteFill style={{background: 'linear-gradient(to top, rgba(0,0,0,0.7), rgba(0,0,0,0.2) 75%, rgba(0,0,0,0.05))'}} />
      <AbsoluteFill style={{backgroundColor: 'rgba(0,0,0,0.22)'}} />
    </AbsoluteFill>
  );
};

/**
 * One cell per logo, all the same height, contents centred in the cell, so the
 * three marks share one optical centre line regardless of their own proportions.
 */
const Cell: React.FC<{h: number; children: React.ReactNode; tile?: boolean}> = ({h, children, tile}) => (
  <div
    style={{
      height: h,
      flexShrink: 0,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      ...(tile
        ? {
            padding: `0 ${h * 0.28}px`,
            borderRadius: h * 0.26,
            background: 'rgba(14,16,22,0.62)',
            border: '1.5px solid rgba(255,255,255,0.14)',
            boxShadow: '0 14px 40px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.08)',
            backdropFilter: 'blur(6px)',
          }
        : {}),
    }}
  >
    {children}
  </div>
);

const Times: React.FC<{h: number}> = ({h}) => (
  <Cell h={h}>
    <span style={{fontFamily: sans, fontWeight: 600, fontSize: h * 0.42, color: 'rgba(255,255,255,0.75)', textShadow: stroke(2), lineHeight: 1}}>×</span>
  </Cell>
);

const LogoRow: React.FC<{h?: number; gap?: number; tiles?: boolean}> = ({h = 118, gap = 46, tiles = false}) => {
  // tiles add padding inside each cell, so marks shrink a touch to keep the row width
  const m = tiles ? 0.72 : 0.86;
  return (
    <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap}}>
      <Cell h={h} tile={tiles}>
        <Img src={staticFile('k8s-claude-vo/keploy-logo.svg')} style={{height: h * m, filter: 'drop-shadow(0 0 20px rgba(247,107,28,0.55))'}} />
      </Cell>
      <Times h={h} />
      <Cell h={h} tile={tiles}>
        <div style={{display: 'flex', alignItems: 'center', gap: h * 0.12}}>
          <Img src={staticFile('k8s-claude-vo/claude.svg')} style={{width: h * m * 0.62, height: h * m * 0.62, filter: 'drop-shadow(0 0 18px rgba(217,119,87,0.7))'}} />
          <span style={{fontFamily: sans, fontWeight: 700, fontSize: h * m * 0.46, letterSpacing: -1, color: '#fff', lineHeight: 1, textShadow: stroke(2.5)}}>Claude Code</span>
        </div>
      </Cell>
      <Times h={h} />
      <Cell h={h} tile={tiles}>
        <Img src={staticFile('k8s-claude-vo/kubernetes.svg')} style={{height: h * m * 0.74, filter: 'drop-shadow(0 0 18px rgba(50,108,229,0.8))'}} />
      </Cell>
    </div>
  );
};

const Primary: React.FC<{size?: number; children: React.ReactNode}> = ({size = 66, children}) => (
  <div
    style={{
      maxWidth: 1120,
      textAlign: 'center',
      fontFamily: sans,
      fontWeight: 800,
      fontSize: size,
      lineHeight: 1.12,
      letterSpacing: -1.5,
      color: '#fff',
      textShadow: stroke(4),
      textWrap: 'balance',
    }}
  >
    {children}
  </div>
);

const Secondary: React.FC<{size?: number; children: React.ReactNode}> = ({size = 42, children}) => (
  <div
    style={{
      maxWidth: 1100,
      textAlign: 'center',
      fontFamily: sans,
      fontWeight: 700,
      fontSize: size,
      lineHeight: 1.2,
      letterSpacing: -0.6,
      color: '#fff',
      textShadow: stroke(3),
      textWrap: 'balance',
    }}
  >
    {children}
  </div>
);

const C: React.FC<{c: string; children: React.ReactNode}> = ({c, children}) => <span style={{color: c}}>{children}</span>;

/** centred column with exact gaps; `top` places the logo row about twice as low as V1 */
const Stack: React.FC<{top: number; gapA: number; gapB: number; children: [React.ReactNode, React.ReactNode, React.ReactNode]}> = ({
  top,
  gapA,
  gapB,
  children,
}) => (
  // vertically centred block, nudged up slightly; `top` is kept only as the nudge
  <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
    <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', marginTop: -Math.round(top * 0.2)}}>
      {children[0]}
      <div style={{height: gapA}} />
      {children[1]}
      <div style={{height: gapB}} />
      {children[2]}
    </div>
  </AbsoluteFill>
);

/** brand-coloured primary heading */
const BrandPrimary: React.FC<{size?: number}> = ({size = 64}) => (
  <Primary size={size}>
    How <C c={KEPLOY}>Keploy</C> works with <C c={CLAUDE}>Claude Code</C> on <C c={K8S_BLUE}>Kubernetes</C>
  </Primary>
);

/** MrBeast-style hook: giant number, heavy stroke, tilt, glow */
const BigHook: React.FC<{size?: number; tilt?: number}> = ({size = 168, tilt = -3}) => (
  <div
    style={{
      transform: `rotate(${tilt}deg)`,
      fontFamily: sans,
      fontWeight: 800,
      fontSize: size,
      lineHeight: 0.95,
      letterSpacing: -5,
      color: MB_YELLOW,
      textShadow: `${stroke(9)}, 0 0 60px rgba(255,230,0,0.35)`,
      whiteSpace: 'nowrap',
    }}
  >
    SAVE 80%
  </div>
);

export type Thumb3Variant = 1 | 2 | 3 | 4 | 5;

export const ThumbnailsV3: React.FC<{variant: Thumb3Variant}> = ({variant}) => (
  <AbsoluteFill>
    <Backdrop />
    {variant === 1 && (
      <Stack top={100} gapA={54} gapB={32}>
        <LogoRow h={112} gap={26} tiles />
        <BrandPrimary />
        <Secondary>Catch regressions while AI builds the feature</Secondary>
      </Stack>
    )}
    {variant === 2 && (
      <Stack top={100} gapA={54} gapB={32}>
        <LogoRow h={112} gap={26} tiles />
        <BrandPrimary />
        <Secondary>
          Catch what <C c={ORANGE}>AI breaks</C> while building features
        </Secondary>
      </Stack>
    )}
    {variant === 3 && (
      <Stack top={100} gapA={54} gapB={32}>
        <LogoRow h={112} gap={26} tiles />
        <BrandPrimary />
        <Secondary>
          Ship AI-built features <C c={ORANGE}>without regressions</C>
        </Secondary>
      </Stack>
    )}
    {variant === 4 && (
      // MrBeast-style with the primary heading kept as the frame
      <Stack top={60} gapA={30} gapB={26}>
        <LogoRow h={96} gap={22} tiles />
        <BrandPrimary size={50} />
        <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6}}>
          <BigHook size={150} />
          <Secondary size={44}>of your testing infrastructure cost</Secondary>
        </div>
      </Stack>
    )}
    {variant === 5 && (
      // pure MrBeast hook: number first, logos as proof, minimal words
      <Stack top={40} gapA={40} gapB={22}>
        <LogoRow h={100} gap={22} tiles />
        <BigHook size={196} tilt={-4} />
        <div
          style={{
            transform: 'rotate(-2deg)',
            background: '#E5161B',
            padding: '10px 26px',
            borderRadius: 14,
            boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
          }}
        >
          <span style={{fontFamily: sans, fontWeight: 800, fontSize: 50, letterSpacing: -1, color: '#fff', textShadow: stroke(3)}}>
            on testing infrastructure
          </span>
        </div>
      </Stack>
    )}
  </AbsoluteFill>
);
