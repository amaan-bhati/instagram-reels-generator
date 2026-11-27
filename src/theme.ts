/**
 * Keploy video design tokens.
 * Source: brand/DESIGN-tautology-trap.md §1 (token table) + §2 (typography).
 *
 * RULE: never hardcode a hex in a scene. Import `colors as C` and use tokens.
 * `npm run lint:tokens` fails the build if a raw hex appears under src/scenes.
 */

export const colors = {
  // base
  bg: '#FFFFFF',
  bgDeep: '#F4F6F8',
  dot: '#E7EBF0',

  // light editor card
  codeBg: '#FFFFFF',
  codeBar: '#EEF1F5',
  codeStroke: '#E2E8F0',

  // code syntax
  synKey: '#2563EB',
  synStr: '#15803D',
  synPunc: '#64748B',

  // accent (the ONLY accent)
  orange: '#F26A21',
  orangeDeep: '#E8590E',
  amber: '#F9A825',

  // semantic: fail / drift
  exposed: '#E11D48',
  exposedBg: '#FEE2E2',

  // semantic: pass / matches baseline
  masked: '#059669',
  maskedBright: '#10B981',
  maskedBg: '#86EFAC',

  // text
  /** text/glyphs sitting on a filled gradient */
  onBrand: '#FFFFFF',
  /** text sitting on grad.brandLight. Dark, so the fill can be light. */
  onBrandLight: '#7C2D12',
  /**
   * The accent inside the call to action line.
   *
   * Small body text, so it is held to 4.5:1 rather than the 3:1 a headline or a
   * shape gets. `orangeDeep` is 3.58:1 and would have failed that; this is the
   * deep stop of the brand ramp at 4.85:1.
   */
  ctaAccent: '#C44A0A',

  text: '#1C2434',
  textDim: '#64748B',
  textFaint: '#94A3B8',
} as const;

/**
 * Per dependency colours, from the reference diagram.
 *
 * DESIGN 0.3 allows one accent, so this is a deliberate, requested exception.
 * The justification that makes it defensible: these read as third party service
 * identities rather than as Keploy accents, the same way a logo does, and
 * colour coding the connector to its card is what makes three simultaneous
 * call paths legible at a glance. If it ever needs to come back inside the
 * rule, set every `line` and `tint` below to colors.orange and the layout
 * still works.
 */
export const deps = {
  postgres: {line: '#C2740A', tint: 'rgba(194,116,10,0.12)', text: '#8A5208'},
  redis: {line: '#2563EB', tint: 'rgba(37,99,235,0.10)', text: '#1D4ED8'},
  mail: {line: '#7C3AED', tint: 'rgba(124,58,237,0.10)', text: '#6D28D9'},
} as const;

/**
 * The real service brand colours, for the cut that uses real logos.
 *
 * Added ALONGSIDE `deps` rather than replacing it, because every earlier
 * variant's geometry and palette has to keep rendering byte for byte the same.
 *
 * All three `line` values clear 4.5:1 on white unaided, which is better than
 * the 3:1 that WCAG 1.4.11 asks of a graphical element, so the glyph and the
 * label can share one colour. Redis is the exception: #FF4438 measures 3.42:1,
 * fine for the mark and short of the floor for the name beside it, so the text
 * is the same hue darkened 14% to 4.51:1.
 *
 * Redis brand red sits close to `colors.exposed`, which means failure
 * everywhere else in the reel. It is not a collision in practice: dependency
 * cards appear only in the record and replay beats, and neither of those has a
 * failure state anywhere in frame.
 */
export const depBrand = {
  postgres: {line: '#4169E1', tint: 'rgba(65,105,225,0.10)', text: '#4169E1'},
  redis: {line: '#FF4438', tint: 'rgba(255,68,56,0.10)', text: '#DB3A30'},
  stripe: {line: '#635BFF', tint: 'rgba(99,91,255,0.10)', text: '#635BFF'},
} as const;

export const radius = {sm: 10, md: 16, lg: 24, pill: 999} as const;

export const shadow = {
  soft: '0 3px 14px rgba(28,36,52,0.055)',
  card: '0 22px 60px rgba(28,36,52,0.10), 0 3px 10px rgba(28,36,52,0.05)',
  orange: '0 16px 44px rgba(247,107,28,0.26)',
  red: '0 16px 44px rgba(225,29,72,0.20)',
  lift: '0 10px 28px rgba(28,36,52,0.08)',
} as const;

/** Lit top edge, applied to cards. */
export const highlight = 'inset 0 1px 0 rgba(255,255,255,0.9)';

/**
 * Gradients.
 *
 * These started as the logo ramp (#FAD961 to #F76B1C) so that accent surfaces
 * matched the mark. That was wrong for anything carrying text: white on
 * #FAD961 measures 1.39:1. Two rounds of review later, every ramp below is
 * held to 4.5:1 at BOTH stops, not just the 3:1 large-text floor, because
 * these chips are small on a phone and the light stop was what kept reading as
 * washed out.
 *
 * `logo` keeps the original ramp. It is correct for the mark, which is an
 * image, and wrong for everything else.
 *
 * scripts-lint-contrast.mjs enforces all of this.
 */
export const grad = {
  /** fills that carry white text. Both stops clear WCAG AA large text. */
  brand: 'linear-gradient(135deg, #C44A0A 0%, #9A3208 100%)',
  /** gradient TEXT on the white page. Dark enough to read at display sizes. */
  brandText: 'linear-gradient(135deg, #C44A0A 0%, #96300A 100%)',
  /**
   * Light orange fill, carrying DARK text.
   *
   * `brand` is a deep ramp because it has to hold white text at 4.5:1, and the
   * note was that on a pill it reads brown rather than orange. Inverting which
   * side is dark fixes that without giving up contrast: colors.onBrandLight
   * measures 8.18:1 on the light stop and 5.56:1 on the deep one, better than
   * white on `brand` manages. The fill is only 1.15 to 1.69:1 against the white
   * page, so anything using it needs a border to have an edge.
   */
  brandLight: 'linear-gradient(135deg, #FFEDD5 0%, #FDBA74 100%)',
  /**
   * The brand text ramp running VERTICALLY.
   *
   * For a line split into two spans, where one of them animates. A 135deg ramp
   * gives each span a different slice of the gradient and leaves a visible
   * seam between them; a vertical ramp is identical at any x, so the two
   * spans match exactly.
   */
  brandTextV: 'linear-gradient(180deg, #C44A0A 0%, #96300A 100%)',
  /** the logo ramp. Correct for the mark itself, never for text or fills. */
  logo: 'linear-gradient(135deg, #FAD961 0%, #F76B1C 100%)',
  brandSoft: 'linear-gradient(135deg, rgba(247,107,28,0.14) 0%, rgba(232,89,14,0.12) 100%)',
  pass: 'linear-gradient(135deg, #0A7E56 0%, #036049 100%)',
  passSoft: 'linear-gradient(135deg, rgba(52,211,153,0.18) 0%, rgba(5,150,105,0.13) 100%)',
  fail: 'linear-gradient(135deg, #DC2F50 0%, #A81834 100%)',
  failSoft: 'linear-gradient(135deg, rgba(251,113,133,0.18) 0%, rgba(220,38,38,0.13) 100%)',
  neutral: 'linear-gradient(135deg, #F8FAFC 0%, #EEF2F7 100%)',
  skeleton: 'linear-gradient(90deg, #EDF1F6 0%, #E2E8F0 50%, #EDF1F6 100%)',
} as const;

export const gradient = {
  orange: grad.brand,
} as const;

/**
 * Canvas + safe zones.
 *
 * DESIGN §0.6 says y~1790, but that only clears Instagram's very bottom bar.
 * In practice Reels/LinkedIn paint the profile row, caption, and the like/
 * comment/share rail over roughly the bottom third of the frame. So the real
 * content floor is ~1340 and the bottom ~580px is left deliberately empty.
 * Everything sits in the upper-middle, which is also where the eye lands.
 */
export const canvas = {
  width: 1080,
  height: 1920,
  fps: 30,
  safeTop: 190,
  /** Hard floor. Nothing legible may cross this. */
  safeBottom: 1340,
  /** Caption band sits just above the floor. */
  captionTop: 1210,
  /** Stage centres content between safeTop and this. */
  stageBottom: 1180,
  gutter: 72,

  /*
   * Caption-led layout.
   *
   * The spoken caption sits at the TOP, in the slot the heading used to hold,
   * which frees the whole lower frame for the diagram.
   *
   * `capTop` is where the caption's FIRST LINE starts and it is the same
   * number for every scene in the reel. It sat at 156 when this band replaced
   * the headings, which read as pinned to the very top of the frame; 300 puts
   * it into the upper third where the eye actually lands, and every scene
   * still shares the one value. That is the point: the caption is the
   * heading, and a heading that sits at a different height each beat makes the
   * eye hunt for it eleven times. Whatever a caption's length, its first row
   * of type lands here.
   *
   * `capBand` is reserved for the caption at a fixed height, sized to the
   * tallest caption in the reel (three rows at the largest caption size, which
   * measures 211px). Fixed, so that content below it also starts at one
   * constant y. A shorter caption leaves a little air rather than pulling the
   * diagram up to meet it: the alternative moves the content top per scene,
   * which trades a small constant gap for eleven small jumps.
   *
   * Content then starts `capGap` below the band and is TOP ALIGNED, not
   * centred. Centring it in the tall lower half was what put a screen's worth
   * of white between the caption and the diagram; anchoring it just under the
   * caption keeps the two as one block and the eye barely travels.
   *
   * `stageFloor` leaves 250px, 13% of the frame, empty at the bottom. The trade
   * is deliberate: the lowest ~330px of a tall diagram can sit behind the
   * platform's own profile and action UI, so keep shapes there and text above.
   */
  capTop: 300,
  capBand: 234,
  capGap: 22,
  stageFloor: 1670,
} as const;

/** Top of the content area: immediately below the reserved caption band. */
export const stageTop = canvas.capTop + canvas.capBand + canvas.capGap; // 556

/** DESIGN §2: min on-screen text ~30px, code ~27px nowrap. */
export const type = {
  minBody: 30,
  code: 27,
} as const;
