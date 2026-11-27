import React from 'react';
import {Composition, Still} from 'remotion';
import {Reel} from './videos/ai-regressions/Reel';
import {ReelShort} from './videos/ai-regressions/ReelShort';
import {ReelTight} from './videos/ai-regressions/ReelTight';
import {ReelCoverage} from './videos/ai-regressions/ReelCoverage';
import {ReelBridge} from './videos/ai-regressions/ReelBridge';
import {ReelPersonas} from './videos/ai-regressions/ReelPersonas';
import {ReelHttps} from './videos/https-mocks-only/ReelHttps';
import {ReelHttps2} from './videos/https-mocks-only/ReelHttps2';
import {ReelPersonasV2} from './videos/ai-regressions/ReelPersonasV2';
import {ReelPersonasV3} from './videos/ai-regressions/ReelPersonasV3';
import {ReelPersonasV4} from './videos/ai-regressions/ReelPersonasV4';
import {ReelPersonasV5} from './videos/ai-regressions/ReelPersonasV5';
import {ReelPersonasV6} from './videos/ai-regressions/ReelPersonasV6';
import {ReelPersonasV7} from './videos/ai-regressions/ReelPersonasV7';
import {ReelPersonasV8} from './videos/ai-regressions/ReelPersonasV8';
import {IntroHook} from './videos/ai-regressions/scenes/intro/IntroHook';
import {IntroBreak} from './videos/ai-regressions/scenes/intro/IntroBreak';
import {ReelPersonasV9} from './videos/ai-regressions/ReelPersonasV9';
import {ReelSpoken} from './videos/ai-regressions/ReelSpoken';
import {ReelSpokenZara} from './videos/ai-regressions/ReelSpokenZara';
import {ReelFinal0} from './videos/ai-regressions/ReelFinal0';
import {ReelFinal1} from './videos/ai-regressions/ReelFinal1';
import {TOTAL_CAP as TOTAL_FINAL1} from './videos/ai-regressions/timelineFinal1';
import {TOTAL_CAP as TOTAL_FINAL0} from './videos/ai-regressions/timelineFinal0';
import {TOTAL_CAP as TOTAL_ZARA} from './videos/ai-regressions/timelineZara';
import {TOTAL_CAP} from './videos/ai-regressions/timelineCaptions';
import {ReelPersonasV10} from './videos/ai-regressions/ReelPersonasV10';
import {canvas} from './theme';
import {ShadowFilm, ShadowFinal, SHADOW_FRAMES} from './videos/shadow-testing/ShadowFilm';
import {ShadowThumb} from './videos/shadow-testing/Thumbnail';
import {THUMBS} from './videos/shadow-testing/Thumbnails';
import {K8sClaude, K8S_FPS, K8S_FRAMES, K8S_HEIGHT, K8S_WIDTH} from './videos/k8s-claude/K8sClaude';
import {K8sClaudeVO, K8S_VO_FPS, K8S_VO_FRAMES, K8S_VO_HEIGHT, K8S_VO_WIDTH} from './videos/k8s-claude-vo/K8sClaudeVO';
import {K8sClaudeVO5, K8S_VO5_DEFAULTS, K8S_VO5_FPS, K8S_VO5_FRAMES, K8S_VO5_HEIGHT, K8S_VO5_WIDTH} from './videos/k8s-claude-vo/K8sClaudeVO5';
import {ThumbnailsV1, THUMB_H, THUMB_W} from './videos/k8s-claude-vo/ThumbnailsV1';
import {ThumbnailsV2, THUMB2_H, THUMB2_W} from './videos/k8s-claude-vo/ThumbnailsV2';
import {ThumbnailsV3, THUMB3_H, THUMB3_W} from './videos/k8s-claude-vo/ThumbnailsV3';
import {ThumbnailsV4, THUMB4_H, THUMB4_W} from './videos/k8s-claude-vo/ThumbnailsV4';
import {ThumbnailsV5, THUMB5_H, THUMB5_W} from './videos/k8s-claude-vo/ThumbnailsV5';
import {ThumbnailsV6, THUMB6_H, THUMB6_W} from './videos/k8s-claude-vo/ThumbnailsV6';
import {ThumbnailsV7, THUMB7_H, THUMB7_W} from './videos/k8s-claude-vo/ThumbnailsV7';
import {ThumbnailsV8, THUMB8_H, THUMB8_W} from './videos/k8s-claude-vo/ThumbnailsV8';
import {ThumbnailsV9, THUMB9_H, THUMB9_W} from './videos/k8s-claude-vo/ThumbnailsV9';
import {ThumbnailsV10, THUMB10_H, THUMB10_W} from './videos/k8s-claude-vo/ThumbnailsV10';
import {TOTAL} from './videos/ai-regressions/timeline';
import {TOTAL_SHORT} from './videos/ai-regressions/timelineShort';
import {TOTAL_TIGHT} from './videos/ai-regressions/timelineTight';
import {TOTAL_COVERAGE} from './videos/ai-regressions/timelineCoverage';
import {TOTAL_BRIDGE} from './videos/ai-regressions/timelineBridge';
import {TOTAL_PERSONAS} from './videos/ai-regressions/timelinePersonas';
import {TOTAL_HTTPS} from './videos/https-mocks-only/timelineHttps';
import {TOTAL_HTTPS2} from './videos/https-mocks-only/timelineHttps2';
import {TOTAL_PERSONAS_V2} from './videos/ai-regressions/timelinePersonasV2';
import {TOTAL_PERSONAS_V3} from './videos/ai-regressions/timelinePersonasV3';
import {TOTAL_PERSONAS_V4} from './videos/ai-regressions/timelinePersonasV4';
import {TOTAL_PERSONAS_V5} from './videos/ai-regressions/timelinePersonasV5';
import {TOTAL_PERSONAS_V6} from './videos/ai-regressions/timelinePersonasV6';
import {TOTAL_PERSONAS_V7} from './videos/ai-regressions/timelinePersonasV7';
import {TOTAL_FROM_AUDIO} from './videos/ai-regressions/timelineFromAudio';
import {TOTAL_V9} from './videos/ai-regressions/timelinePersonasV9';
import {TOTAL_FROM_AUDIO as TOTAL_V10} from './videos/ai-regressions/timelineFromAudio11';

export const RemotionRoot: React.FC = () => (
  <>
    {/* 16:9 ad film: shadow testing (silent animation pass). */}
    <Composition id="ShadowTesting" component={ShadowFilm} durationInFrames={SHADOW_FRAMES} fps={30} width={1920} height={1080} />
    <Composition id="ShadowTestingFinal" component={ShadowFinal} durationInFrames={SHADOW_FRAMES} fps={30} width={1920} height={1080} />
    <Still id="ShadowThumb" component={ShadowThumb} width={1280} height={720} />
    {THUMBS.map((C, i) => (
      <Still key={i} id={`ShadowThumb${i + 1}`} component={C} width={1280} height={720} />
    ))}
    {/* 9:16: Instagram Reels / LinkedIn. The primary cut. */}
    <Composition
      id="BlastRadius"
      component={Reel}
      durationInFrames={TOTAL}
      fps={canvas.fps}
      width={canvas.width}
      height={canvas.height}
      defaultProps={{safeZone: false}}
    />
    {/* Short variant: problem stated in two beats, Keploy gets two thirds. */}
    <Composition
      id="Regressions40"
      component={ReelShort}
      durationInFrames={TOTAL_SHORT}
      fps={canvas.fps}
      width={canvas.width}
      height={canvas.height}
      defaultProps={{safeZone: false}}
    />
    <Composition
      id="Regressions40-SafeZone"
      component={ReelShort}
      durationInFrames={TOTAL_SHORT}
      fps={canvas.fps}
      width={canvas.width}
      height={canvas.height}
      defaultProps={{safeZone: true}}
    />
    {/* Tight variant: same seven beats, every hold at its floor. */}
    <Composition
      id="Regressions30"
      component={ReelTight}
      durationInFrames={TOTAL_TIGHT}
      fps={canvas.fps}
      width={canvas.width}
      height={canvas.height}
      defaultProps={{safeZone: false}}
    />
    <Composition
      id="Regressions30-SafeZone"
      component={ReelTight}
      durationInFrames={TOTAL_TIGHT}
      fps={canvas.fps}
      width={canvas.width}
      height={canvas.height}
      defaultProps={{safeZone: true}}
    />
    {/* Coverage variant: normal cases AND edge cases as the centrepiece. */}
    <Composition
      id="Coverage40"
      component={ReelCoverage}
      durationInFrames={TOTAL_COVERAGE}
      fps={canvas.fps}
      width={canvas.width}
      height={canvas.height}
      defaultProps={{safeZone: false}}
    />
    <Composition
      id="Coverage40-SafeZone"
      component={ReelCoverage}
      durationInFrames={TOTAL_COVERAGE}
      fps={canvas.fps}
      width={canvas.width}
      height={canvas.height}
      defaultProps={{safeZone: true}}
    />
    {/* Bridge variant: the product is earned across three beats, not announced. */}
    <Composition
      id="Bridged40"
      component={ReelBridge}
      durationInFrames={TOTAL_BRIDGE}
      fps={canvas.fps}
      width={canvas.width}
      height={canvas.height}
      defaultProps={{safeZone: false}}
    />
    <Composition
      id="Bridged40-SafeZone"
      component={ReelBridge}
      durationInFrames={TOTAL_BRIDGE}
      fps={canvas.fps}
      width={canvas.width}
      height={canvas.height}
      defaultProps={{safeZone: true}}
    />
    {/* Personas variant: the coverage argument as a hub and spoke picture. */}
    <Composition
      id="Personas40"
      component={ReelPersonas}
      durationInFrames={TOTAL_PERSONAS}
      fps={canvas.fps}
      width={canvas.width}
      height={canvas.height}
      defaultProps={{safeZone: false}}
    />
    <Composition
      id="Personas40-SafeZone"
      component={ReelPersonas}
      durationInFrames={TOTAL_PERSONAS}
      fps={canvas.fps}
      width={canvas.width}
      height={canvas.height}
      defaultProps={{safeZone: true}}
    />
    {/* HTTPS troubleshooting cut: the "mocks only" silent failure. */}
    <Composition
      id="MocksOnly42"
      component={ReelHttps}
      durationInFrames={TOTAL_HTTPS}
      fps={canvas.fps}
      width={canvas.width}
      height={canvas.height}
      defaultProps={{safeZone: false}}
    />
    <Composition
      id="MocksOnly42-SafeZone"
      component={ReelHttps}
      durationInFrames={TOTAL_HTTPS}
      fps={canvas.fps}
      width={canvas.width}
      height={canvas.height}
      defaultProps={{safeZone: true}}
    />
    {/* HTTPS cut, second pass: full diagnostic checklist + CA in three environments. */}
    <Composition
      id="MocksOnly44"
      component={ReelHttps2}
      durationInFrames={TOTAL_HTTPS2}
      fps={canvas.fps}
      width={canvas.width}
      height={canvas.height}
      defaultProps={{safeZone: false}}
    />
    <Composition
      id="MocksOnly44-SafeZone"
      component={ReelHttps2}
      durationInFrames={TOTAL_HTTPS2}
      fps={canvas.fps}
      width={canvas.width}
      height={canvas.height}
      defaultProps={{safeZone: true}}
    />
    {/* Personas, second pass: contrast fixed, slower open, weighted edge pile. */}
    <Composition
      id="PersonasV2"
      component={ReelPersonasV2}
      durationInFrames={TOTAL_PERSONAS_V2}
      fps={canvas.fps}
      width={canvas.width}
      height={canvas.height}
      defaultProps={{safeZone: false}}
    />
    <Composition
      id="PersonasV2-SafeZone"
      component={ReelPersonasV2}
      durationInFrames={TOTAL_PERSONAS_V2}
      fps={canvas.fps}
      width={canvas.width}
      height={canvas.height}
      defaultProps={{safeZone: true}}
    />
    {/* Personas, third pass: copy that explains the visuals. */}
    <Composition
      id="PersonasV3"
      component={ReelPersonasV3}
      durationInFrames={TOTAL_PERSONAS_V3}
      fps={canvas.fps}
      width={canvas.width}
      height={canvas.height}
      defaultProps={{safeZone: false}}
    />
    <Composition
      id="PersonasV3-SafeZone"
      component={ReelPersonasV3}
      durationInFrames={TOTAL_PERSONAS_V3}
      fps={canvas.fps}
      width={canvas.width}
      height={canvas.height}
      defaultProps={{safeZone: true}}
    />
    {/* Personas, fourth pass: record and replay rebuilt to the reference. */}
    <Composition
      id="PersonasV4"
      component={ReelPersonasV4}
      durationInFrames={TOTAL_PERSONAS_V4}
      fps={canvas.fps}
      width={canvas.width}
      height={canvas.height}
      defaultProps={{safeZone: false}}
    />
    <Composition
      id="PersonasV4-SafeZone"
      component={ReelPersonasV4}
      durationInFrames={TOTAL_PERSONAS_V4}
      fps={canvas.fps}
      width={canvas.width}
      height={canvas.height}
      defaultProps={{safeZone: true}}
    />
    {/* Personas, fifth pass: one app card, 4.5:1 gradients, visible verification. */}
    <Composition
      id="PersonasV5"
      component={ReelPersonasV5}
      durationInFrames={TOTAL_PERSONAS_V5}
      fps={canvas.fps}
      width={canvas.width}
      height={canvas.height}
      defaultProps={{safeZone: false}}
    />
    <Composition
      id="PersonasV5-SafeZone"
      component={ReelPersonasV5}
      durationInFrames={TOTAL_PERSONAS_V5}
      fps={canvas.fps}
      width={canvas.width}
      height={canvas.height}
      defaultProps={{safeZone: true}}
    />
    {/* Personas, sixth pass: slower open, no counts, ends on the verification run. */}
    <Composition
      id="PersonasV6"
      component={ReelPersonasV6}
      durationInFrames={TOTAL_PERSONAS_V6}
      fps={canvas.fps}
      width={canvas.width}
      height={canvas.height}
      defaultProps={{safeZone: false}}
    />
    <Composition
      id="PersonasV6-SafeZone"
      component={ReelPersonasV6}
      durationInFrames={TOTAL_PERSONAS_V6}
      fps={canvas.fps}
      width={canvas.width}
      height={canvas.height}
      defaultProps={{safeZone: true}}
    />
    {/* Personas, seventh pass: Keploy named throughout, closes on the outcome. */}
    <Composition
      id="PersonasV7"
      component={ReelPersonasV7}
      durationInFrames={TOTAL_PERSONAS_V7}
      fps={canvas.fps}
      width={canvas.width}
      height={canvas.height}
      defaultProps={{safeZone: false}}
    />
    <Composition
      id="PersonasV7-SafeZone"
      component={ReelPersonasV7}
      durationInFrames={TOTAL_PERSONAS_V7}
      fps={canvas.fps}
      width={canvas.width}
      height={canvas.height}
      defaultProps={{safeZone: true}}
    />
    {/* v8: every scene length derived from the voiceover recording. Shippable. */}
    <Composition
      id="PersonasV8"
      component={ReelPersonasV8}
      durationInFrames={TOTAL_FROM_AUDIO}
      fps={canvas.fps}
      width={canvas.width}
      height={canvas.height}
      defaultProps={{safeZone: false}}
    />
    <Composition
      id="PersonasV8-SafeZone"
      component={ReelPersonasV8}
      durationInFrames={TOTAL_FROM_AUDIO}
      fps={canvas.fps}
      width={canvas.width}
      height={canvas.height}
      defaultProps={{safeZone: true}}
    />
    {/* Intro hook on its own, so the type and stroke can be judged before the
        recording with this line exists. Timing here is a syllable weighted
        guess and will be replaced by real onsets. */}
    {/*
      v14, final-voice-1. Same voice as v13, read slower, and the pauses land
      differently enough to give twelve sentences instead of eleven: the
      opening claim splits off and the hook absorbs its tail.
    */}
    <Composition
      id="Final51"
      component={ReelFinal1}
      durationInFrames={TOTAL_FINAL1}
      fps={canvas.fps}
      width={canvas.width}
      height={canvas.height}
      defaultProps={{safeZone: false}}
    />

    {/*
      v13, final-voice-0. The take that records the rewritten script: the blast
      is one sentence again, "something has to think of the missed cases" gets
      its own beat, and the two rewritten lines are back on spoken captions.
    */}
    <Composition
      id="Final43"
      component={ReelFinal0}
      durationInFrames={TOTAL_FINAL0}
      fps={canvas.fps}
      width={canvas.width}
      height={canvas.height}
      defaultProps={{safeZone: false}}
    />

    {/*
      v12, the Zara read. Same script and same eleven beats as v11, re-measured
      against audio/ElevenLabs_regressions-zara-46s.mp3, plus the caption-led
      layout: one constant caption eye level, content anchored under it.
    */}
    <Composition
      id="Spoken47"
      component={ReelSpokenZara}
      durationInFrames={TOTAL_ZARA}
      fps={canvas.fps}
      width={canvas.width}
      height={canvas.height}
      defaultProps={{safeZone: false}}
    />

    {/*
      v11. Captions instead of headings, and the taller layout that the
      captions moving to the top made possible. 1606 frames, which is the sum
      of the eleven measured sentence durations in
      audio/ElevenLabs_regressions-1.mp3.
    */}
    <Composition
      id="Spoken53"
      component={ReelSpoken}
      durationInFrames={TOTAL_CAP}
      fps={canvas.fps}
      width={canvas.width}
      height={canvas.height}
      defaultProps={{safeZone: false}}
    />

    <Composition
      id="PersonasV10"
      component={ReelPersonasV10}
      durationInFrames={TOTAL_V10}
      fps={canvas.fps}
      width={canvas.width}
      height={canvas.height}
      defaultProps={{safeZone: false}}
    />
    <Composition
      id="PersonasV10-SafeZone"
      component={ReelPersonasV10}
      durationInFrames={TOTAL_V10}
      fps={canvas.fps}
      width={canvas.width}
      height={canvas.height}
      defaultProps={{safeZone: true}}
    />
    <Composition
      id="PersonasV9"
      component={ReelPersonasV9}
      durationInFrames={TOTAL_V9}
      fps={canvas.fps}
      width={canvas.width}
      height={canvas.height}
      defaultProps={{safeZone: false}}
    />
    <Composition
      id="PersonasV9-SafeZone"
      component={ReelPersonasV9}
      durationInFrames={TOTAL_V9}
      fps={canvas.fps}
      width={canvas.width}
      height={canvas.height}
      defaultProps={{safeZone: true}}
    />
    <Composition
      id="IntroBreakPreview"
      component={IntroBreak}
      durationInFrames={165}
      fps={canvas.fps}
      width={canvas.width}
      height={canvas.height}
      defaultProps={{}}
    />
    <Composition
      id="IntroPreview"
      component={IntroHook}
      durationInFrames={105}
      fps={canvas.fps}
      width={canvas.width}
      height={canvas.height}
      defaultProps={{}}
    />
    {/* Same timeline with the safe-zone overlay on, for design checks only. */}
    <Composition
      id="BlastRadius-SafeZone"
      component={Reel}
      durationInFrames={TOTAL}
      fps={canvas.fps}
      width={canvas.width}
      height={canvas.height}
      defaultProps={{safeZone: true}}
    />
    {/* k8s-claude demo: source recording with word-highlighted captions */}
    <Composition
      id="K8sClaude"
      component={K8sClaude}
      durationInFrames={K8S_FRAMES}
      fps={K8S_FPS}
      width={K8S_WIDTH}
      height={K8S_HEIGHT}
    />
    {/* k8s-claude ElevenLabs voice-over cut, captioned word by word */}
    <Composition
      id="K8sClaudeVO"
      component={K8sClaudeVO}
      durationInFrames={K8S_VO_FRAMES}
      fps={K8S_VO_FPS}
      width={K8S_VO_WIDTH}
      height={K8S_VO_HEIGHT}
    />
    {/* v5: same cut, voice-over + captions passed as props (one render per voice) */}
    <Composition
      id="K8sClaudeVO5"
      component={K8sClaudeVO5}
      durationInFrames={K8S_VO5_FRAMES}
      fps={K8S_VO5_FPS}
      width={K8S_VO5_WIDTH}
      height={K8S_VO5_HEIGHT}
      defaultProps={K8S_VO5_DEFAULTS}
    />
    {/* YouTube thumbnails for the k8s-claude video, variant 1-5 via props */}
    <Still id="K8sThumbV1" component={ThumbnailsV1} width={THUMB_W} height={THUMB_H} defaultProps={{variant: 1 as const}} />
    <Still id="K8sThumbV2" component={ThumbnailsV2} width={THUMB2_W} height={THUMB2_H} defaultProps={{variant: 1 as const}} />
    <Still id="K8sThumbV3" component={ThumbnailsV3} width={THUMB3_W} height={THUMB3_H} defaultProps={{variant: 1 as const}} />
    <Still id="K8sThumbV4" component={ThumbnailsV4} width={THUMB4_W} height={THUMB4_H} />
    <Still id="K8sThumbV5" component={ThumbnailsV5} width={THUMB5_W} height={THUMB5_H} defaultProps={{variant: 1 as const}} />
    <Still id="K8sThumbV6" component={ThumbnailsV6} width={THUMB6_W} height={THUMB6_H} />
    <Still id="K8sThumbV7" component={ThumbnailsV7} width={THUMB7_W} height={THUMB7_H} defaultProps={{variant: 1 as const}} />
    <Still id="K8sThumbV8" component={ThumbnailsV8} width={THUMB8_W} height={THUMB8_H} />
    <Still id="K8sThumbV9" component={ThumbnailsV9} width={THUMB9_W} height={THUMB9_H} />
    <Still id="K8sThumbV10" component={ThumbnailsV10} width={THUMB10_W} height={THUMB10_H} />
  </>
);
