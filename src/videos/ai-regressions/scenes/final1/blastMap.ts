import type {Feature} from '../../../../kit/FeatureMap';

/**
 * One map, two beats.
 *
 * The voiceover splits what used to be a single scene into two measured lines:
 * "One feature added or updated by the AI." then "Three others broke due to
 * the blast radius and regressions shipped." So the map is rendered twice at
 * identical geometry, first with nothing broken and then with the shockwave
 * running, and the cut between them is invisible. The viewer sees one diagram
 * that changes rather than two diagrams.
 *
 * Geometry is shared here so the two scenes cannot drift apart.
 */
/*
 * 298x224 rather than the 285x132 the earlier cuts used, with the type inside
 * scaled to match. Growing the tile alone was what left a pocket of empty card
 * under its two rows of content and read as an unfinished component; growing
 * the type with it is what makes the extra height read as the tile being
 * bigger rather than emptier.
 */
export const TILE = {w: 298, h: 224, gap: 21, textScale: 1.7} as const;
export const SOURCE = 1;

/*
 * Continuity across the cut is now free. Content is top aligned under the
 * caption, so both beats place the map at the same y without either of them
 * having to know the other's total height. The shared pin offset this used to
 * need is gone.
 */

/** the calm state: one tile edited, everything else fine */
export const CALM: Feature[] = [
  {label: 'a', state: 'ok'},
  {label: 'b', state: 'edited'},
  {label: 'c', state: 'ok'},
  {label: 'd', state: 'ok'},
  {label: 'e', state: 'ok'},
  {label: 'f', state: 'ok'},
];

/** the same six, with three of them going down as the wave reaches them */
export const BREAKING: Feature[] = [
  {label: 'a', state: 'ok', breaksAt: 20},
  {label: 'b', state: 'edited'},
  {label: 'c', state: 'ok', breaksAt: 32},
  {label: 'd', state: 'ok'},
  {label: 'e', state: 'ok', breaksAt: 44},
  {label: 'f', state: 'ok'},
];
