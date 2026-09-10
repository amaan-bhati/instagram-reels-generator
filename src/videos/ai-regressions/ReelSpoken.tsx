import React from 'react';
import {AbsoluteFill, Series} from 'remotion';
import {DotGrid} from '../../kit/DotGrid';
import {SafeZone} from '../../kit/SafeZone';
import {Z0Intro} from './scenes/spoken/Z0Intro';
import {Z1Hook} from './scenes/spoken/Z1Hook';
import {Z2BlastEdit} from './scenes/spoken/Z2BlastEdit';
import {Z3BlastBreak} from './scenes/spoken/Z3BlastBreak';
import {Z4AiUsers} from './scenes/spoken/Z4AiUsers';
import {Z5KeployUsers} from './scenes/spoken/Z5KeployUsers';
import {Z6Record} from './scenes/spoken/Z6Record';
import {Z7Generate} from './scenes/spoken/Z7Generate';
import {Z8Replay} from './scenes/spoken/Z8Replay';
import {Z9Verify} from './scenes/spoken/Z9Verify';
import {Z10Payoff} from './scenes/spoken/Z10Payoff';
import {CAP} from './timelineCaptions';

export type ReelSpokenProps = {safeZone?: boolean};

/**
 * "Spoken" v11: 53.53s, 9:16. The cut where the screen says what the voice says.
 *
 * Three structural changes from v10, all of them the same note answered three
 * ways: there was too much to read at a glance.
 *
 * 1. NO HEADINGS. Every scene's top line is now the sentence being spoken,
 *    with the current word lit in a light orange wash. The headings and the
 *    voiceover were saying different things, and in four seconds neither
 *    landed. Word onsets come from whisper.cpp token timings, so the highlight
 *    is measured off this exact recording rather than eased between guesses.
 *
 * 2. NO BOTTOM CAPTIONS, which is what pays for the layout. With the spoken
 *    line at the top there is nothing to protect at the bottom, so the content
 *    floor moved from y=1180 to y=1670 and every diagram grew into it: the
 *    dependency flow is 936px tall against 530, the blast map's tiles went
 *    from 285x132 to 298x210, and the Keploy persona graph is 1010px tall.
 *
 * 3. LESS COPY. Six chips, four caption lines, two descriptions and a status
 *    pill are gone. What is left is what the picture cannot say by itself: one
 *    tag on the blast beat (because without it the viewer assumes CI caught
 *    this), one on the AI beat, two section labels, and the failure banner.
 *
 * Scene lengths are the eleven measured sentence durations, so the eleven cuts
 * fall in the eleven pauses. The blast beat is two scenes here rather than one
 * because the recording splits it into two sentences; they render the same map
 * at identical geometry, so the cut between them is invisible.
 */
export const ReelSpoken: React.FC<ReelSpokenProps> = ({safeZone = false}) => (
  <AbsoluteFill>
    <DotGrid />
    <Series>
      <Series.Sequence durationInFrames={CAP.intro}><Z0Intro /></Series.Sequence>
      <Series.Sequence durationInFrames={CAP.hook}><Z1Hook /></Series.Sequence>
      <Series.Sequence durationInFrames={CAP.blastEdit}><Z2BlastEdit /></Series.Sequence>
      <Series.Sequence durationInFrames={CAP.blastBreak}><Z3BlastBreak /></Series.Sequence>
      <Series.Sequence durationInFrames={CAP.aiUsers}><Z4AiUsers /></Series.Sequence>
      <Series.Sequence durationInFrames={CAP.keployUsers}><Z5KeployUsers /></Series.Sequence>
      <Series.Sequence durationInFrames={CAP.record}><Z6Record /></Series.Sequence>
      <Series.Sequence durationInFrames={CAP.generate}><Z7Generate /></Series.Sequence>
      <Series.Sequence durationInFrames={CAP.replay}><Z8Replay /></Series.Sequence>
      <Series.Sequence durationInFrames={CAP.verify}><Z9Verify /></Series.Sequence>
      <Series.Sequence durationInFrames={CAP.payoff}><Z10Payoff /></Series.Sequence>
    </Series>
    <SafeZone show={safeZone} />
  </AbsoluteFill>
);
