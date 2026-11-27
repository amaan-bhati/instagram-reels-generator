# final-voice-1 v14 — 51.53s, 9:16

Same voice as v13, read slower. Slower is not stretched.

**Voiceover:** `audio/final-voice-1.mp3` (51.23s)  
**Composition:** `Final51`  
**Publishable file:** `out/ai-regressions/FINAL-keploy-regressions-51s.mp4`

## Twelve sentences, not eleven

The pauses fall in different places in this read, so the structure changed rather than just the pacing. Nothing here could have come from scaling v13's timeline by 1.17.

**"Your app is going to break in production." is its own sentence,** and only 64 frames of it. That beat shows the AI writing the tests, cursor flowing, and nothing else. The failure banner was there in the first pass and it was the wrong place for it: the line is the claim, not the evidence, and putting "N number of features broke in production" under it answers the question before the reel has asked it.

**The AI writing list spans both beats, on one unbroken cadence.** Rows land on a 12 frame step in ABSOLUTE frames: 6, 18, 30, 42, 54 belong to the 64 frame intro, and 66 and 78 fall into the hook as local frames 2 and 14. Getting that split wrong is what put a visible stall on the cut in the first pass: splitting after row 4 left row 5 arriving at absolute 66 while row 4 had landed at 42, a 24 frame hole exactly where a pause is most obvious. The rows already written are handed to the hook with a negative onset so their spring is past settle on frame zero, and the cursor derives its position from how many rows have landed, so it crosses the cut without a jump.

**The failure banner belongs to the list phase and leaves with it.** It lands at frame 30, once the last row has settled at 34, and fades on the same cross-fade that swaps the list for the pipeline at 78. It is never on screen while the build steps are up. Carrying it through made it read as a standing verdict on a beat that had moved on. It keeps its space in the column while faded, so the slot above it cannot drift.

**Which moves the AI writing list into the hook,** where the sentence that mentions writing tests with AI now lives: "If you're still writing the tests with AI, your AI wrote the feature, wrote the tests based on the code it wrote, and shipped it." 25 words over 7.47s, saying two things in order, so the beat has two phases. The switch sits on the measured onset of "your" at frame 78, cross-faded over 12 frames because a hard swap inside a scene reads as a mistimed edit. The caption's first row ends at the same clause, which the line-break scorer chose independently.

**The blast is two beats again,** since this read puts a full stop after "by the AI." Both are top aligned, so the map lands at the same y in each and the cut between them is invisible. The gradient closing line is gone from the second one: the caption now ends on "regressions shipped" out loud.

## The script, as spoken

| # | scene | in | out | length | line |
|---|-------|----|-----|--------|------|
| 1 | `intro` | 0.00s | 2.13s | 64f / 2.13s | Your app is going to break in production. |
| 2 | `hook` | 2.13s | 9.60s | 224f / 7.47s | If you're still writing the tests with AI, your AI wrote the feature, wrote the tests based on the code it wrote, and shipped it. |
| 3 | `blastEdit` | 9.60s | 12.30s | 81f / 2.70s | One feature added or updated by the AI. |
| 4 | `blastBreak` | 12.30s | 16.10s | 114f / 3.80s | Three others broke due to the blast radius and regressions shipped. |
| 5 | `aiUsers` | 16.10s | 22.20s | 183f / 6.10s | While writing the tests, AI could only imagine few test cases and handful of people using it. |
| 6 | `question` | 22.20s | 25.20s | 90f / 3.00s | Something has to think of the missed cases to fix that. |
| 7 | `keployUsers` | 25.20s | 28.53s | 100f / 3.33s | So Keploy learns and understands your app's traffic. |
| 8 | `record` | 28.53s | 34.80s | 188f / 6.27s | Keploy then safely observes your app's live traffic and the network calls it made to turn them into test cases. |
| 9 | `generate` | 34.80s | 41.00s | 186f / 6.20s | Then Keploy segregates it all into unique test suites, covering tests and the edge cases as well. |
| 10 | `replay` | 41.00s | 44.03s | 91f / 3.03s | Then replays every test against what it recorded. |
| 11 | `verify` | 44.03s | 48.50s | 134f / 4.47s | Keploy will figure out passes and failures together, so nothing slips through. |
| 12 | `payoff` | 48.50s | 51.53s | 91f / 3.03s | Find what breaks before your users do. |

## Retimed to fill the room, not to finish early

A slower read gives most beats more frames, and the failure mode is the opposite
of the fast take's: animations complete and then nothing moves, which reads as
the video having stalled.

| beat | frames (v13 -> v14) | change |
|------|--------------------|--------|
| `aiUsers` | 151 -> 183 | spokes on a 14 frame stagger from 36; tag at 140, not 104 |
| `keployUsers` | 80 -> 100 | 36 spokes on a 1.6 frame stagger from 10 |
| `record` | 165 -> 188 | hub lands at 60, not 44, so the app calls its own dependencies for longer |
| `generate` | 152 -> 186 | cards on a wider stagger: 24/36 then 70/84/98/112 |
| `verify` | 106 -> 134 | rows back to a 7 frame cadence from 5 |
| `blastBreak` | 100 -> 114 | tag at 56, closing copy at 74 |
| `payoff` | 80 -> 91 | wipe starts at 16 |

`verify` is the clearest case: at the fast take's 5 frame cadence the whole run
would finish by frame 75 of 134, leaving two seconds of a static list.

## whisper artefact new to this take

It split "Keploy" into four tokens: `K` / `ep` / `l` / `oy`. The merge list in
`audio/caption-fixes.json` puts it back with the first token's start and the
last one's end, so the corrected word still lights when it is actually spoken.
Longest merges are applied first so this one is consumed before any shorter
overlap.

## Verified on the delivered file

- 11/11 cuts land in silence, -55 to -79 dB in the 100ms window ending at each cut
- 12/12 lines sit inside their own scene
- muxed audio sample aligned with the source: cross-correlation peaks at lag 0, r=0.975
- highlight spans: 152 words, min 5f, median 9f, max 23f. **No word under the 5 frame floor**, unlike the faster take where four could not borrow
- -24.1 dB mean, -5.0 dB peak, no clipping
- every colour pair clears WCAG AA (`npm run check`)

## Still illustrative, not captured

Dependency latencies and call counts, the skeleton rows, the `N` in the failure
banner, the twelve passing tests and the eleven verification rows are invented
example content. Record real `keploy record` and `keploy test` output before any
of this is used in docs or at launch.

