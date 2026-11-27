import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {enter} from '../../../../lib/anim';
import {CapStage, CAP_STAGE} from '../../../../kit/CapStage';
import {Lens} from '../../../../kit/Camera';
import {Chip} from '../../../../kit/Chip';
import {DotRow, PipelineStep} from '../../../../kit/Pipeline';
import {FailureBanner} from '../../../../kit/TestRunStack';
import {WritingList} from '../../../../kit/WritingList';
import {CAP_LINES} from '../../capLinesFinal1';
import {CAP} from '../../timelineFinal1';
import {W} from '../../wordsFinal1';
import {GAP, LIST_H, ROW_H, WRITTEN_ALL, WRITTEN_DONE} from './writingList';

/**
 * The long beat: 25 words over 7.47s, saying two things in order.
 *
 * "If you're still writing the tests with AI," then "your AI wrote the feature,
 * wrote the tests based on the code it wrote, and shipped it."
 *
 * So the visual has two phases and the switch sits on the measured word onset
 * rather than at a halfway mark: "your" begins at frame 78, so the list holds
 * until then and the pipeline takes over after. The caption breaks at the same
 * place, because the line-break scorer independently gave its first row eight
 * words, which is that clause.
 *
 * THE BANNER IS THE POINT OF THIS BEAT, and its timing is the whole fix. The
 * list arrives from the previous scene with five rows down, finishes writing at
 * frame 34, and only then does "N number of features broke in production" land
 * underneath it. Written first, broken second: that ordering is what makes it
 * read as a consequence instead of a caption.
 *
 * The banner BELONGS TO THE LIST PHASE, and leaves with it. It fades on the
 * same cross-fade that swaps the list for the pipeline, so it is on screen for
 * the writing and gone by the time the build steps are up. Carrying it into the
 * pipeline made it read as a standing verdict on a beat that had moved on to
 * something else.
 *
 * It still holds its space in the column while faded, so the slot above it
 * cannot drift when it goes.
 */
const PHASE = 78;
const FADE = 12;
/** the last row settles at WRITTEN_DONE, so the banner lands just after */
const BANNER_AT = WRITTEN_DONE - 4;

export const G1Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const toPipeline = interpolate(frame, [PHASE - FADE / 2, PHASE + FADE / 2], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill>
      <CapStage words={W.hook} capSize={36} capLines={CAP_LINES.hook} gap={38}>
        <Lens duration={CAP.hook} zoom={0.018} origin="50% 34%">
          {/* the swapping slot, fixed at the finished list's height */}
          <div style={{position: 'relative', width: CAP_STAGE.width, height: LIST_H}}>
            <div style={{position: 'absolute', inset: 0, opacity: 1 - toPipeline}}>
              <WritingList
                rows={WRITTEN_ALL}
                width={CAP_STAGE.width}
                rowHeight={ROW_H}
                gap={GAP}
              />
            </div>

            <div
              style={{
                position: 'absolute',
                inset: 0,
                opacity: toPipeline,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                gap: 40,
              }}
            >
              <div style={enter(frame, fps, PHASE + 2)}>
                <PipelineStep
                  label="build"
                  startAt={PHASE + 8}
                  fillFrames={26}
                  width={CAP_STAGE.width}
                  big
                  detail={<Chip label="succeeded" tone="pass" size={32} />}
                />
              </div>
              <div style={enter(frame, fps, PHASE + 10)}>
                <PipelineStep
                  label="12 tests passed"
                  startAt={PHASE + 40}
                  fillFrames={52}
                  width={CAP_STAGE.width}
                  big
                  detail={<DotRow n={12} startAt={PHASE + 42} step={4} size={21} />}
                />
              </div>
              <div style={enter(frame, fps, PHASE + 18)}>
                <PipelineStep
                  label="deployed"
                  startAt={PHASE + 98}
                  fillFrames={24}
                  width={CAP_STAGE.width}
                  big
                  detail={<Chip label="production" tone="brand" size={32} />}
                />
              </div>
            </div>
          </div>
        </Lens>

        {/* fades out with the list it belongs to, but keeps its space */}
        <div style={{opacity: 1 - toPipeline}}>
          <FailureBanner
            label="N number of features broke in production"
            at={BANNER_AT}
            width={CAP_STAGE.width}
          />
        </div>
      </CapStage>
    </AbsoluteFill>
  );
};
