import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {enter} from '../../../../lib/anim';
import {CommentCta} from '../../../../kit/CommentCta';
import {LogoReveal} from '../../../../kit/LogoReveal';
import {GradText, Heading} from '../../../../kit/Text';
import {canvas, grad} from '../../../../theme';

/**
 * The close: the written headline back, and the logo doing the work.
 *
 * This is the one scene with no spoken caption. Every other beat puts the
 * sentence being said in the top slot; here the top slot holds the headline
 * the earlier cuts ended on, at the same y as every caption in the reel, so
 * the eye level holds even though the content changed.
 *
 * Two lines, not three or four, and neither of them is an orphan: "Catch what
 * breaks in your app" over "before it reaches your users." Both fit their row
 * at 58px inside the 936px column.
 *
 * "your users." is the animated half. It is wiped in left to right by a
 * clip-path opening from the right edge, which is the same move the wordmark
 * makes as it comes out from behind the mark, on the same easing. The wipe
 * cannot reflow the line because the text is laid out at full width from the
 * first frame and only the clip changes.
 *
 * Both halves of that line use grad.brandTextV, the VERTICAL brand ramp. With
 * the usual 135deg ramp each span gets a different diagonal slice and the join
 * between them is visible; a vertical ramp is identical at every x, so the two
 * spans match exactly across the cut between them.
 *
 * The logo is centred on the FRAME, both axes, rather than placed in the
 * content band: absolutely positioned at 50%/50% and pulled back by half its
 * own size. 260px tall, a little smaller than the 300 it was.
 */
/*
 * The wipe runs early in the beat. Until it completes, the line's visible half
 * sits left of centre, because the layout is set at full width from frame one
 * so that "before it reaches" can render normally in its final position rather
 * than sliding to make room. Finishing by frame 38 of 77 keeps that transient
 * short and leaves the finished line up for more than half the beat.
 */
const WIPE_AT = 16;
const WIPE_FOR = 24;

export const G11Payoff: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const wipe = interpolate(frame, [WIPE_AT, WIPE_AT + WIPE_FOR], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });

  return (
    <AbsoluteFill>
      {/* the headline, in the slot every caption occupies */}
      <div
        style={{
          position: 'absolute',
          /*
           * Nudged, not flush with capTop.
           *
           * A caption's first ink sits 18px below its box; a Heading's sits at
           * about 0.19 x its size, so at 58px this needs 18 - 11 = 7. Same
           * formula CapStage applies to its `heading` slot. Measured: captions
           * land at 318, and without the nudge this landed at 311.
           */
          top: canvas.capTop + Math.round(18 - 0.19 * 58),
          left: canvas.gutter,
          right: canvas.gutter,
          textAlign: 'center',
        }}
      >
        <div style={enter(frame, fps, 0)}>
          <Heading size={58}>Catch what breaks in your app</Heading>
        </div>
        <div
          style={{
            ...enter(frame, fps, 8),
            marginTop: 8,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'baseline',
          }}
        >
          <GradText size={58} g={grad.brandTextV}>
            before it reaches&nbsp;
          </GradText>
          {/* wiped in left to right, exactly as the wordmark is */}
          <div style={{clipPath: `inset(0 ${(1 - wipe) * 100}% 0 0)`}}>
            <GradText size={58} g={grad.brandTextV}>
              your users.
            </GradText>
          </div>
        </div>
      </div>

      {/* dead centre of the frame, both axes */}
      <div
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
        }}
      >
        <LogoReveal height={260} at={4} revealAt={20} revealFor={26} />
      </div>

      {/*
        The same line, directly under the logo rather than at the foot of the
        frame. The logo box is 260px tall and centred on the frame, so it ends
        at y=1090; this sits 56px under that.

        It waits for the wordmark. The reveal finishes at frame 46 and this
        arrives at 52, so the lockup resolves first and the ask lands on a
        finished logo instead of alongside a moving one.
      */}
      <CommentCta at={52} y={1146} size={31} />
    </AbsoluteFill>
  );
};
