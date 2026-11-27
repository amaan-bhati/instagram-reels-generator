/**
 * Per scene caption words for the final-voice-1 take, scene-relative onsets.
 *
 * Same voice as final-voice-0, read slower, and the pauses land differently
 * enough to change the structure: twelve sentences rather than eleven. The
 * opening claim becomes its own sentence and its tail is absorbed into the
 * hook, so the hook carries 25 words across 7.47s.
 *
 * whisper shattered "Keploy" into four tokens (K / ep / l / oy) on this take,
 * which the merge list in audio/caption-fixes.json puts back together with the
 * first token's start and the last one's end.
 *
 * Do not edit by hand. Regenerate when the voiceover changes.
 */
import type {SpokenWord} from '../../kit/SpokenCaption';

export const W: Record<string, SpokenWord[]> = {
  /** 64f: "Your app is going to break in production." */
  intro: [
    {word: "Your", at: 4, end: 9},
    {word: "app", at: 9, end: 14},
    {word: "is", at: 14, end: 19},
    {word: "going", at: 19, end: 26},
    {word: "to", at: 26, end: 31},
    {word: "break", at: 31, end: 39},
    {word: "in", at: 39, end: 44},
    {word: "production.", at: 44, end: 64},
  ],
  /** 224f: "If you're still writing the tests with AI, your AI wrote the feature, wrote the tests based on the code it wrote, and shipped it." */
  hook: [
    {word: "If", at: 1, end: 6},
    {word: "you're", at: 6, end: 18},
    {word: "still", at: 18, end: 28},
    {word: "writing", at: 28, end: 43},
    {word: "the", at: 43, end: 49},
    {word: "tests", at: 49, end: 59},
    {word: "with", at: 59, end: 69},
    {word: "AI,", at: 69, end: 78},
    {word: "your", at: 78, end: 86},
    {word: "AI", at: 86, end: 91},
    {word: "wrote", at: 91, end: 103},
    {word: "the", at: 103, end: 109},
    {word: "feature,", at: 109, end: 126},
    {word: "wrote", at: 126, end: 134},
    {word: "the", at: 134, end: 139},
    {word: "tests", at: 139, end: 148},
    {word: "based", at: 148, end: 154},
    {word: "on", at: 154, end: 159},
    {word: "the", at: 159, end: 165},
    {word: "code", at: 165, end: 172},
    {word: "it", at: 172, end: 178},
    {word: "wrote,", at: 178, end: 194},
    {word: "and", at: 194, end: 200},
    {word: "shipped", at: 200, end: 214},
    {word: "it.", at: 214, end: 224},
  ],
  /** 81f: "One feature added or updated by the AI." */
  blastEdit: [
    {word: "One", at: 0, end: 7},
    {word: "feature", at: 7, end: 24},
    {word: "added", at: 24, end: 35},
    {word: "or", at: 35, end: 40},
    {word: "updated", at: 40, end: 57},
    {word: "by", at: 57, end: 64},
    {word: "the", at: 64, end: 69},
    {word: "AI.", at: 69, end: 81},
  ],
  /** 114f: "Three others broke due to the blast radius and regressions shipped." */
  blastBreak: [
    {word: "Three", at: 1, end: 10},
    {word: "others", at: 10, end: 21},
    {word: "broke", at: 21, end: 30},
    {word: "due", at: 30, end: 35},
    {word: "to", at: 35, end: 40},
    {word: "the", at: 40, end: 45},
    {word: "blast", at: 45, end: 55},
    {word: "radius", at: 55, end: 67},
    {word: "and", at: 67, end: 73},
    {word: "regressions", at: 73, end: 94},
    {word: "shipped.", at: 94, end: 114},
  ],
  /** 183f: "While writing the tests, AI could only imagine few test cases and handful of people using it." */
  aiUsers: [
    {word: "While", at: 1, end: 12},
    {word: "writing", at: 12, end: 29},
    {word: "the", at: 29, end: 35},
    {word: "tests,", at: 35, end: 52},
    {word: "AI", at: 52, end: 57},
    {word: "could", at: 57, end: 69},
    {word: "only", at: 69, end: 77},
    {word: "imagine", at: 77, end: 93},
    {word: "few", at: 93, end: 101},
    {word: "test", at: 101, end: 110},
    {word: "cases", at: 110, end: 123},
    {word: "and", at: 123, end: 129},
    {word: "handful", at: 129, end: 143},
    {word: "of", at: 143, end: 148},
    {word: "people", at: 148, end: 161},
    {word: "using", at: 161, end: 171},
    {word: "it.", at: 171, end: 183},
  ],
  /** 90f: "Something has to think of the missed cases to fix that." */
  question: [
    {word: "Something", at: 0, end: 13},
    {word: "has", at: 13, end: 18},
    {word: "to", at: 18, end: 23},
    {word: "think", at: 23, end: 28},
    {word: "of", at: 28, end: 33},
    {word: "the", at: 33, end: 38},
    {word: "missed", at: 38, end: 47},
    {word: "cases", at: 47, end: 56},
    {word: "to", at: 56, end: 66},
    {word: "fix", at: 66, end: 71},
    {word: "that.", at: 71, end: 90},
  ],
  /** 100f: "So Keploy learns and understands your app's traffic." */
  keployUsers: [
    {word: "So", at: 0, end: 5},
    {word: "Keploy", at: 5, end: 17},
    {word: "learns", at: 17, end: 31},
    {word: "and", at: 31, end: 38},
    {word: "understands", at: 38, end: 59},
    {word: "your", at: 59, end: 68},
    {word: "app's", at: 68, end: 79},
    {word: "traffic.", at: 79, end: 98},
  ],
  /** 188f: "Keploy then safely observes your app's live traffic and the network calls it made to turn them into test cases." */
  record: [
    {word: "Keploy", at: 1, end: 11},
    {word: "then", at: 11, end: 20},
    {word: "safely", at: 20, end: 32},
    {word: "observes", at: 32, end: 49},
    {word: "your", at: 49, end: 57},
    {word: "app's", at: 57, end: 68},
    {word: "live", at: 68, end: 77},
    {word: "traffic", at: 77, end: 92},
    {word: "and", at: 92, end: 97},
    {word: "the", at: 97, end: 102},
    {word: "network", at: 102, end: 114},
    {word: "calls", at: 114, end: 121},
    {word: "it", at: 121, end: 126},
    {word: "made", at: 126, end: 132},
    {word: "to", at: 132, end: 137},
    {word: "turn", at: 137, end: 145},
    {word: "them", at: 145, end: 158},
    {word: "into", at: 158, end: 163},
    {word: "test", at: 163, end: 171},
    {word: "cases.", at: 171, end: 188},
  ],
  /** 186f: "Then Keploy segregates it all into unique test suites, covering tests and the edge cases as well." */
  generate: [
    {word: "Then", at: 0, end: 8},
    {word: "Keploy", at: 8, end: 22},
    {word: "segregates", at: 22, end: 41},
    {word: "it", at: 41, end: 46},
    {word: "all", at: 46, end: 54},
    {word: "into", at: 54, end: 68},
    {word: "unique", at: 68, end: 79},
    {word: "test", at: 79, end: 86},
    {word: "suites,", at: 86, end: 101},
    {word: "covering", at: 101, end: 121},
    {word: "tests", at: 121, end: 134},
    {word: "and", at: 134, end: 140},
    {word: "the", at: 140, end: 148},
    {word: "edge", at: 148, end: 158},
    {word: "cases", at: 158, end: 170},
    {word: "as", at: 170, end: 175},
    {word: "well.", at: 175, end: 186},
  ],
  /** 91f: "Then replays every test against what it recorded." */
  replay: [
    {word: "Then", at: 0, end: 8},
    {word: "replays", at: 8, end: 23},
    {word: "every", at: 23, end: 33},
    {word: "test", at: 33, end: 41},
    {word: "against", at: 41, end: 55},
    {word: "what", at: 55, end: 63},
    {word: "it", at: 63, end: 68},
    {word: "recorded.", at: 68, end: 91},
  ],
  /** 134f: "Keploy will figure out passes and failures together, so nothing slips through." */
  verify: [
    {word: "Keploy", at: 0, end: 11},
    {word: "will", at: 11, end: 18},
    {word: "figure", at: 18, end: 29},
    {word: "out", at: 29, end: 35},
    {word: "passes", at: 35, end: 46},
    {word: "and", at: 46, end: 52},
    {word: "failures", at: 52, end: 68},
    {word: "together,", at: 68, end: 83},
    {word: "so", at: 83, end: 88},
    {word: "nothing", at: 88, end: 103},
    {word: "slips", at: 103, end: 113},
    {word: "through.", at: 113, end: 134},
  ],
  /** 91f: "Find what breaks before your users do." */
  payoff: [
    {word: "Find", at: 1, end: 9},
    {word: "what", at: 9, end: 18},
    {word: "breaks", at: 18, end: 31},
    {word: "before", at: 31, end: 45},
    {word: "your", at: 45, end: 53},
    {word: "users", at: 53, end: 68},
    {word: "do.", at: 68, end: 75},
  ],
};
