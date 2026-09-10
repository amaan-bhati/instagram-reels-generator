# Next recording — two lines rewritten

Two copy changes were requested that **cannot be applied to the current cut**,
because in this format the on-screen text is the spoken line: each word lights
as the voice says it, timed from that recording. Changing line 6 and line 7 on
screen without re-recording them would leave those two beats highlighting words
the voice never says.

So they are staged here. Paste the block below into ElevenLabs with the same
Zara voice and settings, drop the mp3 into `audio/`, and the pipeline rebuilds
the timeline, the captions and the line breaks from it.

## What changed

| line | was | now |
|------|-----|-----|
| 6 | Something has to think of the missed cases to fix that, so Keploy studies, learns, and understands your app. | Something has to think of the missed cases to fix that. Keploy learns and understands your app's traffic. |
| 7 | Keploy then safely observes your app and everything your app calls to turn them into test cases. | Keploy safely observes your application live traffic and its network calls to turn them into test cases. |

Line 6 is now two sentences. That matters: the pipeline cuts a scene at every
sentence boundary, so this take will produce **twelve** beats rather than
eleven, and the `--names` list gains one entry. The natural split puts
"Something has to think of the missed cases to fix that." on the question beat
and "Keploy learns and understands your app's traffic." on the Keploy graph,
which is closer to what those two visuals actually show than the single run-on
sentence was.

## Paste this into ElevenLabs

```
Your app is going to break in production if you're still writing the tests with AI.
Your AI wrote the feature, wrote the test based on the code it wrote, and shipped it.
One feature added or updated by the AI.
Three others broke due to the blast radius and regressions shipped.
While writing the test, AI could only imagine few test cases and handful of people using it.
Something has to think of the missed cases to fix that.
Keploy learns and understands your app's traffic.
Keploy safely observes your application live traffic and its network calls to turn them into test cases.
Then Keploy segregates it all into unique test suites covering tests and the edge cases as well.
Then replays every test against what it recorded.
Keploy will figure out passes and failures together, so nothing slips through.
Find what breaks before your users do.
```

## Then

```bash
ffmpeg -y -i audio/<new>.mp3 -ac 1 -ar 16000 .models/vo-next.wav
whisper-cli -m .models/ggml-base.en.bin -f .models/vo-next.wav -ml 1 -oj -of .models/vo-next
node scripts-align-words.mjs .models/vo-next.json --fps 30 --duration <measured> \
  --fix audio/caption-fixes.json \
  --names intro,hook,blastEdit,blastBreak,aiUsers,question,keployUsers,record,generate,replay,verify,payoff \
  --out-timeline src/videos/ai-regressions/timelineNext.ts \
  --out-words src/videos/ai-regressions/captionWordsNext.json
node scripts-cap-lines.mjs src/videos/ai-regressions/captionWordsNext.json \
  src/videos/ai-regressions/capSizes.json --out src/videos/ai-regressions/capLinesNext.ts
```
