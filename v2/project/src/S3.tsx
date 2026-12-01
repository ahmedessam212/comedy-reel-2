import React from 'react';
import {useCurrentFrame} from 'remotion';
import {K, F, hard} from './theme';
import {T, lin, sp, eo, ei, eio, rnd} from './util';
import {faceAt, camAt} from './cam';
import {BillSvg, MoneyFlight, Burst, Halftone, Extruded, Shock, sparkle} from './kit';
import {Machine} from './Machine';
import {Doc, Folder, Mail, Chart, Check, Trophy, Bill, Star} from './icons';
import hands from './hands_track.json';

const useL = () => useCurrentFrame() / 30;

/* ---------------- SCENE 3: compact chatbot product ad (no frame; floats on the footage) ---------------- */
export const ChatAd: React.FC = () => {
  const l = useL(), f = l * 30;
  const pop = sp(f, 0, {damping: 7, stiffness: 240, mass: 0.7});
  const out = lin(l, [1.0, 1.2], [0, 1], ei);
  const bub = (i: number, txt: string, mine: boolean) => {
    const s = sp(f, 4 + i * 6, {damping: 9, stiffness: 260, mass: 0.6});
    return <div key={i} style={{alignSelf: mine ? 'flex-start' : 'flex-end', transform: `scale(${Math.min(s, 1.1)}) rotate(${mine ? -2 : 2}deg)`, transformOrigin: mine ? '0 100%' : '100% 100%', background: mine ? K.white : K.teal, color: mine ? K.ink : K.paper, border: `6px solid ${K.ink}`, boxShadow: hard(7), padding: '4px 22px', fontFamily: F.clean, fontWeight: 700, fontSize: 40, direction: 'rtl', borderRadius: mine ? '26px 26px 26px 4px' : '26px 26px 4px 26px'}}>{txt}</div>;
  };
  return (
    <div style={{position: 'absolute', left: 40, top: 70, width: 640, transform: `translateX(${-out * 760}px)`}}>
      <div style={{transform: `scale(${Math.min(pop, 1.12)}) rotate(-4deg)`, transformOrigin: '0 0'}}>
        <Extruded text="شات بوت" size={150} fill={K.yellow} side={K.orange} depth={12} stroke={9} />
      </div>
      <div style={{display: 'flex', flexDirection: 'column', gap: 14, marginTop: 14}}>
        {bub(0, 'أهلاً! عايز تشتري؟', false)}
        {bub(1, 'بكام؟', true)}
        {bub(2, 'ردّ فوري ٢٤/٧ ✔', false)}
      </div>
      <div style={{position: 'absolute', right: -40, top: 20, transform: `rotate(12deg) scale(${sp(f, 14, {damping: 6, stiffness: 300, mass: 0.5})})`, background: K.red, color: K.paper, border: `6px solid ${K.ink}`, borderRadius: '50%', width: 150, height: 150, display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', fontFamily: F.punch, fontSize: 40, lineHeight: 1, direction: 'rtl', boxShadow: hard(8)}}>عرض<br />اليوم!</div>
    </div>
  );
};

/* ---------------- SCENE 4: the dollar punchline ---------------- */
export const DollarBehind: React.FC = () => {
  const l = useL(); const [fx, fy] = faceAt(T.dollar_slam);
  const k = lin(l, [0, 0.9], [0, 1]);
  return (
    <div style={{position: 'absolute', left: fx * 1080, top: fy * 1920}}>
      <Burst size={1900} rot={l * 25} c1={K.cash} c2={K.cashDeep} rays={18} opacity={Math.min(1, k * 4) * lin(l, [1.2, 1.45], [1, 0])} />
      <div style={{position: 'absolute', left: -fx * 1080, top: -fy * 1920}}>
        <MoneyFlight t={l} life={0.75} n={9} ox={fx * 1080} oy={(fy + 0.1) * 1920} seed={11} spread={[30, 150]} />
        <MoneyFlight t={l - (T.dollar_slam - 17.1)} life={0.8} n={20} ox={fx * 1080} oy={(fy + 0.1) * 1920} seed={12} spread={[20, 160]} />
      </div>
    </div>
  );
};
export const DollarFront: React.FC = () => {
  const l = useL(); const [fx, fy] = faceAt(T.dollar_slam);
  return <MoneyFlight t={l} life={0.7} n={10} ox={fx * 1080} oy={(fy + 0.12) * 1920} seed={17} near spread={[205, 335]} />;
};
export const DollarWord: React.FC = () => {
  const l = useL(), f = l * 30;
  const s = sp(f, 0, {damping: 7, stiffness: 320, mass: 0.55});
  const out = lin(l, [0.62, 0.74], [0, 1], ei);
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 1240, display: 'flex', justifyContent: 'center', opacity: 1 - out}}>
      <div style={{transform: `rotate(-5deg) scale(${1 + (1 - Math.min(s, 1.15)) * 2.2})`}}><Extruded text="دولارات!" size={230} fill={K.cash} side={K.cashDeep} depth={18} stroke={12} /></div>
    </div>
  );
};
export const QMark: React.FC = () => {
  const l = useL(), f = l * 30;
  const s = sp(f, 0, {damping: 9, stiffness: 200});
  const out = lin(l, [0.6, 0.75], [0, 1], ei);
  return <div style={{position: 'absolute', left: 90, top: 330, opacity: 1 - out, transform: `rotate(-12deg) scale(${Math.min(s, 1.08)})`}}><Extruded text="؟" size={190} fill={K.paper} side={K.steel} depth={8} stroke={8} /></div>;
};

/* ---------------- SCENE 5: connected explainer (laptop-close transition + 3 linked steps) ---------------- */
const STEPS = ['اتعلم', 'افهم مشكلة العميل', 'حدد الحل المناسب'];
export const Explainer: React.FC = () => {
  const l = useL(), t = T.laptop + l;
  const ts = [T.edu1, T.edu2, T.edu3];
  const out = lin(t, [T.edu_out - 0.05, T.edu_out + 0.2], [0, 1], ei);
  const wipe = lin(l, [0, 0.28], [0, 1], eo);
  return (
    <div style={{position: 'absolute', inset: 0, transform: `translateY(${-out * 420}px)`, opacity: 1 - out}}>
      <div style={{position: 'absolute', left: 0, top: 70, height: 560, width: 1080 * wipe, background: 'rgba(8,68,63,.0)'}} />
      <div style={{position: 'absolute', left: 40, right: 40, top: 100, display: 'flex', flexDirection: 'row-reverse', alignItems: 'center', justifyContent: 'space-between'}}>
        {STEPS.map((s, i) => {
          const k = sp((t - ts[i]) * 30, 0, {damping: 10, stiffness: 220, mass: 0.7});
          const on = t >= ts[i], active = on && (i === 2 || t < ts[i + 1]);
          const line = i < 2 ? lin(t, [ts[i + 1] - 0.3, ts[i + 1]], [0, 1], eo) : 0;
          return (
            <React.Fragment key={i}>
              <div style={{width: 300, minHeight: 210, opacity: on ? 1 : 0, transform: `translateY(${(1 - Math.min(k, 1.05)) * -140}px) scale(${active ? 1.06 : 0.94})`, background: active ? K.teal : K.tealLight, color: active ? K.paper : K.tealDeep, border: `7px solid ${K.ink}`, boxShadow: hard(active ? 12 : 6), padding: '14px 18px', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center', direction: 'rtl', fontFamily: F.clean, fontWeight: 700, fontSize: 48, lineHeight: 1.15, position: 'relative'}}>
                <div style={{position: 'absolute', top: -34, right: -18, width: 62, height: 62, borderRadius: '50%', background: K.yellow, border: `6px solid ${K.ink}`, fontFamily: F.latin, fontWeight: 800, fontSize: 36, color: K.ink, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{i + 1}</div>
                {s}
              </div>
              {i < 2 && (
                <svg width="60" height="40" viewBox="0 0 60 40" style={{margin: '0 -6px', zIndex: 2}}>
                  <path d="M54 20H8" stroke={K.ink} strokeWidth="9" strokeLinecap="round" strokeDasharray="60" strokeDashoffset={60 * (1 - line)} />
                  <path d="M20 6L6 20l14 14" fill="none" stroke={K.ink} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" opacity={line > 0.8 ? 1 : 0} />
                </svg>
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
};
export const LaptopSnap: React.FC = () => {
  const l = useL();
  return <div style={{position: 'absolute', inset: 0, background: K.paper, opacity: lin(l, [0, 0.12], [0.55, 0])}} />;
};

/* ---------------- SCENE 6: hero AI Agent machine, tracked to the hands ---------------- */
const H = hands as {start: number; L: number[][]; R: number[][]};
const hp = (t: number) => { const i = Math.min(H.L.length - 1, Math.max(0, Math.round(t * 30) - H.start)); return {L: H.L[i], R: H.R[i]}; };
const IN_ICONS = [Doc, Folder, Mail, Chart, Doc, Folder, Mail, Chart];
const OUT_ITEMS: React.ReactNode[] = [<Bill w={150} />, <Check s={96} />, <Doc s={96} check />, <Trophy s={100} />, <Bill w={150} />, <Doc s={96} check />, <Star s={90} />, <Check s={96} />];
const MW = 560;
const mpos = (t: number) => { const h = hp(t); const mid = (h.L[0] + h.R[0]) / 2; return {x: 40 + (mid - 0.27) * 220, y: 235 + (h.L[1] - 0.49) * 120}; };
export const MachineBehind: React.FC = () => {
  const l = useL(), t = T.machine_in + l;
  const pop = sp(l * 30, 0, {damping: 8, stiffness: 180, mass: 0.8});
  const lab = Math.max(0, Math.min(8, Math.floor((t - T.label) * 30 / 2.5)));
  const busy = t >= T.feed0 && t < T.done, st = t >= T.done ? 'done' : busy ? 'busy' : 'idle';
  const prog = t >= T.done ? 1 : lin(t, [T.feed0, T.done - 0.1], [0, 1]);
  const p = mpos(t);
  const flash = lin(t, [T.done, T.done + 0.35], [1, 0]);
  return (
    <div style={{position: 'absolute', left: p.x, top: p.y, transformOrigin: '20% 100%', opacity: Math.min(pop * 2, 1), transform: `scale(${Math.min(pop, 1.07)})`}}>
      <div style={{position: 'absolute', left: MW * 0.1, top: MW * 0.1, width: MW * 0.9, height: MW * 0.9, borderRadius: '50%', background: `radial-gradient(circle, rgba(255,194,26,${0.45 * flash + (busy ? 0.18 : 0)}), transparent 70%)`, filter: 'blur(14px)'}} />
      <div style={{transform: 'perspective(1500px) rotateY(-14deg) rotateX(4deg)', filter: `drop-shadow(14px 16px 0 ${K.ink})`}}>
        <Machine t={t} power={1} state={st as any} progress={prog} labelChars={lab} width={MW} />
      </div>
    </div>
  );
};
export const MachineFlow: React.FC = () => {
  const l = useL(), t = T.machine_in + l;
  const p0 = mpos(t), port = {x: p0.x + MW * 0.08, y: p0.y + MW * 0.58}, chute = {x: p0.x + MW * 0.93, y: p0.y + MW * 0.23};
  return (
    <>
      {Array.from({length: 8}).map((_, i) => {
        const t0 = T.feed0 + i * 0.125, p = lin(t, [t0, t0 + 0.42], [0, 1], eo);
        if (t < t0 || p >= 1) return null;
        const hh = hp(t0 + p * 0.1).L, Ic = IN_ICONS[i];
        const hx = hh[0] * 1080, hy = hh[1] * 1920 - 40;
        const x = hx + (port.x - hx) * p - Math.sin(p * Math.PI) * 50 + (rnd(i) - 0.5) * 30, y = hy + (port.y - hy) * p - Math.sin(p * Math.PI) * 90;
        return <div key={i} style={{position: 'absolute', left: x - 40, top: y - 40, transform: `rotate(${p * 260 * (i % 2 ? 1 : -1)}deg) scale(${1 - p * 0.5})`}}><Ic s={80} /></div>;
      })}
      {OUT_ITEMS.map((node, i) => {
        const t0 = T.out0 + i * 0.16, p = lin(t, [t0, t0 + 0.75], [0, 1]);
        if (t < t0 || p >= 1) return null;
        const tx = 650 + rnd(i + 3) * 320, ty = 110 + rnd(i + 9) * 260;
        const x = chute.x + (tx - chute.x) * eo(p), y = chute.y + (ty - chute.y) * eo(p) - Math.sin(p * Math.PI) * 150;
        return <div key={i} style={{position: 'absolute', left: x - 50, top: y - 40, opacity: lin(p, [0.75, 1], [1, 0]), transform: `rotate(${(rnd(i) - 0.5) * 50 + p * 30}deg) scale(${0.6 + 0.5 * Math.min(1, p * 3)})`}}>{node}</div>;
      })}
    </>
  );
};
export const DoneBadge: React.FC = () => {
  const l = useL(), s = sp(l * 30, 0, {damping: 7, stiffness: 340, mass: 0.5});
  const cut = T.machine_cut - T.done, out = lin(l, [cut - 0.03, cut], [0, 1]);
  return (
    <div style={{position: 'absolute', left: 40, top: 1290, opacity: 1 - out, transform: `rotate(-7deg) scale(${1 + (1 - Math.min(s, 1.1)) * 2.4})`}}>
      <Extruded text="خلصانة!" size={200} fill={K.paper} side={K.cash} depth={16} stroke={11} />
    </div>
  );
};
/** After the cut to B: the machine on the table powers down the instant he says "maybe the problem doesn't need an Agent". */
export const GhostMachine: React.FC = () => {
  const l = useL(), t = T.machine_cut + l;
  const power = lin(t, [T.shutdown, T.shutdown + 0.3], [1, 0]);
  const gone = lin(t, [T.machine_gone - 0.7, T.machine_gone], [0, 1], ei);
  const state = t >= T.shutdown ? 'off' : 'done';
  const sm = t >= T.shutdown;
  return (
    <div style={{position: 'absolute', left: 30 - gone * 20, top: 1290 + gone * 700, transform: `rotate(${gone * -18}deg)`, opacity: 1 - gone * 0.6}}>
      <div style={{filter: `drop-shadow(10px 12px 0 ${K.ink})`, transform: `translateY(${t >= T.shutdown && t < T.shutdown + 0.2 ? 5 : 0}px)`}}><Machine t={t} power={power} state={state as any} progress={1} labelChars={8} width={400} /></div>
      {sm && [0, 1, 2].map((i) => { const k = (t - T.shutdown - i * 0.15) / 0.9; if (k < 0 || k > 1) return null; return <div key={i} style={{position: 'absolute', left: 120 + i * 70 + Math.sin(k * 6 + i) * 14, top: 60 - k * 150, width: 40 + k * 40, height: 40 + k * 40, borderRadius: '50%', background: 'rgba(60,60,60,.55)', opacity: 1 - k, filter: 'blur(6px)'}} />; })}
    </div>
  );
};

/* ---------------- SCENE 7: two escalating "يا سلبي" beats ---------------- */
export const Sal1: React.FC = () => {
  const l = useL(); const t = T.sal1 + l; const [fx, fy] = faceAt(t); const c = camAt(t);
  const s = sp(l * 30, 0, {damping: 8, stiffness: 300, mass: 0.6});
  const demote = lin(t, [T.sal2, T.sal2 + 0.12], [0, 1], eo);
  const out = lin(t, [T.clear1 - 0.05, T.clear1 + 0.15], [0, 1], ei);
  return (
    <div style={{position: 'absolute', left: fx * 1080, top: fy * 1920, transform: `scale(${1 / c.s})`, transformOrigin: '0 0'}}>
      <div style={{position: 'absolute', left: -330 - demote * 40, top: -500 - demote * 110, opacity: (1 - out) * (1 - demote * 0.5), transform: `rotate(${-8 - demote * 4}deg) scale(${(1 + (1 - Math.min(s, 1.1)) * 1.6) * (1 - demote * 0.3)})`}}><Extruded text="يا سلبي" size={150} fill={K.paper} side={K.red} depth={12} stroke={9} /></div>
    </div>
  );
};
export const Sal2Behind: React.FC = () => {
  const l = useL(), t = T.sal2 + l; const [fx, fy] = faceAt(t); const c = camAt(t);
  const s = sp(l * 30, 0, {damping: 6, stiffness: 400, mass: 0.5});
  const out = lin(t, [T.clear2 - 0.05, T.clear2 + 0.1], [0, 1], ei);
  const jx = Math.sin(l * 140) * 8 * Math.max(0, 1 - l * 4), jy = Math.cos(l * 120) * 6 * Math.max(0, 1 - l * 4);
  return (
    <div style={{position: 'absolute', left: fx * 1080, top: fy * 1920, opacity: 1 - out, transform: `scale(${1 / c.s})`, transformOrigin: '0 0'}}>
      <Burst size={1600} rot={l * 18} c1={K.red} c2={K.redDeep} rays={16} opacity={lin(l, [0, 0.12], [0, 0.9])} />
      <div style={{position: 'absolute', left: -380 + jx, top: -430 + jy, transform: `rotate(7deg) scale(${1 + (1 - Math.min(s, 1.15)) * 2.6})`}}><Extruded text="يا سلبي!" size={215} fill={K.yellow} side={K.orange} depth={18} stroke={12} /></div>
    </div>
  );
};
export const Sal2Screen: React.FC = () => {
  const l = useL();
  return <><div style={{position: 'absolute', inset: 0, background: '#fff', opacity: lin(l, [0, 0.1], [0.65, 0])}} /><div style={{position: 'absolute', left: 540, top: 900}}><Shock k={lin(l, [0, 0.35], [0, 1], eo)} color={K.paper} size={1300} /></div></>;
};
