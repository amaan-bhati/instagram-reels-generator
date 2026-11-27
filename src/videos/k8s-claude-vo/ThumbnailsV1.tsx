import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {sans, mono} from '../../kit/fonts';

/**
 * YouTube thumbnails (1280x720) for the k8s-claude video. Same backdrop as the
 * intro: the recording's first screen, blurred from the bottom up and dimmed.
 *
 * Rules: 3-4 big words, readable at feed size, one accent colour, logos as the
 * focal point, and text that does not repeat the title
 * ("Claude Code Added Pagination. 8 of 52 Keploy Tests Failed").
 */

export const THUMB_W = 1280;
export const THUMB_H = 720;

const ORANGE = '#F76B1C';
const GREEN = '#22C55E';
const RED = '#EF4444';

const OUTLINE = '0 4px 18px rgba(0,0,0,0.75), 0 2px 0 rgba(0,0,0,0.9)';

const Backdrop: React.FC<{dim?: number}> = ({dim = 0.22}) => {
  const fade = 'linear-gradient(to top, black 0%, black 50%, transparent 100%)';
  const cover: React.CSSProperties = {width: '100%', height: '100%', objectFit: 'cover'};
  return (
    <AbsoluteFill style={{backgroundColor: '#000'}}>
      <Img src={staticFile('k8s-claude-vo/intro.png')} style={cover} />
      <AbsoluteFill style={{WebkitMaskImage: fade, maskImage: fade}}>
        <Img src={staticFile('k8s-claude-vo/intro.png')} style={{...cover, filter: 'blur(12px)', transform: 'scale(1.05)'}} />
      </AbsoluteFill>
      <AbsoluteFill style={{background: 'linear-gradient(to top, rgba(0,0,0,0.7), rgba(0,0,0,0.2) 75%, rgba(0,0,0,0.05))'}} />
      <AbsoluteFill style={{backgroundColor: `rgba(0,0,0,${dim})`}} />
    </AbsoluteFill>
  );
};

/** Keploy  ×  Claude Code  ×  Kubernetes */
const LogoRow: React.FC<{scale?: number; top?: number; left?: number; center?: boolean}> = ({
  scale = 1,
  top = 50,
  left = 60,
  center = false,
}) => {
  const X = <span style={{color: 'rgba(255,255,255,0.7)', fontFamily: sans, fontWeight: 700, fontSize: 44 * scale}}>×</span>;
  return (
    <div
      style={{
        position: 'absolute',
        top,
        left: center ? 0 : left,
        right: center ? 0 : undefined,
        display: 'flex',
        justifyContent: center ? 'center' : 'flex-start',
        alignItems: 'center',
        gap: 22 * scale,
      }}
    >
      <Img
        src={staticFile('k8s-claude-vo/keploy-logo.svg')}
        style={{height: 74 * scale, filter: 'drop-shadow(0 0 18px rgba(247,107,28,0.55))'}}
      />
      {X}
      <div style={{display: 'flex', alignItems: 'center', gap: 12 * scale}}>
        <Img src={staticFile('k8s-claude-vo/claude.svg')} style={{width: 58 * scale, height: 58 * scale, filter: 'drop-shadow(0 0 16px rgba(217,119,87,0.7))'}} />
        <span style={{fontFamily: sans, fontWeight: 700, fontSize: 44 * scale, color: '#fff', letterSpacing: -1, textShadow: OUTLINE}}>
          Claude Code
        </span>
      </div>
      {X}
      <Img src={staticFile('k8s-claude-vo/kubernetes.svg')} style={{width: 66 * scale, height: 64 * scale, filter: 'drop-shadow(0 0 16px rgba(50,108,229,0.8))'}} />
    </div>
  );
};

const Headline: React.FC<{children: React.ReactNode; size?: number; top?: number; left?: number; center?: boolean}> = ({
  children,
  size = 118,
  top = 250,
  left = 60,
  center = false,
}) => (
  <div
    style={{
      position: 'absolute',
      top,
      left: center ? 0 : left,
      right: center ? 0 : 60,
      textAlign: center ? 'center' : 'left',
      fontFamily: sans,
      fontWeight: 800,
      fontSize: size,
      lineHeight: 1.0,
      letterSpacing: -3,
      color: '#fff',
      textShadow: OUTLINE,
    }}
  >
    {children}
  </div>
);

const Accent: React.FC<{children: React.ReactNode; color?: string}> = ({children, color = ORANGE}) => (
  <span style={{color}}>{children}</span>
);

/** a highlighter box behind a word */
const Mark: React.FC<{children: React.ReactNode; bg?: string; fg?: string}> = ({children, bg = ORANGE, fg = '#0B0B0F'}) => (
  <span style={{background: bg, color: fg, padding: '0 18px', borderRadius: 14, textShadow: 'none', boxDecorationBreak: 'clone', WebkitBoxDecorationBreak: 'clone'}}>
    {children}
  </span>
);

const Pill: React.FC<{color: string; children: React.ReactNode}> = ({color, children}) => (
  <div
    style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: 12,
      padding: '12px 22px',
      borderRadius: 16,
      background: 'rgba(12,14,20,0.82)',
      border: `2px solid ${color}`,
      fontFamily: mono,
      fontWeight: 700,
      fontSize: 38,
      color: '#fff',
      boxShadow: `0 0 28px ${color}55`,
    }}
  >
    <span style={{width: 18, height: 18, borderRadius: 99, background: color}} />
    {children}
  </div>
);

export type ThumbVariant = 1 | 2 | 3 | 4 | 5;

export const ThumbnailsV1: React.FC<{variant: ThumbVariant}> = ({variant}) => {
  switch (variant) {
    // 1. pairs with title #1: the payoff the title leaves out
    case 1:
      return (
        <AbsoluteFill>
          <Backdrop />
          <LogoRow />
          <Headline top={230}>
            Caught
            <br />
            <Mark>before merge</Mark>
          </Headline>
          <div style={{position: 'absolute', left: 60, bottom: 54, display: 'flex', gap: 18}}>
            <Pill color={GREEN}>44 passed</Pill>
            <Pill color={RED}>8 failed</Pill>
          </div>
        </AbsoluteFill>
      );
    // 2. your phrasing: fix regressions caused by AI
    case 2:
      return (
        <AbsoluteFill>
          <Backdrop />
          <LogoRow />
          <Headline top={235} size={124}>
            Fix <Accent>AI</Accent>
            <br />
            regressions
          </Headline>
        </AbsoluteFill>
      );
    // 3. your phrasing: Keploy x Claude Code on Kubernetes, big centred lockup
    case 3:
      return (
        <AbsoluteFill>
          <Backdrop dim={0.3} />
          <LogoRow scale={1.45} top={200} center />
          <Headline top={380} size={92} center>
            on <Accent color="#6E9BFF">Kubernetes</Accent>
          </Headline>
          <div style={{position: 'absolute', left: 0, right: 0, bottom: 70, textAlign: 'center'}}>
            <Pill color={RED}>AI regressions caught</Pill>
          </div>
        </AbsoluteFill>
      );
    // 4. punchy 3 words
    case 4:
      return (
        <AbsoluteFill>
          <Backdrop />
          <LogoRow />
          <Headline top={225} size={150}>
            <Mark bg={RED} fg="#fff">AI broke it</Mark>
          </Headline>
          <Headline top={420} size={84}>
            Keploy <Accent>caught it</Accent>
          </Headline>
        </AbsoluteFill>
      );
    // 5. the test report as the image
    case 5:
    default:
      return (
        <AbsoluteFill>
          <Backdrop />
          <LogoRow scale={0.85} />
          <Headline top={190} size={112}>
            What the
            <br />
            <Accent>AI missed</Accent>
          </Headline>
          <div style={{position: 'absolute', left: 60, bottom: 50, display: 'flex', flexDirection: 'column', gap: 14}}>
            <Pill color={RED}>POST /students 201 → 200</Pill>
            <Pill color={RED}>GET /students 7 → 5 rows</Pill>
          </div>
        </AbsoluteFill>
      );
  }
};
