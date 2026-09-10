import React from 'react';
import {AbsoluteFill} from 'remotion';
import {CapStage} from '../../../../kit/CapStage';
import {LogoReveal} from '../../../../kit/LogoReveal';
import {W} from '../../words';

/**
 * "Find what breaks before your users do."
 *
 * The written close is gone and this is a deliberate cut, not an omission.
 * It read "Catch what breaks in your app / before it reaches your users." over
 * a logo, which is the identical claim to the line being spoken over it. Two
 * ways of saying one thing in 2.8s is exactly the density the whole pass was
 * about, so the spoken line stays and the duplicate goes.
 *
 * It is set larger than any other caption in the reel and runs in 'reveal'
 * mode: the words fade and slide in from the left as they are spoken, which is
 * the left to right arrival that was asked for, timed by the voice rather than
 * by a number I picked.
 *
 * Then the logo, and it is the only thing under it. Mark alone at the centre,
 * then the wordmark comes out from inside the mark as the mark drifts left.
 * 300px tall against the old 96, and the reveal starts at frame 34 so it is
 * finished with a quarter second of the beat left to hold on the full lockup.
 */
export const Z10Payoff: React.FC = () => (
  <AbsoluteFill>
    <CapStage words={W.payoff} capSize={54} capMode="reveal" pin pinAt={270}>
      <LogoReveal height={300} at={6} revealAt={34} revealFor={30} />
    </CapStage>
  </AbsoluteFill>
);
