# Zara v12 — 47.30s, 9:16

The Zara read, and the layout pass that came with it.

**Voiceover:** `audio/ElevenLabs_regressions-zara-46s.mp3` (46.99s)  
Original filename: `ElevenLabs_2026-09-09T14_56_10_Zara – The Warm, Real-World Conversationalist_pvc_s50_m2.mp3`, copied to a name without spaces or an en dash so npm scripts can carry it.  
**Composition:** `Spoken47`  
**Publishable file:** `out/ai-regressions/FINAL-keploy-regressions-47s.mp4`

## Layout: one eye level

The caption's first line starts at **y=300 in every one of the eleven scenes**, and its ink lands at **y=318 in all eleven**, measured off the render. The band holding it is fixed at 234px, sized to three rows at the largest caption size. The caption is the heading; a heading that lands at a different height each beat makes the eye hunt for it eleven times.

The payoff is the one beat with no spoken caption: it carries the written headline instead, positioned at `capTop + 7` so its ink lands at 318 too. `Heading` runs at lineHeight 1.14 with no word padding against a caption's 1.42 plus 4px, so sharing the same box top would have put it 7px high.

**Caption rows are chosen, not wrapped.** `scripts-cap-lines.mjs` scores every contiguous partition of a line, takes the fewest rows that fit, then the most even of those, under a hard floor of four words per row. Automatic wrapping had been leaving "through." and "it." alone on a final row, which reads as a mistake at display size. No caption row in the cut is under four words.

Content is **top aligned 22px under that band**, not centred in the lower frame. Centring was what put a screen's worth of white between the caption and the diagram. Anchored, the two read as one block and the eye barely travels. It also makes the two blast beats line up across their cut for free, with no shared offset for them to agree on.

Then every scene's content grew to fill the band it now sits in, so the frame is not top-heavy: 12-25% of the frame is empty at the bottom for eight of the eleven beats. Three are lighter by nature and were left alone: the hook is three CI steps, `blastEdit` is one map, and the payoff is a logo that should not be stretched to fill a box.

## Re-timed, not rescaled

This read breathes differently rather than uniformly faster, so every scene was re-measured:

| scene | v11 | v12 | change |
|-------|-----|-----|--------|
| `intro` | 136f | 162f | +26f |
| `hook` | 166f | 138f | -28f |
| `blastEdit` | 89f | 87f | -2f |
| `blastBreak` | 115f | 100f | -15f |
| `aiUsers` | 197f | 167f | -30f |
| `keployUsers` | 197f | 185f | -12f |
| `record` | 184f | 146f | -38f |
| `generate` | 192f | 149f | -43f |
| `replay` | 99f | 87f | -12f |
| `verify` | 146f | 121f | -25f |
| `payoff` | 85f | 77f | -8f |
| **total** | **1606f** | **1419f** | **-187f** |

The opening line got **longer** (162 frames against 136) while the middle tightened hard (generate 149 against 192, record 146 against 184). A single speed factor would have put every cut in the wrong place.

Three beats were retimed internally to fit: `verify` moved to a 6-frame row cadence because at 7 the last verdict landed 3 frames before the cut, `blastBreak`'s closing copy lands at 48 and 62 rather than 56 and 72, and the payoff reveal starts at 26 so it holds on the finished lockup for 25 frames instead of 4.

## The script, as spoken

| # | scene | in | out | length | line |
|---|-------|----|-----|--------|------|
| 1 | `intro` | 0.00s | 5.40s | 162f / 5.40s | Your app is going to break in production if you're still writing the tests with AI. |
| 2 | `hook` | 5.40s | 10.00s | 138f / 4.60s | Your AI wrote the feature, wrote the test based on the code it wrote, and shipped it. |
| 3 | `blastEdit` | 10.00s | 12.90s | 87f / 2.90s | One feature added or updated by the AI. |
| 4 | `blastBreak` | 12.90s | 16.23s | 100f / 3.33s | Three others broke due to the blast radius and regression shipped. |
| 5 | `aiUsers` | 16.23s | 21.80s | 167f / 5.57s | While writing the test, AI could only imagine few test cases and handful of people using it. |
| 6 | `keployUsers` | 21.80s | 27.97s | 185f / 6.17s | Something has to think of the missed cases to fix that, so Keploy studies, learns, and understands your app. |
| 7 | `record` | 27.97s | 32.83s | 146f / 4.87s | Keploy then safely observes your app and everything your app calls to turn them into test cases. |
| 8 | `generate` | 32.83s | 37.80s | 149f / 4.97s | Then Keploy segregates it all into unique test suites covering tests and the edge cases as well. |
| 9 | `replay` | 37.80s | 40.70s | 87f / 2.90s | Then replays every test against what it recorded. |
| 10 | `verify` | 40.70s | 44.73s | 121f / 4.03s | Keploy will figure out passes and failures together, so nothing slips through. |
| 11 | `payoff` | 44.73s | 47.30s | 77f / 2.57s | Find what breaks before your users do. |

Note this take says "wrote the **test**" and "and shipped it" where v11 said "the tests" and "and you shipped it". The captions follow the audio, not the earlier script.

## Rebuild

```bash
ffmpeg -y -i audio/ElevenLabs_regressions-zara-46s.mp3 -ac 1 -ar 16000 .models/vo-zara.wav
whisper-cli -m .models/ggml-base.en.bin -f .models/vo-zara.wav -ml 1 -oj -of .models/vo-zara
node scripts-align-words.mjs .models/vo-zara.json --fps 30 --duration 46.994250 \
  --fix audio/caption-fixes.json \
  --names intro,hook,blastEdit,blastBreak,aiUsers,keployUsers,record,generate,replay,verify,payoff \
  --out-timeline src/videos/ai-regressions/timelineZara.ts \
  --out-words src/videos/ai-regressions/captionWordsZara.json
npm run render:final12
```

Three correction passes sit between whisper and the video:

- **`audio/caption-fixes.json`** — "Kepler" to "Keploy", and four words whisper splits across tokens.
- **span floor** — a word under 5 frames borrows back from the neighbour that took its time. Two words here stayed at 4 frames because both their neighbours were already at the floor, and the pass correctly refused to steal below it: 133ms is genuinely how fast "the" and "to" are said in those runs.
- **span ceiling (new in this take)** — whisper hands the trailing pause to the last word of a line, which gave "AI." a 52-frame span: about 15 frames of word and 37 of silence. Left alone the highlight looks frozen for 1.7s. Capped at 24 frames, the highlight releases when the word actually ends and the line rests fully read through the pause.

## Two beats carry a written heading, not the spoken caption

The requested copy for the Keploy-graph beat and the record beat differs from
what the recording says:

| beat | on screen now | recording says |
|------|---------------|----------------|
| `keployUsers` | Keploy learns and understands your app's traffic. | Something has to think of the missed cases to fix that, so Keploy studies, learns, and understands your app. |
| `record` | Keploy safely observes your application live traffic and its network calls to turn them into test cases. | Keploy then safely observes your app and everything your app calls to turn them into test cases. |

The requested wording is on screen. What those two beats do **not** do is run a
word-by-word highlight, because there is no word in the recording for most of
those lines to light on, and a highlight moving across words the voice never
says is worse than no highlight. They are set as plain type in the caption
slot, at the same eye level (`CapStage`'s `heading` prop, nudged by
`18 - 0.19 * size` so a Heading's ink lands where a caption's does).

Re-recording those two lines restores the highlight on both. The paste-ready
script is in `SCRIPT-NEXT-RECORD.md`; note that the new line 6 is two
sentences, so that take yields twelve beats rather than eleven.

## Palette change

The method badges (`POST`/`PUT`/`DELETE`...) and the `EDGE CASES` pill were the
deep brand ramp with white text, which reads as brown on something that small.
They now use `grad.brandLight` (#FFEDD5 to #FDBA74) with `colors.onBrandLight`
(#7C2D12) on top: **8.18:1 and 5.56:1** across the two stops, better than white
on the deep ramp managed, and it looks like orange. The fill sits at 1.15-1.69:1
against the white page, so both carry an orange border to have an edge.

Type is up a notch throughout: captions 44-50 (from 38-50), and the diagram
labels, chips, banner and pipeline steps with them. One knock-on needed fixing:
the blast tiles' status label stops scaling at 1.45x, because at the full tile
scale "AI EDITED" came to 307px inside a 298px tile and wrapped.

## Verified on the delivered file

- 10/10 cuts land in silence, -36 to -60 dB in the 0.30s window ending at each cut. The cut into `record` is the tightest in the reel at -36 dB, because the recording leaves only a 100ms gap there
- 11/11 lines sit inside their own scene
- muxed audio sample aligned with the source: envelope cross-correlation peaks at lag 0, r=0.978
- highlight spans: min 4f, median 8f, max 24f
- no caption row under four words
- heading and caption ink at y=317-320 in all eleven scenes (3px spread), nothing overflows the band
- -21.5 dB mean, -3.1 dB peak, no clipping
- every colour pair clears WCAG AA (`npm run check`)

## Still illustrative, not captured

Dependency latencies and call counts, the skeleton rows, the `N` in the failure
banner, the twelve passing tests and the eleven verification rows are invented
example content. Record real `keploy record` and `keploy test` output before any
of this is used in docs or at launch.

