import React from 'react';
import {useCurrentFrame} from 'remotion';
import {K, F, hard} from './theme';
import {T, lin, sp, eo, ei, eoe} from './util';
import {faceAt} from './cam';
import {MoneyFlight, Shock, sparkle} from './kit';

/** SCENE 1 — the resignation letter, thrown at the lens, stamped, then crushed and tossed. World layer (front). */
export const ResignLetter: React.FC = () => {
  const l = useCurrentFrame() / 30, t0 = T.hook_letter, ts = T.hook_stamp - t0, tt = T.hook_toss - t0;
  const [fx, fy] = faceAt(T.hook_letter);
  const enter = sp(l * 30, 0, {damping: 9, stiffness: 150, mass: 0.7});
  const stamp = sp(l * 30 - ts * 30, 0, {damping: 7, stiffness: 340, mass: 0.5});
  const toss = lin(l, [tt, tt + 0.22], [0, 1], ei);
  const crumple = lin(l, [tt - 0.05, tt + 0.1], [0, 1]);
  const x0 = fx * 1080 - 440, y0 = fy * 1920 + 40;
  const px = x0 + lin(enter, [0, 1], [-420, 0]) - toss * 700, py = y0 + lin(enter, [0, 1], [520, 0]) - toss * 780;
  const rotY = lin(enter, [0, 1], [-60, -14]), rotZ = lin(enter, [0, 1], [24, -6]) - toss * 140;
  const sc = lin(enter, [0, 1], [2.2, 1]) * (1 - toss * 0.7);
  const stamped = l >= ts;
  return (
    <div style={{position: 'absolute', left: px, top: py, width: 330, height: 430, transform: `perspective(1100px) rotateY(${rotY}deg) rotateZ(${rotZ}deg) scale(${sc * (1 - crumple * 0.18)}, ${sc * (1 - crumple * 0.35)})`, transformOrigin: '50% 50%'}}>
      <div style={{position: 'absolute', inset: 0, background: K.white, border: `6px solid ${K.ink}`, boxShadow: hard(14), padding: '28px 30px', boxSizing: 'border-box', direction: 'rtl'}}>
        <div style={{fontFamily: F.punch, fontSize: 104, lineHeight: 1, color: K.ink}}>استقالة</div>
        <div style={{height: 8, width: '70%', background: K.red, marginTop: 6, transform: 'rotate(-1.5deg)'}} />
        {[100, 92, 96, 70].map((w, i) => <div key={i} style={{height: 11, width: `${w}%`, background: '#D8CDB0', marginTop: 20}} />)}
        <svg width="230" height="60" viewBox="0 0 230 60" style={{marginTop: 22}}><path d="M6 44c20-50 30 6 44-14s18 20 34-6 20 18 40-8 22 14 40-4 22 6 50-8" fill="none" stroke={K.ink} strokeWidth="5" strokeLinecap="round" /></svg>
      </div>
      {stamped && (
        <div style={{position: 'absolute', left: 8, top: 190, transform: `rotate(-17deg) scale(${1 + (1 - Math.min(stamp, 1.1)) * 2.1})`, opacity: Math.min(stamp * 1.5, 1)}}>
          <div style={{fontFamily: F.punch, fontSize: 84, color: K.red, border: `10px double ${K.red}`, padding: '0 24px', background: 'rgba(255,253,246,.55)', direction: 'rtl', whiteSpace: 'nowrap', lineHeight: 1.1}}>مقبولة</div>
          <div style={{position: 'absolute', left: 120, top: 40}}><Shock k={lin(l - ts, [0, 0.35], [0, 1])} color={K.red} size={380} /></div>
        </div>
      )}
    </div>
  );
};

/** The "bank notification": sits on the table (screen space), not above his head. */
export const BankPing: React.FC = () => {
  const l = useCurrentFrame() / 30, t0 = T.notif_in;
  const s = sp(l * 30, 0, {damping: 10, stiffness: 190, mass: 0.6});
  const cnt = Math.round(lin(l, [0.08, 0.5], [0, 1000000], eo));
  const bar = lin(l, [0.08, 0.5], [0, 100], eo);
  const wob = Math.sin(l * 40) * (l > 0.5 ? 2.5 : 0);
  return (
    <div style={{position: 'absolute', left: 36, top: 1440, width: 640, transform: `translateY(${(1 - Math.min(s, 1.1)) * 380}px) rotate(-2deg)`, opacity: Math.min(1, s * 2)}}>
      <div style={{background: K.paper, border: `6px solid ${K.ink}`, boxShadow: hard(12), padding: '16px 22px', direction: 'rtl'}}>
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
          <span style={{fontFamily: F.punch, fontSize: 52, color: K.ink}}>المليون الأول</span>
          <span style={{fontFamily: F.mono, fontWeight: 700, fontSize: 40, color: K.cashDeep, direction: 'ltr'}}>${cnt.toLocaleString('en-US')}</span>
        </div>
        <div style={{height: 22, background: '#E5D8B6', border: `4px solid ${K.ink}`, marginTop: 6}}><div style={{height: '100%', width: `${bar}%`, background: K.cash}} /></div>
        <div style={{marginTop: 14, display: 'flex', justifyContent: 'space-between', alignItems: 'center', transform: `translateX(${wob}px)`}}>
          <span style={{fontFamily: F.bold, fontWeight: 900, fontSize: 40, color: K.redDeep}}>الخبرة الحالية:</span>
          <span style={{fontFamily: F.punch, fontSize: 64, color: K.red, lineHeight: 1}}>صفر</span>
        </div>
        <div style={{height: 22, background: '#E5D8B6', border: `4px solid ${K.ink}`, marginTop: 6}}><div style={{height: '100%', width: '1.5%', background: K.red}} /></div>
      </div>
    </div>
  );
};

/** Money bursting from his chest at "بالدولار": a back layer (behind him) and a near layer (passes the lens). */
export const HookMoney: React.FC<{near: boolean}> = ({near}) => {
  const l = useCurrentFrame() / 30; const [fx, fy] = faceAt(2.6);
  return <MoneyFlight t={l} life={1.0} n={near ? 9 : 16} ox={fx * 1080} oy={(fy + 0.13) * 1920} seed={near ? 5 : 3} near={near} spread={near ? [200, 340] : [20, 160]} />;
};
export const Flash: React.FC<{dur: number; color?: string}> = ({dur, color = '#fff'}) => {
  const l = useCurrentFrame() / 30; return <div style={{position: 'absolute', inset: 0, background: color, opacity: lin(l, [0, dur], [0.75, 0])}} />;
};
