import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {AgentTile, Cam, Check, EXPO, OUT, Skel, SOFT, Sweep, T, geist, geistMono, land, lerp, pr, useF} from './kit';

/**
 * S7 · CTA · 11.9 s
 * Claude opening a pull request, GitHub style: five checks run, the Keploy
 * shadow tests check passes last, "Create pull request" turns green and is
 * pressed. The whole card then folds into a small address card where
 * app.keploy.io types in, under the Keploy logo (mark first, then the name
 * slides out from behind it).
 */
export const S7_DUR = 262;

/* GitHub's own greens, for the PR UI only */
const GH = {green: '#1f883d', grad: 'linear-gradient(180deg, #34d058 0%, #28a745 90%)', gradDis: 'linear-gradient(180deg, #94d3a2 0%, #8acf9a 100%)', border: '#d0d7de', canvas: '#f6f8fa', fg: '#1f2328', muted: '#59636e'};

const PR = {w: 940, h: 600};
const CX = 960;
const CY = 470;

// checks, in display order: pass frame, and which one is Keploy's
export const S7_CHECKS: {at: number; keploy?: boolean; w: number}[] = [
  {at: 22, w: 120},
  {at: 31, w: 90},
  {at: 40, w: 150},
  {at: 64, keploy: true, w: 0},
  {at: 50, w: 110},
];
export const S7_ALL_AT = 66;
export const S7_ARM_AT = 70;
export const S7_PRESS_AT = 94;

// fold into the address card
export const S7_FOLD_A = 100;
const FOLD_B = 124;
const URL_CARD = {w: 600, h: 96, y: 600};
const URL = 'app.keploy.io';
const TYPE_A = 132;
const PER_CHAR = 2.0;
export const S7_KEY_FRAMES = Array.from({length: URL.length}, (_, i) => Math.round(TYPE_A + i * PER_CHAR));
export const S7_GO_AT = Math.round(TYPE_A + URL.length * PER_CHAR + 6);

// logo
const LOGO_W = 580;
const LOGO_H = (LOGO_W * 211) / 654;
const MARK_FRAC = 190 / 654;
export const S7_MARK_AT = 114;
export const S7_NAME_AT = 124;

const Spinner: React.FC<{f: number}> = ({f}) => (
  <svg width="22" height="22" viewBox="0 0 22 22" style={{transform: `rotate(${f * 14}deg)`}}>
    <circle cx="11" cy="11" r="8" fill="none" stroke="#e8d9a8" strokeWidth="2.6" />
    <path d="M11 3 A8 8 0 0 1 19 11" fill="none" stroke="#bf8700" strokeWidth="2.6" strokeLinecap="round" />
  </svg>
);

const BranchIcon: React.FC = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill={GH.muted}>
    <path d="M9.5 3.25a2.25 2.25 0 1 1 3 2.122V6A2.5 2.5 0 0 1 10 8.5H6a1 1 0 0 0-1 1v1.128a2.251 2.251 0 1 1-1.5 0V5.372a2.25 2.25 0 1 1 1.5 0v1.836A2.493 2.493 0 0 1 6 7h4a1 1 0 0 0 1-1v-.628A2.25 2.25 0 0 1 9.5 3.25Zm-6 0a.75.75 0 1 0 1.5 0 .75.75 0 0 0-1.5 0Zm8.25-.75a.75.75 0 1 0 0 1.5.75.75 0 0 0 0-1.5ZM4.25 12a.75.75 0 1 0 0 1.5.75.75 0 0 0 0-1.5Z" />
  </svg>
);

const BranchPill: React.FC<{label: string}> = ({label}) => (
  <div style={{display: 'flex', alignItems: 'center', gap: 7, padding: '6px 12px', borderRadius: 8, background: '#ddf4ff', fontFamily: geistMono, fontSize: 16, color: '#0969da'}}>{label}</div>
);

export const S7Cta: React.FC = () => {
  const f = useF();

  const inT = pr(f, 0, 14, OUT);
  const fold = pr(f, S7_FOLD_A, FOLD_B, EXPO);
  const prContentO = 1 - pr(f, S7_FOLD_A - 2, S7_FOLD_A + 12, SOFT);
  const w = lerp(PR.w, URL_CARD.w, fold);
  const h = lerp(PR.h, URL_CARD.h, fold);
  const cy = lerp(CY, URL_CARD.y, fold);
  const r = lerp(24, URL_CARD.h / 2, fold);

  const allPassed = f >= S7_ALL_AT;
  const armed = pr(f, S7_ARM_AT, S7_ARM_AT + 8, OUT);
  const press = Math.max(0, 1 - Math.abs(f - S7_PRESS_AT) / 4);
  const ripple = pr(f, S7_PRESS_AT, S7_PRESS_AT + 18, OUT);

  // logo
  const markIn = pr(f, S7_MARK_AT, S7_MARK_AT + 14, OUT);
  const nameT = pr(f, S7_NAME_AT, S7_NAME_AT + 20, EXPO);
  const groupShift = lerp((LOGO_W * (1 - MARK_FRAC)) / 2, 0, nameT); // the mark starts centred
  const logoUrl = `url(${staticFile('shadow/keploy-logo.svg')})`;
  const logoMask: React.CSSProperties = {
    background: T.ink,
    WebkitMaskImage: logoUrl,
    maskImage: logoUrl,
    WebkitMaskSize: '100% 100%',
    maskSize: '100% 100%',
    width: LOGO_W,
    height: LOGO_H,
    position: 'absolute',
    top: 0,
  };

  // url
  const typed = Math.max(0, Math.min(URL.length, Math.floor((f - TYPE_A) / PER_CHAR) + 1));
  const urlO = pr(f, FOLD_B - 8, FOLD_B + 4);
  const caretOn = f < TYPE_A + URL.length * PER_CHAR + 4 || Math.floor(f / 9) % 2 === 0;
  const goIn = land(f, S7_GO_AT, 16);

  const creep = 1 + pr(f, 0, S7_DUR, SOFT) * 0.025;

  return (
    <Cam s={lerp(0.94, 1, inT) * creep} blur={lerp(12, 0, inT)} o={pr(f, 0, 8)}>
      {/* the card: PR page, then the address card */}
      <div
        style={{
          position: 'absolute',
          left: CX - w / 2,
          top: cy - h / 2,
          width: w,
          height: h,
          borderRadius: r,
          background: '#fff',
          border: `1px solid ${fold > 0.5 ? T.s200 : GH.border}`,
          boxShadow: `${T.shRaised}, ${T.hl}`,
          overflow: 'hidden',
        }}
      >
        {/* ---- PR page ---- */}
        <div style={{position: 'absolute', left: 0, top: 0, width: PR.w, height: PR.h, opacity: prContentO, fontFamily: geist, color: GH.fg}}>
          <div style={{padding: '26px 32px 18px', borderBottom: `1px solid ${GH.border}`}}>
            <div style={{fontSize: 30, fontWeight: 600, letterSpacing: '-0.015em'}}>Open a pull request</div>
            <div style={{display: 'flex', alignItems: 'center', gap: 10, marginTop: 14}}>
              <BranchIcon />
              <BranchPill label="base: main" />
              <span style={{color: GH.muted, fontSize: 18}}>←</span>
              <BranchPill label="claude/fix-orders" />
            </div>
          </div>
          <div style={{display: 'flex', gap: 18, padding: '18px 32px 0'}}>
            <div style={{position: 'relative', width: 52, height: 52, flexShrink: 0}}>
              <AgentTile name="claude" color="#D97757" x={26} y={26} size={52} />
            </div>
            <div style={{flex: 1, display: 'flex', flexDirection: 'column', gap: 12}}>
              <div style={{height: 44, borderRadius: 8, border: `1px solid ${GH.border}`, background: GH.canvas, display: 'flex', alignItems: 'center', padding: '0 14px'}}>
                <Skel w={380} h={12} c="#cfd7e1" />
              </div>
              {/* checks */}
              <div style={{borderRadius: 10, border: `1px solid ${GH.border}`, overflow: 'hidden'}}>
                <div style={{display: 'flex', alignItems: 'center', gap: 12, padding: '0 16px', height: 50, background: GH.canvas, borderBottom: `1px solid ${GH.border}`}}>
                  {allPassed ? <Check size={22} s={Math.min(1.1, land(f, S7_ALL_AT, 12))} /> : <Spinner f={f} />}
                  <div style={{fontSize: 19, fontWeight: 600, color: allPassed ? GH.green : GH.fg}}>
                    {allPassed ? 'All checks have passed' : 'Some checks haven’t completed yet'}
                  </div>
                  <div style={{marginLeft: 'auto'}}>
                    <Skel w={70} h={10} c={T.s200} />
                  </div>
                </div>
                {S7_CHECKS.map((c, i) => {
                  const done = f >= c.at;
                  const rowIn = pr(f, 4 + i * 3, 12 + i * 3, OUT);
                  return (
                    <div
                      key={i}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 14,
                        height: 50,
                        padding: '0 16px',
                        borderTop: i ? `1px solid ${GH.border}` : 'none',
                        background: c.keploy && done ? 'rgba(230,255,237,0.6)' : '#fff',
                        opacity: rowIn,
                      }}
                    >
                      <div style={{width: 22, display: 'flex', justifyContent: 'center'}}>{done ? <Check size={20} s={Math.min(1.1, land(f, c.at, 12))} /> : <Spinner f={f + i * 5} />}</div>
                      {c.keploy ? (
                        <>
                          <Img src={staticFile('shadow/keploy-mark.svg')} style={{width: 22, height: 25}} />
                          <div style={{fontSize: 19, fontWeight: 600}}>Shadow tests</div>
                        </>
                      ) : (
                        <>
                          <div style={{width: 22, height: 22, borderRadius: 6, background: T.s100, border: `1px solid ${T.s200}`}} />
                          <Skel w={c.w} h={11} c="#cfd7e1" />
                          <Skel w={70} h={9} c={T.s100} />
                        </>
                      )}
                      <div style={{marginLeft: 'auto'}}>
                        <Skel w={54} h={9} c={T.s200} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
          {/* Create pull request */}
          <div style={{position: 'absolute', right: 32, bottom: 26}}>
            <div
              style={{
                position: 'relative',
                padding: '0 26px',
                height: 52,
                borderRadius: 10,
                display: 'flex',
                alignItems: 'center',
                fontSize: 21,
                fontWeight: 600,
                color: '#fff',
                backgroundImage: armed > 0 ? GH.grad : GH.gradDis,
                border: '1px solid rgba(27,31,35,0.2)',
                textShadow: '0 -1px 0 rgba(0,0,0,0.12)',
                boxShadow: armed > 0 ? `0 14px 30px -14px rgba(40,167,69,${0.8 * armed}), inset 0 1px 0 rgba(255,255,255,0.25)` : 'none',
                transform: `scale(${1 - press * 0.05})`,
                overflow: 'hidden',
              }}
            >
              Create pull request
              <Sweep t={pr(f, S7_ARM_AT + 2, S7_ARM_AT + 22)} radius={10} />
            </div>
            {ripple > 0 && ripple < 1 ? (
              <div style={{position: 'absolute', inset: -18 * ripple, borderRadius: 12 + 8 * ripple, border: `2px solid rgba(31,136,61,${0.5 * (1 - ripple)})`}} />
            ) : null}
          </div>
        </div>

        {/* ---- address card ---- */}
        <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', gap: 16, padding: '0 20px 0 30px', opacity: urlO}}>
          <svg width="22" height="24" viewBox="0 0 22 24" fill="none" stroke={T.s500} strokeWidth="2" strokeLinecap="round">
            <rect x="3" y="10.5" width="16" height="11" rx="3" />
            <path d="M7 10.5 V7.5 a4 4 0 0 1 8 0 V10.5" />
          </svg>
          <div style={{fontFamily: geist, fontSize: 36, fontWeight: 500, letterSpacing: '-0.015em', color: T.ink, display: 'flex', alignItems: 'center'}}>
            {URL.slice(0, f >= TYPE_A ? typed : 0)}
            <span style={{display: 'inline-block', width: 3, height: 38, marginLeft: 3, borderRadius: 2, background: T.orange, opacity: caretOn ? 1 : 0}} />
          </div>
          <div
            style={{
              marginLeft: 'auto',
              width: 52,
              height: 52,
              borderRadius: 26,
              background: T.accentGrad,
              boxShadow: T.shGlow,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transform: `scale(${Math.min(1.08, goIn)})`,
              opacity: Math.min(1, goIn),
            }}
          >
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 11 H17 M12 6 L17 11 L12 16" />
            </svg>
          </div>
          <Sweep t={pr(f, 168, 190)} radius={48} />
        </div>
      </div>

      {/* logo: mark fades in centred, then the name slides out from behind it */}
      <div style={{position: 'absolute', left: CX - LOGO_W / 2, top: URL_CARD.y - URL_CARD.h / 2 - 44 - LOGO_H, width: LOGO_W, height: LOGO_H, transform: `translateX(${groupShift}px)`}}>
        <div
          style={{
            ...logoMask,
            left: 0,
            clipPath: `inset(0 ${(1 - MARK_FRAC) * 100}% 0 0)`,
            opacity: markIn,
            transform: `scale(${lerp(0.8, 1, markIn)})`,
            transformOrigin: `${(MARK_FRAC / 2) * 100}% 50%`,
            filter: markIn < 1 ? `blur(${(1 - markIn) * 8}px)` : undefined,
          }}
        />
        <div style={{position: 'absolute', left: LOGO_W * MARK_FRAC, top: 0, width: LOGO_W * (1 - MARK_FRAC), height: LOGO_H, overflow: 'hidden'}}>
          <div style={{...logoMask, left: -LOGO_W * MARK_FRAC - (1 - nameT) * LOGO_W * 0.75, opacity: f >= S7_NAME_AT ? 1 : 0}} />
        </div>
      </div>
      <AbsoluteFill />
    </Cam>
  );
};
