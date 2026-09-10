# Spoken v11 — 53.53s, 9:16

The cut where the screen says what the voice says.

**Voiceover:** `audio/ElevenLabs_regressions-1.mp3` (53.22s)  
**Composition:** `Spoken53`  
**Publishable file:** `out/ai-regressions/FINAL-keploy-regressions-54s.mp4`

## What changed from v10

Three structural changes, all the same note answered three ways: too much to read at a glance.

**No headings.** Every scene's top line is the sentence being spoken, with the current word lit in a light orange wash, corners curved. Word onsets come from whisper.cpp token timings measured on this exact recording. Every word carries identical padding on every frame and only the background moves, so a highlight can never re-wrap the line.

**No bottom captions**, which is what pays for the layout. With the spoken line at the top there is nothing to protect at the bottom, so the content floor moved from y=1180 to y=1670 and every diagram grew into it: the dependency flow is 936px tall against 530, the blast tiles went from 285x132 to 298x176, the Keploy graph is 960px tall. About 13% of the frame is left empty at the bottom.

**Less copy.** Six chips, four caption lines, two descriptions and a status pill are gone. What survives is what the picture cannot say by itself.

**Real dependency logos.** Postgres, Redis and Stripe, as their actual marks. Stripe replaces "Mail API", which had no logo to show and is a weaker example than a payment call nobody wants a test suite making for real.

## The script, as spoken

| # | scene | in | out | length | line |
|---|-------|----|-----|--------|------|
| 1 | `intro` | 0.00s | 4.53s | 136f / 4.53s | Your app is going to break in production if you're still writing the tests with AI. |
| 2 | `hook` | 4.53s | 10.07s | 166f / 5.53s | Your AI wrote the feature, wrote the tests based on the code it wrote, and you shipped it. |
| 3 | `blastEdit` | 10.07s | 13.03s | 89f / 2.97s | One feature added or updated by the AI. |
| 4 | `blastBreak` | 13.03s | 16.87s | 115f / 3.83s | Three others broke due to the blast radius and regressions shipped. |
| 5 | `aiUsers` | 16.87s | 23.43s | 197f / 6.57s | While writing the tests, AI could only imagine few test cases and handful of people using it. |
| 6 | `keployUsers` | 23.43s | 30.00s | 197f / 6.57s | Something has to think of the missed cases to fix that, so Keploy studies, learns, and understands your app. |
| 7 | `record` | 30.00s | 36.13s | 184f / 6.13s | Keploy then safely observes your app and everything your app calls to turn them into test cases. |
| 8 | `generate` | 36.13s | 42.53s | 192f / 6.40s | Then Keploy segregates it all into unique test suites, covering tests and the edge cases as well. |
| 9 | `replay` | 42.53s | 45.83s | 99f / 3.30s | Then replays every test against what it recorded. |
| 10 | `verify` | 45.83s | 50.70s | 146f / 4.87s | Keploy will figure out passes and failures together, so nothing slips through. |
| 11 | `payoff` | 50.70s | 53.53s | 85f / 2.83s | Find what breaks before your users do. |

## What is on screen under each line

**1. `intro`** — 0.00s to 4.53s

> Your app is going to break in production if you're still writing the tests with AI.

AI writing a pile of tests as skeleton rows, cursor tagged AI easing down them, then a red banner: "N number of features broke in production"

**2. `hook`** — 4.53s to 10.07s

> Your AI wrote the feature, wrote the tests based on the code it wrote, and you shipped it.

three CI steps filling green (build / 12 tests passed / deployed), then "Everything looked fine."

**3. `blastEdit`** — 10.07s to 13.03s

> One feature added or updated by the AI.

six feature tiles, one marked AI EDITED, nothing broken yet

**4. `blastBreak`** — 13.03s to 16.87s

> Three others broke due to the blast radius and regressions shipped.

same map, shockwave out of the edited tile, three tiles flip to BROKEN. Tag: "its own tests passed, but few others failed". Then, in the brand ramp: "regressions shipped, users found them before you"

**5. `aiUsers`** — 16.87s to 23.43s

> While writing the tests, AI could only imagine few test cases and handful of people using it.

AI hub with five spokes. Tag: "AI guessed the scenarios from its own code only"

**6. `keployUsers`** — 23.43s to 30.00s

> Something has to think of the missed cases to fix that, so Keploy studies, learns, and understands your app.

Keploy hub with thirty six spokes. Nothing else in frame; the density is the argument

**7. `record`** — 30.00s to 36.13s

> Keploy then safely observes your app and everything your app calls to turn them into test cases.

your app calling Postgres / Redis / Stripe directly, then Keploy landing on those exact paths and going RECORDING

**8. `generate`** — 36.13s to 42.53s

> Then Keploy segregates it all into unique test suites, covering tests and the edge cases as well.

one column: NORMAL CASES (two cards), then EDGE CASES with "AI wrote none of these" and a deeper pile of four

**9. `replay`** — 42.53s to 45.83s

> Then replays every test against what it recorded.

same diagram, Keploy REPLAYING, dependencies dashed and mocked at 0ms inside the dashed KEPLOY SANDBOX

**10. `verify`** — 45.83s to 50.70s

> Keploy will figure out passes and failures together, so nothing slips through.

eleven rows landing pending then resolving, seven pass and four fail, on a deeper pile of ghosts

**11. `payoff`** — 50.70s to 53.53s

> Find what breaks before your users do.

the spoken line arriving left to right, then the Keploy mark alone at centre, drifting left as the wordmark comes out from inside it

## For ElevenLabs, one speaker

Paste this. It is the script as recorded, so re-synthesising it and re-running
`scripts-align-words.mjs` reproduces the timeline.

```

Your app is going to break in production if you're still writing the tests with AI.
Your AI wrote the feature, wrote the tests based on the code it wrote, and you shipped it.
One feature added or updated by the AI.
Three others broke due to the blast radius and regressions shipped.
While writing the tests, AI could only imagine few test cases and handful of people using it.
Something has to think of the missed cases to fix that, so Keploy studies, learns, and understands your app.
Keploy then safely observes your app and everything your app calls to turn them into test cases.
Then Keploy segregates it all into unique test suites, covering tests and the edge cases as well.
Then replays every test against what it recorded.
Keploy will figure out passes and failures together, so nothing slips through.
Find what breaks before your users do.
```

## How the timing is built, and how to rebuild it

```bash
# 1. 16k mono wav for whisper
ffmpeg -y -i audio/ElevenLabs_regressions-1.mp3 -ac 1 -ar 16000 .models/vo.wav

# 2. token level timings
whisper-cli -m .models/ggml-base.en.bin -f .models/vo.wav -ml 1 -oj -of .models/vo

# 3. scene lengths AND caption words, from that one source
node scripts-align-words.mjs .models/vo.json --fps 30 --duration 53.224875 \
  --fix audio/caption-fixes.json \
  --names intro,hook,blastEdit,blastBreak,aiUsers,keployUsers,record,generate,replay,verify,payoff \
  --out-timeline src/videos/ai-regressions/timelineCaptions.ts \
  --out-words src/videos/ai-regressions/captionWords.json

# 4. render and mux
npm run render:final11
```

Two correction passes sit between whisper and the video, and both are needed:

- **`audio/caption-fixes.json`** — base.en hears "Keploy" as "Kepler" and splits
  four words across tokens ("regress ions", "segreg ates", "repl ays", "you 're").
  A merge keeps the first token's start and the last token's end, so a corrected
  word still lights when it is actually spoken.
- **span balancing** — base.en over-runs a stressed word and squeezes the
  function word after it. Twelve of 150 words came out under four frames and
  four landed on a single frame, against a median of ten: "them" held 19 frames
  and left "into" exactly one, so that highlight would have flashed for 33ms.
  Each short word now borrows back from the neighbour that took the time, which
  conserves the total and never moves a line onset.

## Verified on the delivered file

- 10/10 cuts land in silence, -52 to -84 dB in the 0.30s window ending at each cut
- 11/11 lines sit inside their own scene
- muxed audio is sample aligned with the source: envelope cross-correlation peaks at lag 0, r=0.983
- no highlight shorter than 5 frames (167ms); median 9
- -20.4 dB mean, -1.6 dB peak, no clipping
- every colour pair clears WCAG AA (`npm run check`)

## Still illustrative, not captured

Dependency latencies and call counts, the skeleton rows, the `N` in the failure
banner, the twelve passing tests, and the eleven verification rows are all
invented example content. Record real `keploy record` and `keploy test` output
before any of this is used in docs or at launch.

