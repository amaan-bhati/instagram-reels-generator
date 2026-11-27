import React from 'react';
import {AbsoluteFill, Series} from 'remotion';
import {DotGrid} from '../../kit/DotGrid';
import {SafeZone} from '../../kit/SafeZone';
import {F0Intro} from './scenes/final0/F0Intro';
import {F1Hook} from './scenes/final0/F1Hook';
import {F2Blast} from './scenes/final0/F2Blast';
import {F3AiUsers} from './scenes/final0/F3AiUsers';
import {F4Question} from './scenes/final0/F4Question';
import {F5KeployUsers} from './scenes/final0/F5KeployUsers';
import {F6Record} from './scenes/final0/F6Record';
import {F7Generate} from './scenes/final0/F7Generate';
import {F8Replay} from './scenes/final0/F8Replay';
import {F9Verify} from './scenes/final0/F9Verify';
import {F10Payoff} from './scenes/final0/F10Payoff';
import {CAP} from './timelineFinal0';

export type ReelFinal0Props = {safeZone?: boolean};

/**
 * "final-voice-0" v13: 44.10s, 9:16.
 *
 * The take that records the rewritten script, which changes the shape of the
 * reel in two places rather than just its speed:
 *
 * - The blast is ONE sentence again ("One feature added or updated by the AI,
 *   three others broke..."), so it is one scene that changes partway through
 *   instead of two rendering the same map. The shockwave is placed on the
 *   measured word onsets: the map stays calm until "three" at frame 77.
 *
 * - "Something has to think of the missed cases to fix that." is now its own
 *   sentence, so there is a new beat between the problem and Keploy. It shows
 *   the five users AI reached still joined to the hub and the ones it never
 *   considered faint and unconnected around them.
 *
 * And the two beats that had to carry static headings in the previous take are
 * back on spoken captions with word highlighting, because this recording says
 * the rewritten lines: "So Keploy learns and understands your app's traffic."
 * and "Keploy then safely observes your app's live traffic and the network
 * calls it made to turn them into test cases."
 *
 * Every scene length is a measured sentence duration, so the eleven cuts fall
 * in the eleven pauses. Four beats were retimed internally for the shorter
 * read: the intro's rows to a 7 frame step, verify's to 5, and the aiUsers tag
 * and the record hub earlier.
 */
export const ReelFinal0: React.FC<ReelFinal0Props> = ({safeZone = false}) => (
  <AbsoluteFill>
    <DotGrid />
    <Series>
      <Series.Sequence durationInFrames={CAP.intro}><F0Intro /></Series.Sequence>
      <Series.Sequence durationInFrames={CAP.hook}><F1Hook /></Series.Sequence>
      <Series.Sequence durationInFrames={CAP.blast}><F2Blast /></Series.Sequence>
      <Series.Sequence durationInFrames={CAP.aiUsers}><F3AiUsers /></Series.Sequence>
      <Series.Sequence durationInFrames={CAP.question}><F4Question /></Series.Sequence>
      <Series.Sequence durationInFrames={CAP.keployUsers}><F5KeployUsers /></Series.Sequence>
      <Series.Sequence durationInFrames={CAP.record}><F6Record /></Series.Sequence>
      <Series.Sequence durationInFrames={CAP.generate}><F7Generate /></Series.Sequence>
      <Series.Sequence durationInFrames={CAP.replay}><F8Replay /></Series.Sequence>
      <Series.Sequence durationInFrames={CAP.verify}><F9Verify /></Series.Sequence>
      <Series.Sequence durationInFrames={CAP.payoff}><F10Payoff /></Series.Sequence>
    </Series>
    <SafeZone show={safeZone} />
  </AbsoluteFill>
);
