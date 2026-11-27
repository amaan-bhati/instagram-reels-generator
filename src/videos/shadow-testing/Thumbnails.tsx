import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {loadFont} from '@remotion/google-fonts/Geist';
import {AGENTS, AgentTile, Check, ShadowGlyph, Skel, T, geistMono} from './kit';
import {ProdSystem, SYS_H, SYS_W} from './ProdSystem';

/**
 * Seven clean thumbnail styles for the shadow testing film, 1280x720 each.
 * One message on all of them: shadow testing is the fastest way to verify
 * LLM-generated code. Built from the film's own pieces; the official
 * full-colour Keploy logo (keploy-logo-full.svg).
 */
const {fontFamily: sans} = loadFont('normal', {weights: ['500', '600', '700', '800'], subsets: ['latin']});
const INK = '#0f172a';

/* ---------------------------------------------------------------- shared */
const Dots: React.FC<{o?: number}> = ({o = 0.45}) => (
  <AbsoluteFill style={{background: '#fff'}}>
    <AbsoluteFill style={{backgroundImage: `radial-gradient(rgba(203,213,225,${o}) 2px, transparent 2.2px)`, backgroundSize: '36px 36px'}} />
  </AbsoluteFill>
);

const Glow: React.FC<{x: number; y: number; r: number; o?: number}> = ({x, y, r, o = 0.14}) => (
  <div
    style={{
      position: 'absolute',
      left: x - r,
      top: y - r,
      width: r * 2,
      height: r * 2,
      borderRadius: r,
      background: `radial-gradient(circle, rgba(247,107,28,${o}) 0%, rgba(250,217,97,${o * 0.5}) 40%, rgba(255,255,255,0) 70%)`,
    }}
  />
);

/** the official full-colour logo */
const Logo: React.FC<{w?: number; style?: React.CSSProperties}> = ({w = 170, style}) => (
  <Img src={staticFile('shadow/keploy-logo-full.svg')} style={{width: w, height: (w * 185) / 560, ...style}} />
);

const Head: React.FC<{size: number; children: React.ReactNode; style?: React.CSSProperties; color?: string}> = ({size, children, style, color = INK}) => (
  <div style={{fontFamily: sans, fontWeight: 800, fontSize: size, lineHeight: 1.02, letterSpacing: '-0.04em', color, ...style}}>{children}</div>
);
const Hot: React.FC<{children: React.ReactNode}> = ({children}) => (
  <span style={{background: 'linear-gradient(135deg, #FAB23C 0%, #F76B1C 55%, #D9530F 100%)', WebkitBackgroundClip: 'text', color: 'transparent'}}>{children}</span>
);

const Eyebrow: React.FC<{children: React.ReactNode; dark?: boolean; style?: React.CSSProperties}> = ({children, dark = false, style}) => (
  <div
    style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: 10,
      padding: '9px 16px',
      borderRadius: 999,
      fontFamily: sans,
      fontWeight: 700,
      fontSize: 18,
      letterSpacing: '0.14em',
      color: dark ? '#FDBA74' : T.orangeDeep,
      background: dark ? 'rgba(247,107,28,0.12)' : '#FFF4EA',
      border: `1.5px solid ${dark ? 'rgba(247,107,28,0.45)' : 'rgba(247,107,28,0.4)'}`,
      ...style,
    }}
  >
    <ShadowGlyph size={20} color={dark ? '#FDBA74' : T.orangeDeep} />
    {children}
  </div>
);

const Label: React.FC<{children: React.ReactNode; dashed?: boolean; dot?: boolean; style?: React.CSSProperties}> = ({children, dashed, dot, style}) => (
  <div
    style={{
      position: 'absolute',
      display: 'inline-flex',
      alignItems: 'center',
      gap: 9,
      padding: '8px 14px',
      borderRadius: 999,
      fontFamily: sans,
      fontWeight: 700,
      fontSize: 15,
      letterSpacing: '0.14em',
      color: T.s600,
      background: '#fff',
      border: `1.5px ${dashed ? 'dashed' : 'solid'} ${dashed ? T.s300 : T.edge}`,
      boxShadow: T.shCard,
      ...style,
    }}
  >
    {dot ? <span style={{width: 10, height: 10, borderRadius: 10, background: T.cov}} /> : null}
    {dashed ? <ShadowGlyph size={18} /> : null}
    {children}
  </div>
);

const Sys: React.FC<{x: number; y: number; s: number; rot?: number; grey?: boolean; shadow?: string}> = ({x, y, s, rot = 0, grey = false, shadow}) => (
  <div style={{position: 'absolute', left: x, top: y, width: SYS_W, height: SYS_H, transform: `scale(${s}) rotate(${rot}deg)`, transformOrigin: '0 0', filter: shadow}}>
    <ProdSystem f={60} grey={grey} />
  </div>
);

const cardStyle = (extra: React.CSSProperties = {}): React.CSSProperties => ({
  position: 'absolute',
  background: '#fff',
  border: `1.5px solid ${T.edge}`,
  borderRadius: 24,
  boxShadow: '0 2px 4px rgba(15,23,42,.06), 0 30px 60px -24px rgba(15,23,42,.26)',
  ...style0,
  ...extra,
});
const style0: React.CSSProperties = {};

const Agents: React.FC<{size?: number; style?: React.CSSProperties}> = ({size = 62, style}) => (
  <div style={{display: 'flex', gap: 12, ...style}}>
    {AGENTS.slice(0, 5).map((a) => (
      <div key={a.name} style={{position: 'relative', width: size, height: size}}>
        <AgentTile name={a.name} color={a.color} x={size / 2} y={size / 2} size={size} />
      </div>
    ))}
  </div>
);

/* ------------------------------------------------- 1 · production and its shadow */
export const Thumb1: React.FC = () => (
  <AbsoluteFill>
    <Dots />
    <Glow x={1000} y={420} r={500} />
    <Sys x={640} y={250} s={0.6} grey />
    <Sys x={600} y={160} s={0.6} shadow="drop-shadow(0 30px 40px rgba(15,23,42,0.16))" />
    <Label dot style={{left: 640, top: 112}}>
      PRODUCTION
    </Label>
    <Label dashed style={{left: 1040, top: 556}}>
      SHADOW
    </Label>
    <div style={{position: 'absolute', left: 64, top: 150, width: 520}}>
      <Eyebrow>SHADOW TESTING</Eyebrow>
      <Head size={68} style={{marginTop: 24}}>
        The fastest way
        <br />
        to verify
        <br />
        <Hot><span style={{whiteSpace: 'nowrap'}}>LLM-generated</span></Hot>
        <br />
        code
      </Head>
    </div>
    <Logo w={170} style={{position: 'absolute', left: 64, top: 56}} />
  </AbsoluteFill>
);

/* ------------------------------------------------- 2 · the scan over agent code */
const SCAN_LINES: [number, number[], 'p' | 'f'][] = [
  [0, [70, 150, 90], 'p'],
  [1, [60, 110, 170], 'p'],
  [1, [90, 70, 130], 'p'],
  [2, [50, 200], 'p'],
  [2, [120, 80], 'f'],
  [1, [100, 60, 140], 'p'],
  [0, [70, 160, 70], 'p'],
];
export const Thumb2: React.FC = () => {
  const C = ['#A9C1F5', '#CDBEF8', '#ABDDBF', '#D5DCE5'];
  return (
    <AbsoluteFill>
      <Dots />
      <Glow x={880} y={400} r={500} />
      <div style={cardStyle({left: 600, top: 120, width: 540, height: 470, overflow: 'hidden'})}>
        <div style={{height: 52, borderBottom: `1px solid ${T.s200}`, background: T.s50, display: 'flex', alignItems: 'center', gap: 8, padding: '0 20px'}}>
          {[0, 1, 2].map((k) => (
            <div key={k} style={{width: 12, height: 12, borderRadius: 12, background: T.s300}} />
          ))}
        </div>
        {SCAN_LINES.map(([ind, ws, st], i) => (
          <div key={i} style={{position: 'absolute', left: 0, right: 0, top: 78 + i * 52, height: 40, display: 'flex', alignItems: 'center', background: st === 'f' ? T.uncTint : 'transparent'}}>
            <div style={{marginLeft: 30 + ind * 36, display: 'flex', gap: 10}}>
              {ws.map((w, k) => (
                <Skel key={k} w={w} h={15} c={st === 'f' ? '#F4B4B8' : C[(i + k) % C.length]} />
              ))}
            </div>
            <div style={{marginLeft: 'auto', marginRight: 20}}>
              <Check size={28} tone={st === 'f' ? 'fail' : 'pass'} />
            </div>
          </div>
        ))}
        <div style={{position: 'absolute', left: -6, right: -6, top: 300, height: 66, borderRadius: 14, border: '2px dashed rgba(100,116,139,0.4)', background: 'linear-gradient(180deg, rgba(100,116,139,0.04), rgba(100,116,139,0.12))'}}>
          <div style={{position: 'absolute', left: 0, right: 0, bottom: -2, height: 4, background: T.accentGrad, boxShadow: '0 0 22px rgba(247,107,28,0.7)'}} />
        </div>
      </div>
      {AGENTS.slice(0, 3).map((a, i) => (
        <div key={a.name} style={{position: 'absolute', left: 0, top: 0}}>
          <AgentTile name={a.name} color={a.color} x={1210} y={[180, 355, 530][i]} size={78} />
        </div>
      ))}
      <div style={{position: 'absolute', left: 64, top: 150, width: 500}}>
        <Eyebrow>SHADOW TESTING</Eyebrow>
        <Head size={64} style={{marginTop: 24}}>
          The fastest way to verify <Hot>LLM code</Hot>
        </Head>
        <div style={{marginTop: 22, fontFamily: sans, fontWeight: 500, fontSize: 24, color: T.s500, lineHeight: 1.35}}>Real traffic, replayed against what your agents write.</div>
      </div>
      <Logo w={170} style={{position: 'absolute', left: 64, top: 56}} />
    </AbsoluteFill>
  );
};

/* ------------------------------------------------- 3 · the pull request */
export const Thumb3: React.FC = () => {
  const GH = {border: '#d0d7de', canvas: '#f6f8fa'};
  return (
    <AbsoluteFill>
      <Dots />
      <Glow x={920} y={380} r={500} />
      <div style={cardStyle({left: 590, top: 120, width: 620, height: 480, overflow: 'hidden', fontFamily: sans})}>
        <div style={{padding: '22px 28px', borderBottom: `1px solid ${GH.border}`, display: 'flex', alignItems: 'center', gap: 16}}>
          <div style={{position: 'relative', width: 50, height: 50}}>
            <AgentTile name="claude" color="#D97757" x={25} y={25} size={50} />
          </div>
          <div style={{fontSize: 28, fontWeight: 700, color: '#1f2328', letterSpacing: '-0.02em'}}>Open a pull request</div>
        </div>
        <div style={{margin: '20px 28px', borderRadius: 14, border: `1px solid ${GH.border}`, overflow: 'hidden'}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 12, height: 56, padding: '0 18px', background: GH.canvas, borderBottom: `1px solid ${GH.border}`}}>
            <Check size={24} />
            <div style={{fontSize: 21, fontWeight: 700, color: '#1a7f37'}}>All checks have passed</div>
          </div>
          {[0, 1, 2].map((i) => (
            <div key={i} style={{display: 'flex', alignItems: 'center', gap: 14, height: 48, padding: '0 18px', borderTop: i ? `1px solid ${GH.border}` : 'none'}}>
              <Check size={22} />
              <Skel w={[140, 110, 160][i]} h={12} c="#cfd7e1" />
            </div>
          ))}
          <div style={{display: 'flex', alignItems: 'center', gap: 14, height: 66, padding: '0 18px', borderTop: `1px solid ${GH.border}`, background: '#E9FBEF'}}>
            <Check size={28} />
            <Img src={staticFile('shadow/keploy-mark.svg')} style={{width: 28, height: 32}} />
            <div style={{fontSize: 25, fontWeight: 700, color: '#1f2328'}}>Shadow tests</div>
          </div>
        </div>
        <div
          style={{
            position: 'absolute',
            right: 28,
            bottom: 24,
            padding: '13px 24px',
            borderRadius: 12,
            backgroundImage: 'linear-gradient(180deg, #34d058 0%, #28a745 90%)',
            border: '1px solid rgba(27,31,35,0.2)',
            color: '#fff',
            fontSize: 22,
            fontWeight: 700,
            boxShadow: '0 14px 30px -12px rgba(40,167,69,0.7)',
          }}
        >
          Create pull request
        </div>
      </div>
      <div style={{position: 'absolute', left: 64, top: 150, width: 490}}>
        <Eyebrow>SHADOW TESTING</Eyebrow>
        <Head size={64} style={{marginTop: 24}}>
          Verify <Hot><span style={{whiteSpace: 'nowrap'}}>LLM-generated</span> code</Hot> <span style={{whiteSpace: 'nowrap'}}>before the PR</span>
        </Head>
        <div style={{marginTop: 22, fontFamily: sans, fontWeight: 600, fontSize: 25, color: T.s600}}>The fastest way to check what your agent wrote.</div>
      </div>
      <Logo w={170} style={{position: 'absolute', left: 64, top: 56}} />
    </AbsoluteFill>
  );
};

/* ------------------------------------------------- 4 · scale: the plane of sandboxes */
export const Thumb4: React.FC = () => {
  const COLS = 40;
  const ROWS = 22;
  return (
    <AbsoluteFill style={{background: '#fff'}}>
      <AbsoluteFill style={{perspective: 900, perspectiveOrigin: '50% 10%'}}>
        <div style={{position: 'absolute', left: 640 - 1300, top: 300, width: 2600, height: 1400, transform: 'rotateX(60deg)', transformOrigin: '50% 0%'}}>
          <svg width={2600} height={1400}>
            {Array.from({length: COLS * ROWS}, (_, k) => {
              const c = k % COLS;
              const r = Math.floor(k / COLS);
              const d = Math.hypot(c - COLS / 2, r * 1.6);
              const orange = (c * 7 + r * 13) % 11 === 0;
              const o = Math.max(0.12, 1 - d / 30);
              return (
                <g key={k} opacity={o}>
                  <rect x={c * 65} y={r * 65} width={50} height={50} rx={12} fill={orange ? '#FFF4EA' : '#ECFDF3'} stroke={orange ? 'rgba(247,107,28,0.55)' : 'rgba(45,164,78,0.4)'} strokeWidth={2} strokeDasharray="5 5" />
                  <circle cx={c * 65 + 25} cy={r * 65 + 25} r={7} fill={orange ? T.orange : T.cov} />
                </g>
              );
            })}
          </svg>
        </div>
      </AbsoluteFill>
      <AbsoluteFill style={{background: 'linear-gradient(180deg, #fff 0%, #fff 42%, rgba(255,255,255,0) 70%)'}} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 120, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
        <Eyebrow>SHADOW TESTING</Eyebrow>
        <Head size={76} style={{marginTop: 22, textAlign: 'center'}}>
          The fastest way to verify
          <br />
          <Hot><span style={{whiteSpace: 'nowrap'}}>LLM-generated</span> code</Hot>
        </Head>
      </div>
      <Logo w={150} style={{position: 'absolute', left: 565, top: 40}} />
    </AbsoluteFill>
  );
};

/* ------------------------------------------------- 5 · shift left */
const StationIcon: React.FC<{k: string}> = ({k}) => (
  <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke={T.s600} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
    {k === 'Code' ? (
      <>
        <rect x="4" y="5" width="16" height="11" rx="1.6" />
        <path d="M2 19.5 H22" />
      </>
    ) : null}
    {k === 'Commit' ? (
      <>
        <circle cx="12" cy="12" r="3.6" />
        <path d="M2.5 12 H8.4 M15.6 12 H21.5" />
      </>
    ) : null}
    {k === 'PR' ? (
      <>
        <circle cx="6" cy="5.5" r="2.3" />
        <circle cx="6" cy="18.5" r="2.3" />
        <circle cx="18" cy="18.5" r="2.3" />
        <path d="M6 7.8 V16.2 M18 16.2 V10 Q18 7 15 7 H11 M13 5 L11 7 L13 9" />
      </>
    ) : null}
    {k === 'Prod' ? (
      <>
        <rect x="3.5" y="4" width="17" height="6.5" rx="2" />
        <rect x="3.5" y="13.5" width="17" height="6.5" rx="2" />
      </>
    ) : null}
  </svg>
);
export const Thumb5: React.FC = () => {
  const ST = [
    {x: 150, label: 'Code'},
    {x: 380, label: 'Commit'},
    {x: 840, label: 'PR'},
    {x: 1080, label: 'Prod'},
  ];
  const Y = 530;
  const GX = 610;
  return (
    <AbsoluteFill>
      <Dots />
      <Glow x={GX} y={Y} r={420} />
      <svg style={{position: 'absolute', left: 0, top: 0}} width={1280} height={720}>
        <line x1={150} y1={Y} x2={1180} y2={Y} stroke={T.s300} strokeWidth={5} strokeLinecap="round" />
        <line x1={150} y1={Y} x2={GX} y2={Y} stroke={T.orange} strokeOpacity={0.5} strokeWidth={6} strokeLinecap="round" />
        <path d="M1050 405 C 930 360, 790 360, 700 395" fill="none" stroke={T.s400} strokeWidth={6} strokeDasharray="2 14" strokeLinecap="round" />
        <path d="M722 372 L 694 398 L 730 410" fill="none" stroke={T.s400} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      {ST.map((s) => (
        <React.Fragment key={s.label}>
          <div style={cardStyle({left: s.x - 44, top: Y - 44, width: 88, height: 88, borderRadius: 26, display: 'flex', alignItems: 'center', justifyContent: 'center'})}>
            <StationIcon k={s.label} />
          </div>
          <div style={{position: 'absolute', left: s.x - 100, width: 200, top: Y + 58, textAlign: 'center', fontFamily: sans, fontWeight: 600, fontSize: 24, color: T.s600}}>{s.label}</div>
        </React.Fragment>
      ))}
      <div style={cardStyle({left: GX - 60, top: Y - 104, width: 120, height: 208, borderRadius: 34, border: '2.5px dashed rgba(100,116,139,0.5)', background: 'linear-gradient(180deg, #F8FAFC, #EEF2F6)', display: 'flex', justifyContent: 'center', paddingTop: 22, boxSizing: 'border-box'})}>
        <ShadowGlyph size={40} />
        <div style={{position: 'absolute', right: -16, top: -16}}>
          <Check size={42} />
        </div>
      </div>
      <div style={{position: 'absolute', left: 64, top: 130}}>
        <Eyebrow>SHADOW TESTING</Eyebrow>
        <Head size={64} style={{marginTop: 20}}>
          The fastest way to verify <Hot>LLM code</Hot>
        </Head>
      </div>
      <Logo w={160} style={{position: 'absolute', left: 64, top: 50}} />
    </AbsoluteFill>
  );
};

/* ------------------------------------------------- 6 · coverage, no scripts */
export const Thumb6: React.FC = () => {
  const ROWS: ['g' | 'y' | 'r', number, number[]][] = [
    ['g', 1, [90, 40]],
    ['g', 2, [70, 120]],
    ['g', 3, [90, 150]],
    ['g', 3, [80, 150]],
    ['r', 3, [120, 150]],
    ['g', 3, [100, 150]],
    ['y', 3, [90, 200]],
    ['g', 2, [20]],
    ['g', 1, [90, 40]],
  ];
  const TINT = {g: 'rgba(45,164,78,0.13)', y: 'rgba(212,167,44,0.2)', r: 'rgba(207,34,46,0.13)'};
  const BAR = {g: 'rgba(45,164,78,0.36)', y: 'rgba(154,103,0,0.34)', r: 'rgba(207,34,46,0.34)'};
  return (
    <AbsoluteFill>
      <Dots />
      <Glow x={940} y={380} r={500} />
      <div style={cardStyle({left: 660, top: 110, width: 560, height: 500, overflow: 'hidden'})}>
        <div style={{display: 'flex', alignItems: 'center', height: 96, padding: '0 26px', borderBottom: `1px solid ${T.s200}`, background: T.s50}}>
          <div style={{display: 'flex', alignItems: 'baseline', gap: 12, padding: '10px 20px', borderRadius: 14, border: '2px solid rgba(247,107,28,0.55)', background: '#FFF6EE', fontFamily: sans}}>
            <span style={{fontSize: 24, fontWeight: 600, color: T.s600}}>coverage</span>
            <span style={{fontSize: 42, fontWeight: 800, color: T.orangeDeep, letterSpacing: '-0.02em'}}>94.6%</span>
          </div>
        </div>
        {ROWS.map(([s, ind, ws], i) => (
          <div key={i} style={{position: 'absolute', left: 0, right: 0, top: 110 + i * 42, height: 38, display: 'flex', alignItems: 'center', background: TINT[s]}}>
            <div style={{width: 56, textAlign: 'right', paddingRight: 14, fontFamily: geistMono, fontSize: 16, color: T.s400}}>{i + 9}</div>
            <div style={{marginLeft: 10 + ind * 26, display: 'flex', gap: 10}}>
              {ws.map((w, k) => (
                <Skel key={k} w={w} h={12} c={BAR[s]} />
              ))}
            </div>
          </div>
        ))}
      </div>
      <div style={{position: 'absolute', left: 64, top: 150, width: 540}}>
        <Eyebrow>SHADOW TESTING</Eyebrow>
        <Head size={62} style={{marginTop: 24}}>
          The fastest way to verify <Hot><span style={{whiteSpace: 'nowrap'}}>LLM-generated</span> code</Hot>
        </Head>
        <div style={{marginTop: 24, display: 'flex', gap: 22, fontFamily: sans, fontWeight: 600, fontSize: 23, color: T.s500}}>
          <span style={{textDecoration: 'line-through', textDecorationColor: T.orange, textDecorationThickness: 3}}>test scripts</span>
          <span style={{textDecoration: 'line-through', textDecorationColor: T.orange, textDecorationThickness: 3}}>real environment</span>
        </div>
      </div>
      <Logo w={170} style={{position: 'absolute', left: 64, top: 56}} />
    </AbsoluteFill>
  );
};

/* ------------------------------------------------- 7 · dark, calm */
export const Thumb7: React.FC = () => (
  <AbsoluteFill style={{background: 'radial-gradient(circle at 72% 50%, #24160d 0%, #0d0b0a 62%)'}}>
    <AbsoluteFill style={{backgroundImage: 'radial-gradient(rgba(255,255,255,0.07) 2px, transparent 2.2px)', backgroundSize: '36px 36px'}} />
    <div style={{position: 'absolute', left: 560, top: 90, width: 760, height: 560, background: 'radial-gradient(circle, rgba(247,107,28,0.32) 0%, rgba(247,107,28,0) 65%)'}} />
    <Sys x={720} y={270} s={0.56} grey rot={3} shadow="drop-shadow(0 20px 40px rgba(0,0,0,0.5))" />
    <Sys x={680} y={140} s={0.56} rot={-3} shadow="drop-shadow(0 20px 50px rgba(0,0,0,0.55))" />
    <div style={{position: 'absolute', left: 1086, top: 470, filter: 'drop-shadow(0 0 26px rgba(46,204,113,0.7))'}}>
      <div style={{width: 104, height: 104, borderRadius: 104, background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
        <Check size={88} />
      </div>
    </div>
    <div style={{position: 'absolute', left: 64, top: 150, width: 560}}>
      <Eyebrow dark>SHADOW TESTING</Eyebrow>
      <Head size={64} color="#fff" style={{marginTop: 24}}>
        The fastest way to verify <Hot><span style={{whiteSpace: 'nowrap'}}>LLM-generated</span> code</Hot>
      </Head>
      <Agents size={58} style={{marginTop: 34}} />
    </div>
    <Logo w={170} style={{position: 'absolute', left: 64, top: 56}} />
  </AbsoluteFill>
);

export const THUMBS = [Thumb1, Thumb2, Thumb3, Thumb4, Thumb5, Thumb6, Thumb7];
