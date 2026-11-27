import React from 'react';
import {AbsoluteFill, Series} from 'remotion';
import {DotGrid} from '../../kit/DotGrid';
import {CommentCta} from '../../kit/CommentCta';
import {SafeZone} from '../../kit/SafeZone';
import {G0Intro} from './scenes/final1/G0Intro';
import {G1Hook} from './scenes/final1/G1Hook';
import {G2BlastEdit} from './scenes/final1/G2BlastEdit';
import {G3BlastBreak} from './scenes/final1/G3BlastBreak';
import {G4AiUsers} from './scenes/final1/G4AiUsers';
import {G5Question} from './scenes/final1/G5Question';
import {G6KeployUsers} from './scenes/final1/G6KeployUsers';
import {G7Record} from './scenes/final1/G7Record';
import {G8Generate} from './scenes/final1/G8Generate';
import {G9Replay} from './scenes/final1/G9Replay';
import {G10Verify} from './scenes/final1/G10Verify';
import {G11Payoff} from './scenes/final1/G11Payoff';
import {CAP, TOTAL_CAP} from './timelineFinal1';

export type ReelFinal1Props = {safeZone?: boolean};

/**
 * "final-voice-1" v14: 51.53s, 9:16. Same voice as v13, read slower.
 *
 * Slower is not the same as stretched, and this take proves it: the pauses fall
 * in different places, so it has TWELVE sentences where v13 had eleven.
 *
 * - "Your app is going to break in production." is its own sentence now, and
 *   only 64 frames of it. That beat carries the failure banner alone: the
 *   banner IS the line, and seven skeleton rows plus a banner needs about 100
 *   frames to read.
 *
 * - Which puts the AI writing list in the HOOK, where the sentence that
 *   mentions writing tests with AI now lives. That sentence runs 25 words over
 *   7.47s and says two things in order, so the beat has two phases and the
 *   switch sits on the measured onset of "your" at frame 78. The caption's
 *   first row happens to end at the same clause, because the line-break scorer
 *   independently chose eight words for it.
 *
 * - The blast is two beats again, as it was in the Zara take, since this read
 *   puts a full stop after "by the AI." Both are top aligned, so the map lands
 *   at the same y in each and the cut between them is invisible.
 *
 * Eight beats were retimed to fill the extra room rather than finish early and
 * stall: the persona spokes spread, the record hub lands at 60 instead of 44,
 * the generated cards arrive on a wider stagger, and the verification rows go
 * back to a 7 frame cadence from the 5 the faster read needed.
 */
export const ReelFinal1: React.FC<ReelFinal1Props> = ({safeZone = false}) => (
  <AbsoluteFill>
    <DotGrid />
    <Series>
      <Series.Sequence durationInFrames={CAP.intro}><G0Intro /></Series.Sequence>
      <Series.Sequence durationInFrames={CAP.hook}><G1Hook /></Series.Sequence>
      <Series.Sequence durationInFrames={CAP.blastEdit}><G2BlastEdit /></Series.Sequence>
      <Series.Sequence durationInFrames={CAP.blastBreak}><G3BlastBreak /></Series.Sequence>
      <Series.Sequence durationInFrames={CAP.aiUsers}><G4AiUsers /></Series.Sequence>
      <Series.Sequence durationInFrames={CAP.question}><G5Question /></Series.Sequence>
      <Series.Sequence durationInFrames={CAP.keployUsers}><G6KeployUsers /></Series.Sequence>
      <Series.Sequence durationInFrames={CAP.record}><G7Record /></Series.Sequence>
      <Series.Sequence durationInFrames={CAP.generate}><G8Generate /></Series.Sequence>
      <Series.Sequence durationInFrames={CAP.replay}><G9Replay /></Series.Sequence>
      <Series.Sequence durationInFrames={CAP.verify}><G10Verify /></Series.Sequence>
      <Series.Sequence durationInFrames={CAP.payoff}><G11Payoff /></Series.Sequence>
    </Series>

    {/*
      The call to action, running under every beat.
      Outside the Series on purpose, so it reads absolute frames and holds one
      position for the whole reel instead of restarting each scene. It sits
      below canvas.stageFloor, in the band the layout already keeps clear, so
      it cannot collide with a diagram however tall that beat is.

      It steps aside for the payoff, which carries its own copy of the line
      directly under the logo. Two of them on screen at once would be the same
      sentence twice.
    */}
    <CommentCta at={16} hideFrom={TOTAL_CAP - CAP.payoff} />

    <SafeZone show={safeZone} />
  </AbsoluteFill>
);
