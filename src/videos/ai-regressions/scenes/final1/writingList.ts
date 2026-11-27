import type {WrittenRow} from '../../../../kit/WritingList';

/**
 * One list of tests, written across TWO scenes.
 *
 * The AI is still writing when the first beat cuts, and it finishes on the
 * second. So the geometry and the row set live here, shared, and each scene
 * passes the slice of it that exists by then.
 *
 * Continuity comes for free from the layout: both scenes top-align their
 * content under the caption and the list is the first child in each, so row 1
 * sits at the same y in both. The rows already written are handed to the second
 * scene with a NEGATIVE `at`, which puts their entrance spring past its settle
 * point on frame zero: present, and not re-animating.
 *
 * The cursor follows suit. `WritingList` derives its position from how many
 * rows have landed, so it ends the first beat pointing at row 4 and starts the
 * second one there too, with no jump to hide.
 */
export const ROW_H = 90;
export const GAP = 18;

/**
 * ONE CADENCE, unbroken across the cut.
 *
 * A 12 frame step, which is what "slightly slower" came to: the earlier cut ran
 * 7 and the cursor read as a twitch rather than as something scrolling down a
 * file.
 *
 * The step has to be continuous in ABSOLUTE frames, and getting that wrong is
 * what put a visible stall at the cut. The first beat is 64 frames long, so
 * rows at 6, 18, 30, 42, 54 all belong to it: five, not four. Row 6 then falls
 * at absolute 66 and row 7 at 78, which are frames 2 and 14 of the second beat.
 *
 *   absolute:  6  18  30  42  54 | 66  78
 *   beat:      intro ---------- | hook
 *   local:     6  18  30  42  54 |  2  14
 *
 * Splitting after row 4 instead left row 5 arriving at absolute 66 while row 4
 * had landed at 42: a 24 frame hole, right on the cut, which is exactly where a
 * pause is most obvious.
 */
const STEP = 12;
const FIRST_AT = 6;
/** frames in the intro beat, from timelineFinal1. Rows past this belong to the hook. */
const INTRO_FRAMES = 64;

const W_ALL = [0.68, 0.52, 0.79, 0.44, 0.63, 0.74, 0.57];
const ABS = W_ALL.map((_, i) => FIRST_AT + i * STEP);

/** rows whose onset falls inside the first beat */
export const WRITTEN_FIRST: WrittenRow[] = W_ALL.filter((_, i) => ABS[i] < INTRO_FRAMES).map(
  (w, i) => ({at: ABS[i], w}),
);

/**
 * The whole list as the second beat sees it. Rows already written carry a
 * NEGATIVE onset, which puts their entrance spring past its settle point on
 * frame zero: present, and not re-animating. The rest keep the same absolute
 * cadence, shifted into this beat's local time.
 */
export const WRITTEN_ALL: WrittenRow[] = W_ALL.map((w, i) => ({
  at: ABS[i] < INTRO_FRAMES ? -40 : ABS[i] - INTRO_FRAMES,
  w,
}));

/** frame, in the second beat, at which the last row has finished springing */
export const WRITTEN_DONE =
  Math.max(...WRITTEN_ALL.map((r) => r.at)) + 20;

/** height of the finished list, reserved in both scenes so nothing shifts */
export const LIST_H = WRITTEN_ALL.length * ROW_H + (WRITTEN_ALL.length - 1) * GAP;
