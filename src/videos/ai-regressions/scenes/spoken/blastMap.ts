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
 * 298x176 rather than the 285x132 the earlier cuts used. Height stopped at 176
 * and not higher: at 210 the two rows of content inside a tile left a visible
 * pocket of empty card under them, which reads as an unfinished component
 * rather than as breathing room.
 */
export const TILE = {w: 298, h: 176, gap: 21, textScale: 1.4} as const;
export const SOURCE = 1;

/**
 * Both beats pin the map at the same offset, and they have to.
 *
 * Centring would put the map 116px lower in the first beat than in the second,
 * because the second one carries a tag and a headline underneath it. That jump
 * would land exactly on the cut, turning one continuous diagram into two.
 */
export const BLAST_PIN = 331;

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
