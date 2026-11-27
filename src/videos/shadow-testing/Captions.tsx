import React from 'react';
import {useCurrentFrame} from 'remotion';
import {geist, pr, T} from './kit';
import CAPS from './captions.json';

type Word = {word: string; at: number; end: number};
type Chunk = {from: number; to: number; words: Word[]};

/**
 * Spoken captions in the bottom band, one short phrase at a time.
 * Same reading model as the earlier reels (kit/SpokenCaption, 'read' mode):
 * the whole phrase is present, unspoken words sit back in slate, the word
 * being said gets the light orange wash. Every word keeps the same box on
 * every frame, so lighting a word never reflows the line.
 */
export const Captions: React.FC = () => {
  const f = useCurrentFrame();
  const chunks = CAPS as Chunk[];
  const c = chunks.find((k) => f >= k.from && f < k.to);
  if (!c) return null;
  const o = Math.min(pr(f, c.from, c.from + 5), 1 - pr(f, c.to - 4, c.to));
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 962, display: 'flex', justifyContent: 'center', opacity: o}}>
      <div
        style={{
          padding: '10px 18px',
          borderRadius: 20,
          background: 'rgba(255,255,255,0.86)',
          boxShadow: '0 10px 30px -18px rgba(15,23,42,0.25)',
          border: `1px solid ${T.s200}`,
          fontFamily: geist,
          fontWeight: 600,
          fontSize: 40,
          letterSpacing: '-0.015em',
          lineHeight: 1.3,
          whiteSpace: 'nowrap',
        }}
      >
        {c.words.map((w, i) => {
          const live = f >= w.at && f < Math.max(w.end, w.at + 4);
          const spoken = f >= w.end;
          return (
            <span
              key={i}
              style={{
                display: 'inline-block',
                padding: '2px 9px',
                margin: '0 1px',
                borderRadius: 10,
                background: live ? 'rgba(247,107,28,0.18)' : 'transparent',
                color: live || spoken ? T.ink : T.s400,
              }}
            >
              {w.word}
            </span>
          );
        })}
      </div>
    </div>
  );
};
