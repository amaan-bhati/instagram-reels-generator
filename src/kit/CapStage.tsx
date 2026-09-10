import React from 'react';
import {AbsoluteFill} from 'remotion';
import {canvas, stageTop} from '../theme';
import {SpokenCaption, type SpokenWord} from './SpokenCaption';

/**
 * The v11 scene frame: spoken caption at the top, everything else below it.
 *
 * Two fixed bands, and both being fixed is the whole point.
 *
 * The caption band is reserved at `canvas.capBand` whether the line runs to
 * two rows or three, so content below it starts at the same y in every scene
 * and nothing steps up or down across a cut. The caption is top aligned inside
 * the band for the same reason: the first row of type lands in one place for
 * all eleven beats.
 *
 * The content band runs from `stageTop` to `canvas.stageFloor`, which is
 * 1264px. The old `Stage` gave a diagram roughly 870 after the heading took
 * its share. That extra 45% is what the request was actually asking for, and
 * it comes from the caption no longer being burned in at the bottom.
 *
 * Content is top aligned. Centring it in the 1200px lower half was what put a
 * screen's worth of white between the caption and the diagram, and it also
 * walked any progressively arriving block up the screen while the viewer was
 * reading it. Anchored just under the caption, neither happens: the two read
 * as one block and nothing moves as rows land.
 */
export const CapStage: React.FC<{
  words: SpokenWord[];
  capSize?: number;
  capWidth?: number;
  /** 'reveal' slides words in left to right. See SpokenCaption. */
  capMode?: 'read' | 'reveal';
  /** words per caption row, from scripts-cap-lines.mjs */
  capLines?: number[];
  /**
   * A written heading INSTEAD of the spoken caption, for a beat whose on-screen
   * copy deliberately differs from the recording.
   *
   * When the two do not match there is nothing honest to highlight, so this
   * renders plain type in the same slot rather than lighting words the voice
   * never says.
   *
   * It needs a nudge to keep the eye level, because the two land their ink at
   * different depths inside the same box. A caption puts its first ink 18px
   * down whatever its size (lineHeight 1.42 plus 4px of word padding, which
   * happens to hold near-constant across 44 to 50px); a Heading puts its ink
   * at roughly 0.19 x its font size (measured: 7px at 40, 8px at 44, 11px at
   * 58). So the nudge is 18 minus that, and `headingSize` is what lets this be
   * computed rather than guessed per scene.
   */
  heading?: React.ReactNode;
  /** font size of `heading`, used only to align its ink to the caption's */
  headingSize?: number;
  gap?: number;
  /**
   * Content is top aligned by default, which is what keeps it up against the
   * caption. Pass pin={false} only for a block that genuinely wants the whole
   * lower frame to itself.
   */
  pin?: boolean;
  /**
   * With `pin`, how far down the band to pin it. Set this to
   * (CAP_STAGE.height - finalHeight) / 2 and the block ends up where centring
   * would have put it, without moving to get there.
   */
  pinAt?: number;
  children: React.ReactNode;
}> = ({
  words,
  capSize = 44,
  capWidth = 936,
  capMode = 'read',
  capLines,
  heading,
  headingSize = 46,
  gap = 24,
  pin = true,
  pinAt = 0,
  children,
}) => (
  <AbsoluteFill>
    <div
      style={{
        position: 'absolute',
        top: canvas.capTop,
        left: canvas.gutter,
        right: canvas.gutter,
        height: canvas.capBand,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'flex-start',
      }}
    >
      {heading ? (
        <div style={{width: capWidth, marginTop: Math.round(18 - 0.19 * headingSize)}}>
          {heading}
        </div>
      ) : (
        <SpokenCaption
          words={words}
          size={capSize}
          width={capWidth}
          mode={capMode}
          lines={capLines}
        />
      )}
    </div>

    <div
      style={{
        position: 'absolute',
        top: stageTop,
        left: canvas.gutter,
        right: canvas.gutter,
        height: canvas.stageFloor - stageTop,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: pin ? 'flex-start' : 'center',
        paddingTop: pin ? pinAt : 0,
        gap,
      }}
    >
      {children}
    </div>
  </AbsoluteFill>
);

/** Where the content band starts and ends, for scenes that need the numbers. */
export const CAP_STAGE = {
  top: stageTop,
  bottom: canvas.stageFloor,
  height: canvas.stageFloor - stageTop,
  width: canvas.width - canvas.gutter * 2,
} as const;
