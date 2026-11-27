"""
Builds the shadow film's voice track and captions from one ElevenLabs take.

Each row is cut out of the take at its measured silences (not the alignment,
which drifts at [pause] tags) and placed at a fixed film time, so a row can
never push a later one off its scene. Caption words keep the take's own
timestamps, shifted by the same offset as their row.

  python3 src/videos/shadow-testing/build-vo.py
"""
import json, subprocess

TAKES = {
    1: (".models/shadow-vo/take1.mp3", json.load(open(".models/shadow-vo/take1.words.json"))),
    2: (".models/shadow-vo/take2.mp3", json.load(open(".models/shadow-vo/take2.words.json"))),
    3: (".models/shadow-vo/take3.mp3", json.load(open(".models/shadow-vo/take3.words.json"))),
    4: (".models/shadow-vo/t4.mp3", json.load(open(".models/shadow-vo/t4.words.json"))),
    5: (".models/shadow-vo/t5.mp3", json.load(open(".models/shadow-vo/t5.words.json"))),
    6: (".models/shadow-vo/t6.mp3", json.load(open(".models/shadow-vo/t6.words.json"))),
}
FPS = 30
TOTAL = 1694 / FPS

# take, first word, (cut start, cut end) from silencedetect, film placement (s), caption chunk sizes
ROWS = [
    (1, "Shadow", 0.00, 4.54, 0.33, [9, 8]),
    (1, "It", 5.10, 8.66, 6.20, [4, 6]),
    (4, "You", 0.00, 6.19, 10.00, [5, 3, 6, 5]),
    (5, "So", 0.00, 10.94, 16.55, [8, 7, 4, 5, 6]),
    (1, "In", 21.61, 25.91, 27.85, [5, 8]),
    (6, "That", 0.00, 8.48, 32.50, [6, 4, 5, 4, 6]),
    (2, "So", 0.00, 6.60, 40.95, [6, 4, 5, 4]),
    (1, "Or", 30.87, 34.07, 47.90, [7, 5]),
    (3, "Try", 2.95, 6.88, 51.50, [5, 6]),
]

chunks = []
for take, first, a, b, at, sizes in ROWS:
    W = TAKES[take][1]
    k0 = next(k for k, w in enumerate(W) if w["w"] == first and w["s"] >= a - 0.6 and (k == 0 or W[k - 1]["w"][-1] in ".?"))
    ws = [w for w in W[k0:] if w["s"] < b]
    assert sum(sizes) == len(ws), (first, sizes, [w["w"] for w in ws])
    off = at - a
    k = 0
    for n in sizes:
        part = ws[k:k + n]
        k += n
        chunks.append([{"word": w["w"], "at": round((w["s"] + off) * FPS), "end": round((min(w["e"], b) + off) * FPS)} for w in part])

# each chunk holds until the next one starts (or 12 frames after its last word)
for i, c in enumerate(chunks):
    nxt = chunks[i + 1][0]["at"] - 2 if i + 1 < len(chunks) else c[-1]["end"] + 12
    gap_end = c[-1]["end"] + 12
    out = {"from": c[0]["at"] - 4, "to": min(nxt, gap_end) if nxt - c[-1]["end"] > 30 else nxt, "words": c}
    chunks[i] = out
json.dump(chunks, open("src/videos/shadow-testing/captions.json", "w"), indent=1)

# audio: cut, place, mix
filt = []
for r, (take, _, a, b, at, _) in enumerate(ROWS):
    ms = int(round(at * 1000))
    filt.append(f"[{take - 1}:a]atrim=start={a}:end={b},asetpts=PTS-STARTPTS,afade=t=in:d=0.03,afade=t=out:st={b - a - 0.06:.3f}:d=0.06,adelay={ms}|{ms}[r{r}]")
mix = "".join(f"[r{r}]" for r in range(len(ROWS)))
filt.append(f"{mix}amix=inputs={len(ROWS)}:normalize=0,apad,atrim=end={TOTAL}[out]")
subprocess.run(["ffmpeg", "-v", "error", "-y", *sum([["-i", TAKES[k][0]] for k in sorted(TAKES)], []), "-filter_complex", ";".join(filt), "-map", "[out]", "-ar", "48000", "-ac", "2", "public/shadow/vo.wav"], check=True)
print("chunks", len(chunks), "rows", len(ROWS))
for c in chunks:
    print(f'{c["from"]/FPS:6.2f}-{c["to"]/FPS:6.2f}  ' + " ".join(w["word"] for w in c["words"]))
