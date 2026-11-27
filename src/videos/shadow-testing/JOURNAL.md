# Shadow testing ad film: journal

## 2026-11-26 · v1 silent animation
- Audience: DevOps, CTOs, tech leads (paid ads). 16:9, 1920x1080, 30 fps, 49.5 s.
- Built in Remotion (this repo), not the keploy-video HTML runtime, so the existing caption pipeline can be reused.
- Animation first; captions and voice come after the picture is approved (user's call).
- Bottom band (y > 930) kept clear for captions.

### House rules overridden by the user's brief
- Light world only (no dark Problem/Stakes world).
- Opens on a promise, not a problem.
- Native 16:9 instead of 9:16 + to_16x9.
- Skeleton code and UI instead of real product output, except the record/replay scene, which uses the product's own labels (KEPLOY RECORDING, KEPLOY SANDBOX, KEPLOY REGRESSION SUITE, mocked by Keploy).

### Scenes
1. Promise (0 to 10 s): production stack casts a shadow, it stands up as a grey replica, folds into a shadow card, the card scans agent-written code (Claude, OpenAI, Cursor, Copilot, Windsurf, Gemini); one line caught.
2. Minimal effort (10 to 16.5 s): app plus 8 services in colour, cursor presses Shadow, grey copy peels off, titled SHADOW.
3. No scripts, fewer tokens, coverage (16.5 to 25 s): script backspaced away, editor folds into a token card ringed by agents with a falling line, card opens into a coverage map.
4. Record and replay (25 to 34 s): recording ring, sandbox with mocks, regression suite, replay with live traffic gone.
5. Scale (34 to 39 s): pull back through a tilted plane of thousands of sandboxes lit in a wave.
6. Shift left (39 to 44.5 s): delivery rail, shadow slides from production to a gate before CI; one change caught, the next passes to users.
7. CTA (44.5 to 49.5 s): agent PR with a Keploy shadow tests check passing, push into the light end card (ink logo, keploy.io).

### Motif
The shadow (grey dashed replica of a real thing): S1, S2, S4 sandbox, S6 gate.

### Open
- Antigravity logo: no official SVG found in icon packs; needs the file from the user.
- "a million agents" not claimed anywhere on screen.

## 2026-11-26 · v2 (user feedback on v1)
- Background: grid, side gradients, warm pools and grain removed. Back to the earlier reels' look: plain white with a faint dot grid (44px), at lower opacity than src/kit/DotGrid. Lesson: this user prefers plain dotted grounds over grain and washes.
- Production redrawn as a real system (ProdSystem.tsx): a cluster of users plus a faint halo of many more sending requests, the app, and nine real dependencies (Postgres, Redis, Stripe, Kafka, MongoDB, Elasticsearch, Twilio, MySQL, Auth0) on a fan. White and colourful.
- Shadow is no longer a cast floor shadow. A grey copy is pulled out of the production card itself, with motion echoes, and drains of colour to a lifeless dashed replica (Split in ProdSystem.tsx).
- Kept (user approved): the replica folding into the small shadow card.
- Fixed: the small card's widening into the scan band. It jumped about 76px and switched material abruptly; now it docks first, then widens over 36 frames with crossfaded materials, and the scan continues from the same y.
- Agents in the code shot: scattered on both sides with curved wires into the editor, packets flowing along them, each logo eased in with a blur and rise.
- S2 now reuses the same production system and the same shadow move; the Shadow button press is kept as the trigger.
- Length 49.9 s. Render: out/shadow-testing/shadow-testing-silent-v2.mp4 (v1 kept).

## 2026-11-26 · final v1 (voice + captions)
- Script approved by the user as written (kept: "one of the best ways", "production-like confidence", "maximum regression coverage", "a million agents", "secure"; flagged, user kept them).
- Voice: "Amaan (instant clone)" 3yPs30U1sTQLiP3hCwa6, eleven_v4, one take, seed 7, defaults (stability .5, similarity .75, style 0). Raw take and timestamps in .models/shadow-vo/.
- Rows cut at measured silences (alignment drifts by up to 0.4 s at [pause] tags) and placed per scene by build-vo.py; captions use the take's word timestamps shifted per row.
- Transcript (whisper base.en) word-perfect; "Keploy" heard as "Kepler" without a prompt, correct with one: a model vocabulary gap, not the voice.
- Retimed to fit the closing line: S1 310 -> 298, S2 195 -> 150, S7 150 -> 207 (push and end card later). Total 1495 frames, 49.8 s.
- Music: audio/bgm-trimmed.mp3 via scripts-add-music.mjs, gain 0.11, ducked 9 dB under speech; then loudnorm to -14 LUFS, -1 dBTP.
- Export: out/shadow-testing/FINAL-keploy-shadow-testing-50s.mp4 (masters in out/shadow-testing/_masters/).

## 2026-11-26 · final v2 (tighter picture, one new line)
- User: too many stretches of picture with no voice; speed the picture up rather than the voice.
- Added a per-scene time warp (kit Warp/useF): scenes keep authoring in source frames; the film maps to them. Holds squeezed hardest; the shadow pull-out and fold stay closest to 1x.
  S1 9.9 -> 6.2 s, S2 5.0 -> 3.6 s, S3 x1.56, S4 x1.18, S5 x1.09.
- New line after "right after you commit": "So you test things before anything reaches your real users. That's how you catch regressions before anything goes wrong." Generated alone with previous_text/next_text for continuity (take2), same voice and seed.
- S6 retimed to carry it (165 -> 321 frames): change is written and committed, carried to the gate on "before anything reaches your real users", caught on "catch regressions", the fixed one passes to users on "before anything goes wrong".
- Voice rows now run back to back with natural gaps; no silence over 1.5 s in the voice track. Length 45.5 s.
- Export: out/shadow-testing/FINAL-keploy-shadow-testing-v2-45s.mp4 (v1 final kept).

## 2026-11-26 · final v3 (PR scene, outro, sound effects)
- S7 rebuilt as a GitHub-style "Open a pull request" page by Claude (base: main <- claude/fix-orders): five checks with spinners, the Keploy row labelled "Shadow tests" with the mark, "All checks have passed", a green "Create pull request" (GitHub's own greens, PR UI only) that arms and is pressed on "opens a PR".
- Outro: the PR card folds into an address card; app.keploy.io types in with a caret and a go button; above it the Keploy mark fades in centred, then the name slides out from behind it (logo split by clip at 190/654 of the SVG width).
- New closing line (take3, with previous_text): "So, how are you testing today? [pause] Try Keploy for catching regressions before they reach your real users." About 0.75 s gap before it plus a 0.9 s pause after "today?".
- Dots lowered from .55 to .36 opacity.
- Sound effects: house palette (keploy_sfx.py) to match the reference cut ~/Downloads/shadow-testing-v3-final.mp4 (ticks, pops, whooshes on moves, hum under the scan and the scale shot, one impact on the logo). Cued per event frame through the same speed map as the picture (build-sfx.py). Mixed at about 14 dB under the voice (-32.8 LUFS) and ducked further under speech; final -14 LUFS, -1 dBTP.
- Length 49.97 s. Export: out/shadow-testing/FINAL-keploy-shadow-testing-v3-50s.mp4.

## 2026-11-26 · final v5 (script additions, coverage view, shift-left redesign)
- Card edges were reported as "gone": nothing had changed, but on the plain white page the slate-200 border and soft shadow did not separate white from white. Added T.edge (#d3dbe5) for outer card borders and stronger shCard/shRaised. Dots .36 -> .28.
- Voice, new lines (t4, t5, t6, each with previous/next text):
  R3 "You don't need test scripts, a real environment, or a lot of token bandwidth to reach maximum regression coverage."
  R4 "... and replay it later, locally or on non-prod images, without any test data or environment."
  R6 "That gives you a reality check, and shifts testing left. You can run it locally before you even commit, or in CI on every push."
- S3 rewritten in film frames: script backspaced, editor becomes an ENVIRONMENT card that powers down on "environment", token card, then a schema coverage view (JSON-schema-like skeleton lines tinted green / yellow / red, line numbers, "coverage 78.4%" pill counting up, from the user's reference).
- S6 redesigned: rail Code (laptop), Commit, [gate], Pull request, Production, Users. The shadow docks between Commit and Pull request as the CI gate ("CI · EVERY PUSH"); a small copy hops onto the laptop on "locally" (chip LOCAL, passes). Change caught at the gate, fixed one passes to users.
- S7: GitHub's classic gradient green on "Create pull request" (#34d058 -> #28a745); outro faster (fold 100-124, mark 114, name 124, typing 2 frames per character); logo 430 -> 580 wide and 44 px above the address card; the name slides out solid from behind the mark.
- S4 retimed with a speed map to carry the longer replay line.
- Music: the trimmed bed was 52 s; used the same section of audio/bgm.mp3 (from 39.55 s) so it covers 60 s.
- Length 59.8 s (over the original 50 s brief because of the added lines; flagged to the user).
- Transcript word-perfect. Export: out/shadow-testing/FINAL-keploy-shadow-testing-v5-60s.mp4, copy in ~/Downloads/keploy-shadow-testing-final-v5.mp4.

## 2026-11-26 · final v6
- Outro question removed at the user's request ("boring and slow"): the close is now only "Try Keploy for catching regressions before they reach your real users." (take3 cut from 2.95 s), 0.4 s after the PR line. S7 362 -> 262 frames; sweep moved to just after the typing.
- Length 56.5 s. Export: out/shadow-testing/FINAL-keploy-shadow-testing-v6-56s.mp4, copy in ~/Downloads/keploy-shadow-testing-final-v6.mp4.

## 2026-11-26 · final v7
- S4 replay: the live request column gives way to a REPLAYS ON panel timed to the line: Local (check on "locally"), Non-prod image (check on "non-prod images"), then test data and environment tiles struck through on "without any test data or environment". Sounds: two pass ticks, two duds.
- S3 coverage raised to 94.6%; the schema lines are now mostly green (one red, one yellow) so the picture matches "maximum regression coverage". The number is illustrative, not from a run.
- Length 56.5 s. Export: out/shadow-testing/FINAL-keploy-shadow-testing-v7-56s.mp4, copy in ~/Downloads/keploy-shadow-testing-final-v7.mp4.
