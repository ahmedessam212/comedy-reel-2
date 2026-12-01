import React from 'react';
import {useCurrentFrame} from 'remotion';
import {K, F, hard} from './theme';
import {T, lin, sp, eo, ei, eio, back} from './util';
import {N8nLogo} from './icons';
import {BillSvg, CoinSvg, Halftone} from './kit';

const Chev: React.FC<{l: number}> = ({l}) => (
  <svg width="90" height="44" viewBox="0 0 90 44">{[0, 1, 2].map((i) => <path key={i} d="M6 4l18 18L6 40" transform={`translate(${i * 26} 0)`} fill="none" stroke={K.ink} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" opacity={0.35 + 0.65 * Math.max(0, Math.sin(l * 30 - i * 1.4))} />)}</svg>
);

/** SCENE 2 — the "speedrun to success" HUD: n8n logo slam, tear-off calendar flipping 7 days, mastery bar, week 2, achievement toast. */
export const Speedrun: React.FC = () => {
  const l = useCurrentFrame() / 30, t0 = T.n8n_in;
  const logoIn = sp(l * 30, 0, {damping: 6, stiffness: 260, mass: 0.6});
  const w2 = T.w2_in - t0, tNow = l;
  const week2 = tNow >= w2;
  const flipStart = T.flip1 - t0, flipN = 7, step = (T.flip3 + 0.34 - T.flip1) / (flipN - 1);
  const day = Math.min(flipN, 1 + Math.floor(Math.max(0, tNow - flipStart) / step + 1e-6));
  const since = (tNow - flipStart) - (day - 1) * step;
  const flipping = tNow >= flipStart && since < 0.16 && day > 1 && !week2;
  const bar = lin(tNow, [flipStart, flipStart + flipN * step], [0, 100], eio);
  const done = tNow >= flipStart + flipN * step - 0.02;
  const calIn = sp(l * 30, Math.round((T.plan_in - t0) * 30), {damping: 10, stiffness: 190});
  const wk = lin(tNow, [w2, w2 + 0.22], [0, 1], eo);
  const toastT = T.achv - t0, toast = sp(l * 30, Math.round(toastT * 30), {damping: 8, stiffness: 230, mass: 0.7});
  const toastOut = lin(tNow, [T.plan_out - t0 - 0.05, T.plan_out - t0 + 0.15], [0, 1], ei);
  const outAll = lin(tNow, [T.plan_out - t0 - 0.1, T.plan_out - t0 + 0.12], [0, 1], ei);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: 1 - outAll * 0.0}}>
      {/* n8n badge */}
      <div style={{position: 'absolute', left: 56 - outAll * 400, top: 280 - (week2 ? 150 * wk : 0), width: 250, height: 250, transform: `rotate(${(1 - Math.min(logoIn, 1.2)) * -50 + Math.sin(l * 9) * 2}deg) scale(${Math.min(logoIn, 1.25) * (1 - wk * 0.45)})`, transformOrigin: '0 100%'}}>
        <div style={{width: '100%', height: '100%', borderRadius: '50%', background: K.white, border: `7px solid ${K.ink}`, boxShadow: hard(12), display: 'flex', alignItems: 'center', justifyContent: 'center'}}><N8nLogo size={150} /></div>
      </div>
      {/* calendar */}
      <div style={{position: 'absolute', left: 56 - outAll * 500, top: 560 - (week2 ? 130 * wk : 0), width: 400, height: 380, transform: `translateY(${(1 - Math.min(calIn, 1.1)) * 500}px) rotate(-3deg)`, perspective: 900}}>
        <div style={{position: 'absolute', inset: 0, background: K.paper, border: `7px solid ${K.ink}`, boxShadow: hard(14)}} />
        <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 78, background: week2 ? K.cash : K.red, borderBottom: `7px solid ${K.ink}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: F.punch, fontSize: 54, color: K.paper, direction: 'rtl'}}>{week2 ? 'الأسبوع 2' : 'الأسبوع 1'}</div>
        {!week2 && (
          <div style={{position: 'absolute', left: 0, right: 0, top: 78, bottom: 0, overflow: 'hidden'}}>
            <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: F.latin, fontWeight: 800, fontSize: 230, color: K.ink, filter: flipping ? 'blur(3px)' : undefined, transform: flipping ? `scaleY(${lin(since, [0, 0.16], [0.3, 1], eo)})` : undefined, transformOrigin: '50% 0'}}>{day}</div>
            {flipping && <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: '100%', background: K.paper, border: `4px solid ${K.ink}`, transform: `rotateX(${lin(since, [0, 0.16], [0, -160], eo)}deg)`, transformOrigin: '50% 0', opacity: 0.95, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: F.latin, fontWeight: 800, fontSize: 230, color: K.ink}}>{day - 1}</div>}
          </div>
        )}
        {week2 && (
          <div style={{position: 'absolute', left: 0, right: 0, top: 78, bottom: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 8, direction: 'rtl', transform: `scale(${lin(sp(l * 30, Math.round(w2 * 30), {damping: 8}), [0, 1], [0.4, 1])})`}}>
            <div style={{display: 'flex', gap: 4}}><div style={{transform: 'rotate(-8deg)'}}><BillSvg w={130} /></div><div style={{transform: 'rotate(7deg) translateY(10px)'}}><BillSvg w={130} /></div><CoinSvg s={70} /></div>
            <div style={{fontFamily: F.punch, fontSize: 60, lineHeight: 1, color: K.cashDeep}}>عملاء ودولارات</div>
          </div>
        )}
      </div>
      {/* mastery bar */}
      <div style={{position: 'absolute', left: 56 - outAll * 500, top: 980 - (week2 ? 130 * wk : 0), width: 400, transform: `translateY(${(1 - Math.min(calIn, 1.1)) * 400}px) rotate(-3deg)`}}>
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontFamily: F.latin, fontWeight: 800, fontSize: 30, color: K.ink}}><span>{week2 ? 'CASH' : 'n8n MASTERY'}</span><Chev l={l} /><span>{week2 ? '$$$' : `${Math.round(bar)}%`}</span></div>
        <div style={{height: 38, border: `6px solid ${K.ink}`, background: '#E5D8B6', boxShadow: hard(8), overflow: 'hidden'}}>
          <div style={{height: '100%', width: `${week2 ? lin(tNow, [w2, T.achv - t0], [0, 100]) : bar}%`, background: week2 ? K.cash : K.pink, backgroundImage: 'repeating-linear-gradient(45deg,rgba(255,255,255,.28) 0 14px,transparent 14px 28px)'}} />
        </div>
        {done && !week2 && <div style={{position: 'absolute', right: -26, top: -72, transform: `rotate(10deg) scale(${sp(l * 30, Math.round((flipStart + flipN * step) * 30), {damping: 7})})`, fontFamily: F.punch, fontSize: 52, color: K.paper, background: K.cash, border: `5px solid ${K.ink}`, padding: '0 16px', direction: 'rtl', boxShadow: hard(6)}}>خلصت ✔</div>}
      </div>
      {/* achievement toast */}
      {tNow >= toastT && (
        <div style={{position: 'absolute', left: 60, top: 70, width: 960, transform: `translateY(${(1 - Math.min(toast, 1.1)) * -360 - toastOut * 380}px) rotate(${(1 - Math.min(toast, 1)) * 4 - 1}deg)`}}>
          <div style={{position: 'relative', background: K.yellow, border: `7px solid ${K.ink}`, boxShadow: hard(14), display: 'flex', alignItems: 'center', gap: 22, padding: '14px 26px', direction: 'rtl', overflow: 'hidden'}}>
            <Halftone c={K.orange} size={16} op={0.35} />
            <div style={{position: 'relative', width: 96, height: 96, borderRadius: '50%', background: K.paper, border: `6px solid ${K.ink}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: F.punch, fontSize: 70, color: K.red, lineHeight: 1}}>★</div>
            <div style={{position: 'relative'}}>
              <div style={{fontFamily: F.mono, fontWeight: 700, fontSize: 26, color: K.ink, direction: 'ltr', letterSpacing: 2}}>ACHIEVEMENT UNLOCKED</div>
              <div style={{fontFamily: F.punch, fontSize: 74, lineHeight: 1.05, color: K.ink}}>خبير n8n في أسبوع!</div>
            </div>
            <div style={{position: 'absolute', top: -20, bottom: -20, width: 90, left: lin(tNow - toastT, [0.2, 0.7], [-200, 1100]), background: 'linear-gradient(90deg,transparent,rgba(255,255,255,.7),transparent)', transform: 'skewX(-20deg)'}} />
          </div>
        </div>
      )}
    </div>
  );
};
