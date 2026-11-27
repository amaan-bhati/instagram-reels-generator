import React, {createContext, useContext} from 'react';
import {AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {sans, mono} from '../../kit/fonts';
import type {CapLine} from './captions';

/**
 * V3 of the intro: same look as V2, but beat timings come from the captions prop
 * so any voice can drive it. V2 of the intro (V1, with orange/blue glows, a grid and a "52 tests" counter, is
 * preserved only as its render: out/k8s-claude/claude-k8s-final-captioned-v3.mp4).
 *
 * Motion-graphics intro for the k8s-claude voice-over cut.
 *
 * Background: the recording's first screen, blurred from the bottom up.
 *
 * Every beat lands on the word that names it (frames from the intro caption):
 *   "Keploy"        the Keploy logo springs in with a shockwave and a light sweep
 *   "Claude Code"   Keploy glides left, the Claude spark spins in with its wordmark
 *   "Kubernetes"    the wheel lands on the right, spinning; beams link all three
 *   "already have tests written"  the trio lifts, YAML test cards fly in
 *   last 18 frames  zoom-through blur into the first frame of the recording
 */

type Beats = {KEPLOY: number; CLAUDE: number; K8S: number; TESTS: number; INTRO_LINE: CapLine};
const BeatsCtx = createContext<Beats | null>(null);
const useBeats = () => useContext(BeatsCtx)!;
/** beat frames come from the voice's own word timings, so every voice stays in sync */
const beatsFrom = (captions: CapLine[]): Beats => {
  const INTRO_LINE = captions.find((l) => l.intro)!;
  const at = (word: string, fallback: number) =>
    INTRO_LINE.words.find((w) => w.word.replace(/[.,]$/, '') === word)?.at ?? fallback;
  return {KEPLOY: at('Keploy', 19), CLAUDE: at('Claude', 45), K8S: at('Kubernetes', 66), TESTS: at('already', 96), INTRO_LINE};
};

const ORANGE = '#F76B1C';
const BLUE = '#326CE5';
const CLAUDE_ORANGE = '#D97757';
const GREEN = '#22C55E';

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

const useSpring = (start: number, config = {damping: 14, stiffness: 120, mass: 0.8}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return spring({frame: frame - start, fps, config});
};

/**
 * Stage: a still of the recording's first screen, blurred from the bottom up
 * and dimmed, so the intro reads as the same place the recording opens on.
 */
const Backdrop: React.FC = () => {
  const fade = 'linear-gradient(to top, black 0%, black 45%, transparent 100%)';
  return (
    <AbsoluteFill style={{backgroundColor: '#000'}}>
      <Img src={staticFile('k8s-claude-vo/intro.png')} />
      <AbsoluteFill style={{WebkitMaskImage: fade, maskImage: fade}}>
        <Img src={staticFile('k8s-claude-vo/intro.png')} style={{filter: 'blur(14px)', transform: 'scale(1.04)'}} />
      </AbsoluteFill>
      <AbsoluteFill style={{background: 'linear-gradient(to top, rgba(0,0,0,0.6), rgba(0,0,0,0.15) 70%, rgba(0,0,0,0))'}} />
      {/* extra dim so the logos hold over the code */}
      <AbsoluteFill style={{backgroundColor: 'rgba(0,0,0,0.42)'}} />
    </AbsoluteFill>
  );
};

/** expanding glow ring on impact */
const Shockwave: React.FC<{start: number; color: string; x: number; y: number}> = ({start, color, x, y}) => {
  const frame = useCurrentFrame();
  const t = interpolate(frame, [start, start + 24], [0, 1], clamp);
  if (frame < start || t >= 1) return null;
  const size = 80 + t * 640;
  return (
    <div
      style={{
        position: 'absolute',
        left: x - size / 2,
        top: y - size / 2,
        width: size,
        height: size,
        borderRadius: 999,
        background: `radial-gradient(circle, transparent 58%, ${color} 66%, rgba(255,255,255,0.9) 68%, ${color} 70%, transparent 76%)`,
        opacity: (1 - t) * 0.9,
        mixBlendMode: 'screen',
      }}
    />
  );
};

const Keploy: React.FC<{x: number; y: number; scale: number}> = ({x, y, scale}) => {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const {KEPLOY, CLAUDE, K8S, TESTS, INTRO_LINE} = useBeats();
  const frame = useCurrentFrame();
  const s = useSpring(KEPLOY);
  const blur = interpolate(s, [0, 1], [18, 0]);
  const sweep = interpolate(frame, [KEPLOY + 6, KEPLOY + 26], [-40, 140], clamp);
  const W = 560;
  const H = (W * 211) / 654;
  const logo = staticFile('k8s-claude-vo/keploy-logo.svg');
  return (
    <div
      style={{
        position: 'absolute',
        left: x - W / 2,
        top: y - H / 2,
        width: W,
        height: H,
        transform: `scale(${scale * interpolate(s, [0, 1], [0.55, 1])})`,
        opacity: s,
        filter: `blur(${blur}px) drop-shadow(0 0 28px rgba(247,107,28,0.55))`,
      }}
    >
      <Img src={logo} style={{width: W, height: H}} />
      {/* light sweep, clipped to the logo shape */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `linear-gradient(105deg, transparent ${sweep - 18}%, rgba(255,255,255,0.85) ${sweep}%, transparent ${sweep + 18}%)`,
          WebkitMaskImage: `url(${logo})`,
          maskImage: `url(${logo})`,
          WebkitMaskSize: '100% 100%',
          maskSize: '100% 100%',
          mixBlendMode: 'screen',
        }}
      />
    </div>
  );
};

const Claude: React.FC<{x: number; y: number; scale: number}> = ({x, y, scale}) => {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const {KEPLOY, CLAUDE, K8S, TESTS, INTRO_LINE} = useBeats();
  // lands just after Keploy has cleared the centre
  const s = useSpring(CLAUDE + 5, {damping: 12, stiffness: 110, mass: 0.9});
  const rot = interpolate(s, [0, 1], [-160, 0]);
  const word = useSpring(CLAUDE + 10);
  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        transform: `translate(-50%, -50%) scale(${scale * interpolate(s, [0, 1], [0.4, 1])})`,
        opacity: s,
        display: 'flex',
        alignItems: 'center',
        gap: 22,
      }}
    >
      <Img
        src={staticFile('k8s-claude-vo/claude.svg')}
        style={{width: 128, height: 128, transform: `rotate(${rot}deg)`, filter: 'drop-shadow(0 0 26px rgba(217,119,87,0.75))'}}
      />
      <div
        style={{
          fontFamily: sans,
          fontWeight: 700,
          fontSize: 72,
          letterSpacing: -2,
          color: '#FFFFFF',
          opacity: word,
          transform: `translateX(${interpolate(word, [0, 1], [-24, 0])}px)`,
          whiteSpace: 'nowrap',
          textShadow: '0 4px 24px rgba(0,0,0,0.6)',
        }}
      >
        Claude Code
      </div>
    </div>
  );
};

const Kubernetes: React.FC<{x: number; y: number; scale: number}> = ({x, y, scale}) => {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const {KEPLOY, CLAUDE, K8S, TESTS, INTRO_LINE} = useBeats();
  const frame = useCurrentFrame();
  const s = useSpring(K8S, {damping: 11, stiffness: 120, mass: 0.8});
  const spin = interpolate(s, [0, 1], [-220, 0]) + Math.max(0, frame - K8S) * 0.9;
  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        transform: `translate(-50%, -50%) scale(${scale * interpolate(s, [0, 1], [0.3, 1])})`,
        opacity: s,
        display: 'flex',
        alignItems: 'center',
        gap: 20,
      }}
    >
      <Img
        src={staticFile('k8s-claude-vo/kubernetes.svg')}
        style={{width: 140, height: 136, transform: `rotate(${spin}deg)`, filter: 'drop-shadow(0 0 26px rgba(50,108,229,0.8))'}}
      />
    </div>
  );
};

/** a beam between two points with a travelling light pulse */
const Beam: React.FC<{x1: number; x2: number; y: number; start: number; color: string}> = ({x1, x2, y, start, color}) => {
  const frame = useCurrentFrame();
  const grow = interpolate(frame, [start, start + 12], [0, 1], clamp);
  const pulse = ((frame - start) % 30) / 30;
  if (frame < start) return null;
  const w = (x2 - x1) * grow;
  return (
    <>
      <div
        style={{
          position: 'absolute',
          left: x1,
          top: y - 1.5,
          width: w,
          height: 3,
          borderRadius: 3,
          background: `linear-gradient(90deg, transparent, ${color}, transparent)`,
          opacity: 0.6,
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: x1 + (x2 - x1) * pulse - 30,
          top: y - 4,
          width: 60,
          height: 8,
          borderRadius: 8,
          background: `radial-gradient(closest-side, #FFFFFF, ${color}, transparent)`,
          opacity: grow * interpolate(pulse, [0, 0.1, 0.9, 1], [0, 1, 1, 0]),
        }}
      />
    </>
  );
};

const CARDS = ['get-students-1.yaml', 'post-students-1.yaml', 'patch-student-1.yaml', 'delete-student-1.yaml'];

const TestCards: React.FC = () => {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const {KEPLOY, CLAUDE, K8S, TESTS, INTRO_LINE} = useBeats();
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return (
    <>
      {CARDS.map((c, i) => {
        const s = spring({frame: frame - (TESTS + i * 4), fps, config: {damping: 13, stiffness: 140}});
        const spread = (i - (CARDS.length - 1) / 2) * 400;
        const tilt = (i - (CARDS.length - 1) / 2) * 3;
        const check = spring({frame: frame - (TESTS + 12 + i * 4), fps, config: {damping: 10}});
        return (
          <div
            key={c}
            style={{
              position: 'absolute',
              left: 960 + spread,
              top: 620,
              transform: `translate(-50%, -50%) translateY(${interpolate(s, [0, 1], [260, 0])}px) rotate(${tilt * (1 - s) * 4 + tilt * 0.3}deg) scale(${interpolate(s, [0, 1], [0.7, 1])})`,
              opacity: s,
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              padding: '12px 16px',
              borderRadius: 14,
              background: 'rgba(18,20,28,0.72)',
              border: '1px solid rgba(255,255,255,0.14)',
              boxShadow: '0 18px 40px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.08)',
              backdropFilter: 'blur(8px)',
              fontFamily: mono,
              fontSize: 20,
              color: '#E6E9F2',
              whiteSpace: 'nowrap',
            }}
          >
            <span style={{color: ORANGE, fontWeight: 700}}>YAML</span>
            {c}
            <span
              style={{
                display: 'inline-flex',
                justifyContent: 'center',
                alignItems: 'center',
                width: 26,
                height: 26,
                borderRadius: 99,
                background: GREEN,
                color: '#04130A',
                fontSize: 17,
                fontWeight: 800,
                transform: `scale(${check})`,
              }}
            >
              ✓
            </span>
          </div>
        );
      })}
    </>
  );
};

/** the spoken line at the bottom, the same pill highlight as the rest of the video */
const IntroCaption: React.FC<{outAt: number}> = ({outAt}) => {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const {KEPLOY, CLAUDE, K8S, TESTS, INTRO_LINE} = useBeats();
  const frame = useCurrentFrame();
  const fade = interpolate(frame, [0, 6, outAt, outAt + 8], [0, 1, 1, 0], clamp);
  return (
    <AbsoluteFill style={{justifyContent: 'flex-end', alignItems: 'center', paddingBottom: 46}}>
      <div
        style={{
          opacity: fade,
          maxWidth: 1600,
          padding: '9px 16px',
          borderRadius: 12,
          background: 'rgba(0,0,0,0.45)',
          fontFamily: sans,
          fontSize: 36,
          fontWeight: 700,
          lineHeight: 1.35,
          letterSpacing: -0.3,
          textAlign: 'center',
          color: '#FFFFFF',
        }}
      >
        {INTRO_LINE.words.map((w, i) => {
          const live = frame >= w.at && frame < w.end;
          return (
            <span
              key={i}
              style={{
                display: 'inline-block',
                padding: '1px 8px',
                margin: '0 1px',
                borderRadius: 7,
                background: live ? '#FFFFFF' : 'transparent',
                color: live ? '#0B0B0F' : '#FFFFFF',
                textShadow: live ? 'none' : '0 0 2px rgba(0,0,0,0.9), 0 2px 6px rgba(0,0,0,0.5)',
                whiteSpace: 'nowrap',
              }}
            >
              {w.word}
            </span>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

export const IntroMotionV3: React.FC<{durationInFrames: number; captions: CapLine[]}> = ({durationInFrames, captions}) => {
  const beats = beatsFrom(captions);
  const {KEPLOY, CLAUDE, K8S, TESTS} = beats;
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // layout moves: Keploy centre -> left on "Claude"; trio lifts on "already"
  const slide = spring({frame: frame - (CLAUDE - 3), fps, config: {damping: 20, stiffness: 220}});
  const lift = spring({frame: frame - TESTS, fps, config: {damping: 16, stiffness: 100}});
  const rowY = interpolate(lift, [0, 1], [500, 410]);
  const rowScale = interpolate(lift, [0, 1], [1, 0.82]);
  const keployX = interpolate(slide, [0, 1], [960, 960 - 560 * rowScale]);
  const claudeX = 960 + 30 * rowScale;
  const k8sX = 960 + 560 * rowScale;

  // camera: slow push in, then zoom through blur into the recording
  const exitStart = durationInFrames - 18;
  const push = interpolate(frame, [0, exitStart], [1, 1.04], clamp);
  const through = interpolate(frame, [exitStart, durationInFrames], [0, 1], clamp);
  const camScale = push * (1 + through * through * 1.6);
  const camBlur = through * 22;
  const camOpacity = 1 - through;

  return (
    <BeatsCtx.Provider value={beats}>
    <AbsoluteFill>
      <Backdrop />
      <AbsoluteFill
        style={{
          transform: `scale(${camScale})`,
          filter: `blur(${camBlur}px)`,
          opacity: camOpacity,
        }}
      >
        <Shockwave start={KEPLOY} color={ORANGE} x={960} y={500} />
        <Shockwave start={CLAUDE + 5} color={CLAUDE_ORANGE} x={claudeX} y={rowY} />
        <Shockwave start={K8S} color={BLUE} x={k8sX} y={rowY} />
        <Beam x1={keployX + 230 * rowScale} x2={claudeX - 250 * rowScale} y={rowY} start={CLAUDE + 10} color={ORANGE} />
        <Beam x1={claudeX + 250 * rowScale} x2={k8sX - 90 * rowScale} y={rowY} start={K8S + 8} color={BLUE} />
        <Keploy x={keployX} y={rowY} scale={rowScale * interpolate(slide, [0, 1], [1, 0.62])} />
        <Claude x={claudeX} y={rowY} scale={rowScale * 0.82} />
        <Kubernetes x={k8sX} y={rowY} scale={rowScale} />
        <TestCards />
      </AbsoluteFill>
      {/* the recording's first frame fades up under the zoom, so the cut lands on it */}
      <AbsoluteFill style={{opacity: through}}>
        <Img src={staticFile('k8s-claude-vo/intro.png')} />
      </AbsoluteFill>
      <IntroCaption outAt={exitStart - 4} />
    </AbsoluteFill>
    </BeatsCtx.Provider>
  );
};
