import React from 'react';
import {interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {breathe, settle} from '../lib/anim';
import {colors as C, grad, highlight, radius, shadow} from '../theme';
import {mono, sans} from './fonts';

export type TileState = 'ok' | 'edited' | 'broken';

export type Feature = {
  label: string;
  /** frame at which this tile flips to `broken`. Omit to stay as-is. */
  breaksAt?: number;
  state: TileState;
};

const TILE_W = 285;
const TILE_H = 132;
const GAP = 20;
const COLS = 3;
const MAP_W = TILE_W * COLS + GAP * (COLS - 1); // 895
const MAP_H = TILE_H * 2 + GAP; // 284

const look = (s: TileState) => {
  if (s === 'broken')
    return {bg: C.exposedBg, bd: 'rgba(220,38,38,0.42)', fg: C.exposed, icon: '✕', label: 'BROKEN'};
  if (s === 'edited')
    return {bg: 'rgba(242,106,33,0.10)', bd: 'rgba(242,106,33,0.45)', fg: C.orangeDeep, icon: '✎', label: 'AI EDITED'};
  return {bg: 'rgba(5,150,105,0.07)', bd: 'rgba(5,150,105,0.24)', fg: C.masked, icon: '✓', label: 'OK'};
};

/**
 * The blast-radius map. One AI edit ripples out and breaks features nobody
 * touched. This is the argument of the whole reel, made visual:
 * the change is local, the damage is not.
 */
export const FeatureMap: React.FC<{
  features: Feature[];
  /** index of the tile the AI edited: ripples originate here */
  source: number;
  /** frame the ripple lines start drawing */
  rippleAt: number;
  /**
   * 'skeleton' replaces the endpoint labels with shimmer bars.
   *
   * The status is the message here: three of six broke. The specific paths are
   * incidental example content, and a viewer reported reading those instead of
   * the headline. Skeletons keep the count and the colour legible while giving
   * the eye nothing to parse.
   */
  labelMode?: 'text' | 'skeleton';
  /**
   * Tile geometry. Defaults are the original 895x284 map, so every earlier
   * variant keeps its exact layout; the v11 cut passes bigger numbers to use
   * the vertical room the caption move freed up.
   */
  tileW?: number;
  tileH?: number;
  gap?: number;
  /** scales the type inside a tile along with the tile */
  textScale?: number;
}> = ({
  features,
  source,
  rippleAt,
  labelMode = 'text',
  tileW = TILE_W,
  tileH = TILE_H,
  gap = GAP,
  textScale = 1,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  /** the status label stops growing before it stops fitting. See below. */
  const labelScale = Math.min(textScale, 1.45);
  const mapW = tileW * COLS + gap * (COLS - 1);
  const mapH = tileH * 2 + gap;
  const pos = (i: number) => ({
    x: (i % COLS) * (tileW + gap),
    y: Math.floor(i / COLS) * (tileH + gap),
  });
  const center = (i: number) => {
    const p = pos(i);
    return {cx: p.x + tileW / 2, cy: p.y + tileH / 2};
  };

  const state = (f: Feature): TileState =>
    f.breaksAt !== undefined && frame >= f.breaksAt ? 'broken' : f.state;

  const src = center(source);

  return (
    <div style={{position: 'relative', width: mapW, height: mapH}}>
      {/*
        The shockwave. Centre-to-centre connector lines read badly here: the
        tiles sit on top of them: so the blast radius is drawn literally:
        rings expanding out of the edited tile, with each feature flipping to
        broken as the wave reaches it.
      */}
      <svg
        width={mapW}
        height={mapH}
        style={{position: 'absolute', inset: 0, overflow: 'visible', pointerEvents: 'none'}}
      >
        {[0, 18].map((off) => {
          const r = interpolate(frame, [rippleAt + off, rippleAt + off + 88], [0, 660], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          });
          const o = interpolate(frame, [rippleAt + off, rippleAt + off + 30, rippleAt + off + 88], [0, 0.5, 0], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          });
          return (
            <circle
              key={off}
              cx={src.cx}
              cy={src.cy}
              r={r}
              fill="none"
              stroke={C.orange}
              strokeWidth={6}
              opacity={o}
            />
          );
        })}
      </svg>

      {features.map((f, i) => {
        const s = state(f);
        const l = look(s);
        const flipped = f.breaksAt !== undefined && frame >= f.breaksAt;
        // a short shake as the tile flips to broken
        const k = flipped ? settle(frame, fps, f.breaksAt) : 1;
        const shake = flipped ? Math.sin((frame - (f.breaksAt ?? 0)) * 1.2) * (1 - k) * 7 : 0;
        const pulse = s === 'edited' ? breathe(frame, fps, 1.5) : 0;
        const p = pos(i);
        return (
          <div
            key={f.label}
            style={{
              position: 'absolute',
              left: p.x,
              top: p.y,
              width: tileW,
              height: tileH,
              background: l.bg,
              border: `2px solid ${l.bd}`,
              borderRadius: radius.md,
              boxShadow:
                s === 'edited'
                  ? `0 0 ${10 + pulse * 22}px rgba(242,106,33,${0.18 + pulse * 0.3}), ${highlight}`
                  : `${shadow.soft}, ${highlight}`,
              transform: `translateX(${shake}px)`,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              gap: 12 * textScale,
              padding: `0 ${Math.round(24 * textScale)}px`,
            }}
          >
            {labelMode === 'skeleton' ? (
              <span
                style={{
                  display: 'block',
                  width: (108 + ((i * 37) % 62)) * textScale,
                  height: 13 * textScale,
                  borderRadius: 99,
                  background: grad.skeleton,
                  backgroundSize: '320% 100%',
                  backgroundPosition: `${((frame * 3 + i * 60) % 320) - 110}% 0`,
                }}
              />
            ) : (
              <span
                style={{fontFamily: mono, fontSize: 23 * textScale, fontWeight: 500, color: C.text}}
              >
                {f.label}
              </span>
            )}
            {/*
              The status row scales more slowly than the tile does.
              At the full textScale "AI EDITED" plus its glyph came to 307px
              inside a 298px tile and wrapped onto two lines, which reads as a
              layout bug rather than as a bigger label. Capped at 1.45 it fits
              on one line at any tile size this component is used at.
            */}
            <span
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10 * labelScale,
                whiteSpace: 'nowrap',
              }}
            >
              <span
                style={{fontFamily: sans, fontSize: 24 * labelScale, fontWeight: 700, color: l.fg}}
              >
                {l.icon}
              </span>
              <span
                style={{
                  fontFamily: sans,
                  fontSize: 21 * labelScale,
                  fontWeight: 700,
                  letterSpacing: 1,
                  color: l.fg,
                  whiteSpace: 'nowrap',
                }}
              >
                {l.label}
              </span>
            </span>
          </div>
        );
      })}
    </div>
  );
};

export const MAP_WIDTH = MAP_W;
