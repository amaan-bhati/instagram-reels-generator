import React from 'react';
import {AbsoluteFill, Series} from 'remotion';
import {DotGrid} from '../../kit/DotGrid';
import {SafeZone} from '../../kit/SafeZone';
import {V0Intro} from './scenes/spoken-zara/V0Intro';
import {V1Hook} from './scenes/spoken-zara/V1Hook';
import {V2BlastEdit} from './scenes/spoken-zara/V2BlastEdit';
import {V3BlastBreak} from './scenes/spoken-zara/V3BlastBreak';
import {V4AiUsers} from './scenes/spoken-zara/V4AiUsers';
import {V5KeployUsers} from './scenes/spoken-zara/V5KeployUsers';
import {V6Record} from './scenes/spoken-zara/V6Record';
import {V7Generate} from './scenes/spoken-zara/V7Generate';
import {V8Replay} from './scenes/spoken-zara/V8Replay';
import {V9Verify} from './scenes/spoken-zara/V9Verify';
import {V10Payoff} from './scenes/spoken-zara/V10Payoff';
import {CAP} from './timelineZara';

export type ReelSpokenZaraProps = {safeZone?: boolean};

/**
 * "Zara" v12: 47.30s, 9:16.
 *
 * Same eleven beats and the same script as v11, re-timed to a different read.
 * This take breathes differently rather than uniformly faster, which is why
 * every scene had to be re-measured instead of scaled: the opening line got
 * LONGER (162 frames against 136) while the middle tightened hard (generate
 * 149 against 192, record 146 against 184). A single speed factor would have
 * put every cut in the wrong place.
 *
 * The layout also changed, and this is the visible difference from v11.
 *
 * The caption's first line now starts at y=210 in every one of the eleven
 * scenes, and the band holding it is reserved at a fixed height sized to the
 * tallest caption in the reel. The caption is the heading, and a heading that
 * lands at a different height each beat makes the eye hunt for it eleven
 * times.
 *
 * Content is top aligned 26px under that band rather than centred in the lower
 * frame. Centring was putting a screen's worth of white between the caption
 * and the diagram; anchored, the two read as one block and the eye barely
 * travels between them. It also makes the two blast beats line up across their
 * cut for free, with no shared offset for them to agree on.
 */
export const ReelSpokenZara: React.FC<ReelSpokenZaraProps> = ({safeZone = false}) => (
  <AbsoluteFill>
    <DotGrid />
    <Series>
      <Series.Sequence durationInFrames={CAP.intro}><V0Intro /></Series.Sequence>
      <Series.Sequence durationInFrames={CAP.hook}><V1Hook /></Series.Sequence>
      <Series.Sequence durationInFrames={CAP.blastEdit}><V2BlastEdit /></Series.Sequence>
      <Series.Sequence durationInFrames={CAP.blastBreak}><V3BlastBreak /></Series.Sequence>
      <Series.Sequence durationInFrames={CAP.aiUsers}><V4AiUsers /></Series.Sequence>
      <Series.Sequence durationInFrames={CAP.keployUsers}><V5KeployUsers /></Series.Sequence>
      <Series.Sequence durationInFrames={CAP.record}><V6Record /></Series.Sequence>
      <Series.Sequence durationInFrames={CAP.generate}><V7Generate /></Series.Sequence>
      <Series.Sequence durationInFrames={CAP.replay}><V8Replay /></Series.Sequence>
      <Series.Sequence durationInFrames={CAP.verify}><V9Verify /></Series.Sequence>
      <Series.Sequence durationInFrames={CAP.payoff}><V10Payoff /></Series.Sequence>
    </Series>
    <SafeZone show={safeZone} />
  </AbsoluteFill>
);
