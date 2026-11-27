import React from 'react';
import {AbsoluteFill, staticFile} from 'remotion';
import {loadFont} from '@remotion/google-fonts/Geist';
import {AgentTile, Check, T} from './kit';
import {ProdSystem, SYS_H, SYS_W} from './ProdSystem';

/**
 * YouTube-style thumbnail (1280x720) for the shadow testing film.
 * Loud on purpose: saturated Keploy orange, a sunburst, three huge words with
 * a heavy outline, and the film's own hero pair (production + its grey shadow)
 * with a big green check on the shadow.
 */
const {fontFamily: heavy} = loadFont('normal', {weights: ['900'], subsets: ['latin']});

const Outline: React.FC<{children: React.ReactNode; size: number; color?: string; stroke?: number; style?: React.CSSProperties}> = ({
  children,
  size,
  color = '#fff',
  stroke = 14,
  style,
}) => (
  <div
    style={{
      fontFamily: heavy,
      fontWeight: 900,
      fontSize: size,
      lineHeight: 0.9,
      letterSpacing: '-0.035em',
      color,
      WebkitTextStroke: `${stroke}px #120a05`,
      paintOrder: 'stroke fill',
      textShadow: '0 10px 0 #120a05, 0 18px 30px rgba(0,0,0,0.45)',
      whiteSpace: 'nowrap',
      ...style,
    }}
  >
    {children}
  </div>
);

export const ShadowThumb: React.FC = () => {
  const logoUrl = `url(${staticFile('shadow/keploy-logo.svg')})`;
  return (
    <AbsoluteFill style={{background: '#F76B1C', overflow: 'hidden'}}>
      {/* sunburst + light */}
      <AbsoluteFill
        style={{
          background:
            'repeating-conic-gradient(from 0deg at 72% 48%, rgba(255,255,255,0.13) 0deg 7deg, rgba(255,255,255,0) 7deg 18deg)',
        }}
      />
      <AbsoluteFill
        style={{
          background:
            'radial-gradient(circle at 72% 48%, rgba(255,236,150,0.95) 0%, rgba(250,190,60,0.55) 22%, rgba(247,107,28,0) 55%), radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0) 55%, rgba(110,30,0,0.55) 100%)',
        }}
      />

      {/* the shadow (grey copy), offset and tilted */}
      <div
        style={{
          position: 'absolute',
          left: 650,
          top: 250,
          width: SYS_W,
          height: SYS_H,
          transform: 'scale(0.66) rotate(4deg)',
          transformOrigin: '0 0',
          filter: 'drop-shadow(0 30px 40px rgba(60,20,0,0.45))',
        }}
      >
        <ProdSystem f={60} grey />
      </div>
      {/* production, in front */}
      <div
        style={{
          position: 'absolute',
          left: 600,
          top: 70,
          width: SYS_W,
          height: SYS_H,
          transform: 'scale(0.66) rotate(-5deg)',
          transformOrigin: '0 0',
          filter: 'drop-shadow(0 34px 44px rgba(60,20,0,0.5))',
        }}
      >
        <ProdSystem f={60} />
      </div>

      {/* labels on the two cards */}
      <div style={{position: 'absolute', left: 1000, top: 318, transform: 'rotate(-5deg)'}}>
        <Outline size={40} stroke={8} style={{textShadow: '0 5px 0 #120a05'}}>
          PROD
        </Outline>
      </div>
      <div style={{position: 'absolute', left: 1020, top: 590, transform: 'rotate(4deg)'}}>
        <Outline size={40} stroke={8} color="#E2E8F0" style={{textShadow: '0 5px 0 #120a05'}}>
          SHADOW
        </Outline>
      </div>

      {/* the payoff: a big check on the shadow */}
      <div
        style={{
          position: 'absolute',
          left: 1040,
          top: 420,
          width: 150,
          height: 150,
          borderRadius: 150,
          background: '#fff',
          boxShadow: '0 0 0 10px #120a05, 0 18px 40px rgba(0,0,0,0.45), 0 0 60px rgba(46,204,113,0.9)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transform: 'rotate(-8deg)',
        }}
      >
        <Check size={128} />
      </div>

      {/* the words */}
      <div style={{position: 'absolute', left: 44, top: 60, transform: 'rotate(-3deg)', transformOrigin: '0 0'}}>
        <Outline size={150}>SHADOW</Outline>
        <Outline size={150} style={{marginTop: 6}}>
          TEST
        </Outline>
        <div
          style={{
            display: 'inline-block',
            marginTop: 26,
            padding: '10px 22px 14px',
            background: '#FFE14D',
            border: '8px solid #120a05',
            borderRadius: 18,
            boxShadow: '0 10px 0 #120a05',
            transform: 'rotate(2deg)',
          }}
        >
          <div style={{fontFamily: heavy, fontWeight: 900, fontSize: 70, lineHeight: 1, letterSpacing: '-0.03em', color: '#120a05', whiteSpace: 'nowrap'}}>
            YOUR AI CODE
          </div>
        </div>
      </div>

      {/* agents under the words */}
      <div style={{position: 'absolute', left: 60, top: 560, width: 400, height: 100}}>
        {[
          {name: 'claude', color: '#D97757'},
          {name: 'cursor', color: '#0f172a'},
          {name: 'openai', color: '#0f172a'},
          {name: 'githubcopilot', color: '#0f172a'},
        ].map((a, i) => (
          <div key={a.name} style={{position: 'absolute', left: i * 92, top: 0, filter: 'drop-shadow(0 8px 0 #120a05)'}}>
            <AgentTile name={a.name} color={a.color} x={40} y={40} size={78} />
          </div>
        ))}
      </div>

      {/* Keploy on a white pill, so it holds over the glow */}
      <div
        style={{
          position: 'absolute',
          right: 30,
          top: 24,
          padding: '12px 20px',
          borderRadius: 18,
          background: '#fff',
          border: '6px solid #120a05',
          boxShadow: '0 7px 0 #120a05',
          transform: 'rotate(3deg)',
        }}
      >
        <div
          style={{
            width: 176,
            height: (176 * 211) / 654,
            background: T.ink,
            WebkitMaskImage: logoUrl,
            maskImage: logoUrl,
            WebkitMaskSize: '100% 100%',
            maskSize: '100% 100%',
          }}
        />
      </div>
      <div style={{position: 'absolute', inset: 0, pointerEvents: 'none', boxShadow: `inset 0 0 0 0 ${T.orange}`}} />
    </AbsoluteFill>
  );
};
