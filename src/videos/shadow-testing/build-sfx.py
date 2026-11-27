"""
Sound effects for the shadow film, from the house palette (keploy-video skill,
scripts/keploy_sfx.py). Every cue is a scene's own event frame, mapped through
the same per-scene speed map as the picture (ShadowFilm.tsx), so a sound lands
on the frame its animation acts.

  ~/.claude/skills/keploy-video/.venv/bin/python src/videos/shadow-testing/build-sfx.py
Writes public/shadow/sfx.wav (raw, unmastered; mixed low under voice and music).
"""
import math, os, sys
sys.path.insert(0, os.path.expanduser("~/.claude/skills/keploy-video/scripts"))
from keploy_sfx import Timeline, P  # noqa: E402

FPS = 30
# keep in step with ShadowFilm.tsx
SCENES = {
    "S1": [[0, 0], [40, 28], [62, 38], [112, 72], [136, 84], [172, 106], [214, 132], [240, 150], [290, 182], [298, 186]],
    "S2": [[0, 0], [30, 16], [72, 46], [134, 94], [150, 107]],
    "S3": [[0, 0], [200, 200]],
    "S4": [[0, 0], [34, 88], [76, 118], [104, 138], [150, 166], [270, 339]],
    "S5": [[0, 0], [150, 138]],
    "S6": [[0, 0], [462, 462]],
    "S7": [[0, 0], [262, 262]],
}
ORDER = ["S1", "S2", "S3", "S4", "S5", "S6", "S7"]
START, acc = {}, 0
for k in ORDER:
    START[k] = acc
    acc += SCENES[k][-1][1]
TOTAL = acc / FPS


def film(scene, src):
    keys = SCENES[scene]
    for i in range(1, len(keys)):
        s0, f0 = keys[i - 1]
        s1, f1 = keys[i]
        if src <= s1 or i == len(keys) - 1:
            return (START[scene] + f0 + (src - s0) * (f1 - f0) / (s1 - s0)) / FPS


def bez(t, p1x=.65, p1y=0, p2x=.35, p2y=1):
    """cubic-bezier easing, as Easing.bezier"""
    lo, hi = 0.0, 1.0
    for _ in range(40):
        m = (lo + hi) / 2
        x = 3 * (1 - m) ** 2 * m * p1x + 3 * (1 - m) * m * m * p2x + m ** 3
        lo, hi = (m, hi) if x < t else (lo, m)
    m = (lo + hi) / 2
    return 3 * (1 - m) ** 2 * m * p1y + 3 * (1 - m) * m * m * p2y + m ** 3


tl = Timeline(TOTAL, FPS)
cue = lambda sc, f, sig, g=1.0, pan=0.0: tl.place(sig, film(sc, f), g, pan)
PENTA = [523, 587, 659, 784, 880, 1047]

# ---------------- S1: production, the shadow, the fold, the code scan
cue("S1", 2, P.pop(440), .45)
for f, fr in [(12, 2000), (18, 2200), (26, 2400)]:
    cue("S1", f, P.tick(fr), .3)
cue("S1", 62, P.whoosh(.8, 300, 3500, .55, -.2, .5), .55)
cue("S1", 108, P.pop(660), .35, .4)
cue("S1", 136, P.swish(.35), .45, .4)
cue("S1", 150, P.glass_tink(), .4, .4)
cue("S1", 172, P.whoosh(.9, 500, 2500, .5, 0, 0), .45)
for i, order in enumerate([0, 2, 4, 1, 3, 5]):
    cue("S1", 194 + order * 6, P.blip(PENTA[order]), .28, -.5 if i < 3 else .5)
cue("S1", 204, P.swish(.4), .3)
tl.place(P.hum(1.8, peak=.12), film("S1", 238), .55)
LINE0, LH, DOCK, END = 292, 42, 258, 824
for i in range(12):
    y = LINE0 + i * LH
    t = next(tt for tt in range(240, 291) if DOCK + (END - DOCK) * bez((tt - 240) / 50) >= y)
    if i == 8:
        cue("S1", t + 1, P.fail_blip(), .45)
    elif i % 2 == 0:
        cue("S1", t + 1, P.pass_tick(), .3)

# ---------------- S2: the Shadow button
cue("S2", 2, P.pop(440), .3)
cue("S2", 26, P.pop(700), .35)
cue("S2", 72, P.click(), .55)
cue("S2", 84, P.whoosh(.7, 300, 3500, .55, -.2, .5), .5)
cue("S2", 134, P.pop(660), .3, .4)

# ---------------- S3: scripts backspaced, environment powers down, tokens, coverage
t = 8
for n in range(10):
    if n % 2 == 0:
        cue("S3", t, P.key(n), .26)
    t += max(2, 5 - n * .4)
cue("S3", 44, P.swish(.35), .38)            # editor becomes the environment
cue("S3", 64, P.dud(.4), .35)              # it powers down
cue("S3", 86, P.swish(.35), .38)            # folds into the token card
for i in (0, 2, 4):
    cue("S3", 96 + i * 3, P.blip(PENTA[i]), .24, [-.5, 0, .5][i // 2])
cue("S3", 132, P.swish(.4), .38)            # opens into coverage
for f in (146, 156, 166, 176):
    cue("S3", f, P.slot_tick(), .2)
cue("S3", 186, P.ding(1320), .26)

# ---------------- S4: record, sandbox, suite, replay
for f in (2, 6, 10):
    cue("S4", f, P.tick(2200), .25, -.5)
cue("S4", 34, P.shimmer(.9), .3)
cue("S4", 44, P.pop(620), .3)
cue("S4", 76, P.shimmer(.8, 1760), .25, .2)
cue("S4", 90, P.tick(3000), .22, .2)
cue("S4", 102, P.tick(3000), .22, .2)
for k in range(3):
    cue("S4", 114 + k * 5, P.card_drop(k), .45, .5)
cue("S4", 150, P.whoosh(.7, 400, 3000, .45, .5, -.4), .45)
for n in range(0, 9, 2):
    cue("S4", 180 + n * 8, P.pass_tick(), .28, .5)
# where the replay runs: local, non-prod image; no test data, no environment
cue("S4", 166, P.swish(.35), .28, -.5)
cue("S4", 183, P.pass_tick(), .32, -.6)
cue("S4", 205, P.pass_tick(), .32, -.6)
cue("S4", 228, P.dud(.35), .3, -.6)
cue("S4", 260, P.dud(.35), .3, -.5)

# ---------------- S5: thousands of sandboxes
cue("S5", 0, P.pop(520), .35)
cue("S5", 18, P.whoosh(2.4, 200, 3000, .5, 0, 0), .45)
tl.place(P.hum(4.0, peak=.12), film("S5", 22), .55)
cue("S5", 70, P.pop(800), .28)

# ---------------- S6: shift left (local, CI on every push), caught, then through to users
cue("S6", 0, P.swish(.5), .3, -.3)
for f in (4, 12, 20):
    cue("S6", f, P.tick(2400), .22)
cue("S6", 18, P.pop(600), .3, .4)
cue("S6", 58, P.whoosh(.8, 300, 3200, .5, .5, -.2), .5)
cue("S6", 96, P.glass_tink(), .38)
cue("S6", 128, P.swish(.35), .3, -.5)        # copy hops onto the laptop
cue("S6", 166, P.pass_tick(), .35, -.6)       # local run passes
cue("S6", 206, P.pop(700), .3)                # CI label
cue("S6", 246, P.shimmer(.6), .25)            # the push runs the gate
cue("S6", 262, P.tick(2000), .25, -.6)
cue("S6", 292, P.blip(660), .3, -.4)          # committed
cue("S6", 300, P.swish(.4), .26, -.2)
cue("S6", 386, P.fail_blip(), .45)
cue("S6", 410, P.tick(2000), .25, -.6)
cue("S6", 434, P.pass_tick(), .35)
cue("S6", 452, P.ding(1568), .3, .6)

# ---------------- S7: the pull request, then the logo and the address
for f in (22, 31, 40, 50):
    cue("S7", f, P.pass_tick(), .25)
cue("S7", 64, P.ding(1320), .3)
cue("S7", 70, P.shimmer(.6), .25, .3)
cue("S7", 94, P.click(), .55, .3)
cue("S7", 100, P.swish(.4), .4)
cue("S7", 114, P.impact(1.4, 48, .6), .32)
cue("S7", 124, P.whoosh(.45, 600, 3000, .4, -.1, .4), .3)
for i in range(len("app.keploy.io")):
    cue("S7", round(132 + i * 2.0), P.key(i), .24)
cue("S7", round(132 + 13 * 2.0 + 6), P.pop(880), .3)

tl.render("public/shadow/sfx.wav", room=.16, fade_out=.8)
print("sfx", round(TOTAL, 2), "s")
