# final-voice-0 v13 — 44.10s, 9:16

The take that records the rewritten script.

**Voiceover:** `audio/final-voice-0.mp3` (43.78s)  
**Composition:** `Final43`  
**Publishable file:** `out/ai-regressions/FINAL-keploy-regressions-44s.mp4`

## The rewrite changed the shape, not just the speed

Both requested copy changes are in this recording, and they restructure the reel:

**The blast is one sentence again.** "One feature added or updated by the AI, three others broke due to the blast radius and regressions shipped." The previous take split this in two, so it was two scenes rendering the same map at a shared offset. Now it is one scene that changes partway through, and the shockwave is placed on the **measured word onsets** rather than on a fraction of the scene: "AI," ends at frame 77 and "three" begins there, so the ripple leaves at 68 and the three tiles fail at 80, 90 and 100, landing across "three others broke". The map stays calm for exactly as long as the line is talking about one feature.

The gradient closing line is gone from that beat. It read "regressions shipped, users found them before you", and the caption above it now says "regressions shipped" out loud. The tag stays, because nothing else on screen says the suite was green while this happened.

**"Something has to think of the missed cases to fix that." is its own sentence,** so there is a new beat between the problem and Keploy. It reuses the AI graph: the five users AI reached stay joined to the hub, and around them sit the ones it never considered, faint and unconnected. That is literally "the missed cases", and the next beat fills the same layout in.

**Two beats got their highlight back.** The Keploy-graph and record beats had to carry static headings in the previous take, because the requested copy differed from what was recorded and there was nothing honest to highlight. This recording says the rewritten lines, so both are spoken captions again with word-by-word highlighting.

## The script, as spoken

| # | scene | in | out | length | line |
|---|-------|----|-----|--------|------|
| 1 | `intro` | 0.00s | 4.00s | 120f / 4.00s | Your app is going to break in production if you're still writing the tests with AI. |
| 2 | `hook` | 4.00s | 8.40s | 132f / 4.40s | Your AI wrote the feature, wrote the tests based on the code it wrote, and shipped it. |
| 3 | `blast` | 8.40s | 14.13s | 172f / 5.73s | One feature added or updated by the AI, three others broke due to the blast radius and regressions shipped. |
| 4 | `aiUsers` | 14.13s | 19.17s | 151f / 5.03s | While writing the tests, AI could only imagine few test cases and handful of people using it. |
| 5 | `question` | 19.17s | 22.00s | 85f / 2.83s | Something has to think of the missed cases to fix that. |
| 6 | `keployUsers` | 22.00s | 24.67s | 80f / 2.67s | So Keploy learns and understands your app's traffic. |
| 7 | `record` | 24.67s | 30.17s | 165f / 5.50s | Keploy then safely observes your app's live traffic and the network calls it made to turn them into test cases. |
| 8 | `generate` | 30.17s | 35.23s | 152f / 5.07s | Then Keploy segregates it all into unique test suites, covering tests and the edge cases as well. |
| 9 | `replay` | 35.23s | 37.90s | 80f / 2.67s | Then replays every test against what it recorded. |
| 10 | `verify` | 37.90s | 41.43s | 106f / 3.53s | Keploy will figure out passes and failures together, so nothing slips through. |
| 11 | `payoff` | 41.43s | 44.10s | 80f / 2.67s | Find what breaks before your users do. |

## Retimed for the shorter read

Four beats had animations that would not have finished:

| beat | frames | change |
|------|--------|--------|
| `intro` | 120 (was 162) | rows on a 7 frame step, not 9; banner at 74, not 92 |
| `verify` | 106 (was 121) | rows on a 5 frame cadence, not 6, so the last verdict lands 30 frames before the cut rather than 6 |
| `keployUsers` | 80 (was 185) | thirty six spokes on a 1 frame stagger from frame 8, all in by 55 |
| `aiUsers` / `record` | 151 / 165 | tag at 104 not 120; hub lands at 44 not 50 |

`RESOLVE_AFTER` is what forces the verify change: a row says nothing until 20 frames past its arrival, so the cadence has to leave that much room at the end.

## One transcription fix worth keeping

base.en split "app's" into `app` + `'s`, which renders as "app **'s**" with a gap
and two separate highlights. Rather than name that case, anything shaped like an
apostrophe plus one to three letters is now glued to the previous word the same
way punctuation is: it covers 's, 're, 've, 'll, 'd, 'm and 't at once.

## Verified on the delivered file

- **10/10 cuts land in silence.** Worth noting how this was measured: the first
  pass used a 0.30s window ending at each cut, as the earlier takes did, and
  flagged two failures. That was the probe, not the video. This read pauses for
  about 0.15s between sentences rather than 0.3s+, so a 0.30s window reaches
  back into the previous word. A 10ms energy scan either side of both flagged
  cuts showed silence spanning 19.01-19.58s and 35.15-35.63s with the cuts at
  19.17 and 35.23 sitting inside them. Re-measured at 0.10s: -54 to -79 dB
  across all ten.
- 11/11 lines sit inside their own scene
- muxed audio sample aligned with the source: cross-correlation peaks at lag 0, r=0.972
- highlight spans: 152 words, min 3f, median 7f, max 21f. Four words came in
  under the 5 frame floor because both their neighbours were already at it and
  the balancer refuses to steal below it
- -24.3 dB mean, -3.8 dB peak, no clipping
- every colour pair clears WCAG AA (`npm run check`)

## Still illustrative, not captured

Dependency latencies and call counts, the skeleton rows, the `N` in the failure
banner, the twelve passing tests and the eleven verification rows are invented
example content. Record real `keploy record` and `keploy test` output before any
of this is used in docs or at launch.

