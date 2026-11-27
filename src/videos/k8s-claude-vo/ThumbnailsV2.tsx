import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {sans} from '../../kit/fonts';

/**
 * V2 thumbnails (1280x720). Feedback on V1: the logos are the asset, so they are
 * centred, bigger, aligned on one optical centre line and sit lower; two headings
 * only (primary + secondary), smaller, with a real outline stroke, and fixed gaps
 * so nothing overlaps. No badges or pills.
 *
 * Layout is a single centred flex column, so spacing is exact and nothing can
 * collide: [logo row] gap [primary] gap [secondary].
 */

export const THUMB2_W = 1280;
export const THUMB2_H = 720;

const ORANGE = '#F76B1C';
const CLAUDE = '#E8896A';
const K8S_BLUE = '#7FA6FF';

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

export type Thumb2Variant = 1 | 2 | 3 | 4 | 5;

export const ThumbnailsV2: React.FC<{variant: Thumb2Variant}> = ({variant}) => {
  const PRIMARY = 'How Keploy works with Claude Code on Kubernetes';
  return (
    <AbsoluteFill>
      <Backdrop />
      {variant === 1 && (
        // clean: logos, primary, secondary
        <Stack top={110} gapA={56} gapB={34}>
          <LogoRow />
          <Primary>{PRIMARY}</Primary>
          <Secondary>
            Catch regressions while <C c={ORANGE}>AI builds the feature</C>
          </Secondary>
        </Stack>
      )}
      {variant === 2 && (
        // brand-coloured keywords in the primary heading
        <Stack top={110} gapA={56} gapB={34}>
          <LogoRow />
          <Primary>
            How <C c={ORANGE}>Keploy</C> works with <C c={CLAUDE}>Claude Code</C> on <C c={K8S_BLUE}>Kubernetes</C>
          </Primary>
          <Secondary>Catch regressions while AI builds the feature</Secondary>
        </Stack>
      )}
      {variant === 3 && (
        // logos on frosted tiles, the asset as the hero
        <Stack top={100} gapA={58} gapB={32}>
          <LogoRow h={112} gap={26} tiles />
          <Primary size={62}>{PRIMARY}</Primary>
          <Secondary>
            <C c={ORANGE}>Catch AI regressions</C> before they ship
          </Secondary>
        </Stack>
      )}
      {variant === 4 && (
        // bigger logos, tighter type
        <Stack top={130} gapA={60} gapB={30}>
          <LogoRow h={128} gap={46} />
          <Primary size={60}>{PRIMARY}</Primary>
          <Secondary size={40}>
            Catch the regressions <C c={ORANGE}>your AI introduces</C>
          </Secondary>
        </Stack>
      )}
      {variant === 5 && (
        // secondary as the hook line, orange, primary as the frame
        <Stack top={115} gapA={54} gapB={30}>
          <LogoRow h={124} />
          <Primary size={64}>{PRIMARY}</Primary>
          <Secondary size={46}>
            <C c={ORANGE}>Catch regressions while AI writes the code</C>
          </Secondary>
        </Stack>
      )}
    </AbsoluteFill>
  );
};
