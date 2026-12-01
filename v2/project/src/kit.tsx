import React from 'react';
import {K, F, hard} from './theme';
import {lin, rnd, eo} from './util';

export const BillSvg: React.FC<{w?: number; tone?: number}> = ({w = 170, tone = 0}) => (
  <svg width={w} height={w * 0.47} viewBox="0 0 170 80" style={{filter: tone ? `hue-rotate(${tone}deg)` : undefined}}>
    <rect x="3" y="3" width="164" height="74" rx="9" fill={K.cashLight} stroke={K.ink} strokeWidth="5" />
    <rect x="13" y="12" width="144" height="56" rx="6" fill="none" stroke={K.cashDeep} strokeWidth="2.5" strokeDasharray="6 4" />
    <circle cx="85" cy="40" r="22" fill={K.cash} stroke={K.ink} strokeWidth="4" />
    <text x="85" y="51" textAnchor="middle" fontFamily="Rubik" fontWeight="800" fontSize="32" fill={K.paper}>$</text>
    <text x="20" y="31" fontFamily="Rubik" fontWeight="800" fontSize="17" fill={K.cashDeep}>100</text>
    <text x="126" y="66" fontFamily="Rubik" fontWeight="800" fontSize="17" fill={K.cashDeep}>100</text>
  </svg>
);
export const CoinSvg: React.FC<{s?: number}> = ({s = 60}) => (
  <svg width={s} height={s} viewBox="0 0 60 60"><circle cx="30" cy="30" r="26" fill={K.yellow} stroke={K.ink} strokeWidth="5" />
    <circle cx="30" cy="30" r="17" fill="none" stroke={K.orange} strokeWidth="3" /><text x="30" y="39" textAnchor="middle" fontFamily="Rubik" fontWeight="800" fontSize="26" fill={K.ink}>$</text></svg>
);

/** Tumbling 3D money flung from a point. All positions are in the layer's own coordinate space. */
export const MoneyFlight: React.FC<{t: number; life: number; n: number; ox: number; oy: number; seed: number; near?: boolean; spread?: [number, number]; speed?: number}> = ({t, life, n, ox, oy, seed, near, spread = [0, 360], speed = 1}) => (
  <>
    {Array.from({length: n}).map((_, i) => {
      const r = (k: number) => rnd(seed * 97 + i * 13 + k);
      const ang = ((spread[0] + r(1) * (spread[1] - spread[0])) * Math.PI) / 180;
      const v = (near ? 1000 + r(2) * 1000 : 500 + r(2) * 700) * speed, g = near ? 1500 : 1100;
      const tt = Math.max(0, t - r(9) * 0.12);
      const x = ox + Math.cos(ang) * v * tt, y = oy - Math.sin(ang) * v * tt + 0.5 * g * tt * tt;
      const sc = near ? 1.4 + r(3) * 1.2 : 0.5 + r(3) * 0.5, bl = near ? 3 + r(4) * 5 : r(4) * 1.2;
      const op = lin(tt, [0, 0.05], [0, 1]) * lin(tt, [life - 0.2, life], [1, 0]);
      const rx = r(5) * 360 + tt * (300 + r(6) * 500), ry = r(7) * 360 + tt * (250 + r(8) * 500), rz = r(10) * 80 - 40 + tt * (r(11) - 0.5) * 300;
      const coin = r(12) > 0.72;
      if (tt <= 0 || op <= 0) return null;
      return (
        <div key={i} style={{position: 'absolute', left: x, top: y, opacity: op, filter: `blur(${bl}px)`, transform: `perspective(700px) translate(-50%,-50%) rotateX(${rx}deg) rotateY(${ry}deg) rotateZ(${rz}deg) scale(${sc})`}}>
          {coin ? <CoinSvg s={64} /> : <BillSvg w={170} tone={r(13) > 0.85 ? 30 : 0} />}
        </div>
      );
    })}
  </>
);

export const Burst: React.FC<{size: number; rot: number; c1: string; c2: string; rays?: number; opacity?: number}> = ({size, rot, c1, c2, rays = 14, opacity = 1}) => {
  const a = 360 / rays;
  return <div style={{position: 'absolute', width: size, height: size, left: -size / 2, top: -size / 2, opacity, borderRadius: '50%', background: `repeating-conic-gradient(from ${rot}deg at 50% 50%, ${c1} 0deg ${a / 2}deg, ${c2} ${a / 2}deg ${a}deg)`, WebkitMaskImage: 'radial-gradient(circle, #000 25%, transparent 70%)', maskImage: 'radial-gradient(circle, #000 25%, transparent 70%)'}} />;
};
export const Halftone: React.FC<{c?: string; size?: number; op?: number}> = ({c = K.ink, size = 14, op = 0.12}) => (
  <div style={{position: 'absolute', inset: 0, opacity: op, backgroundImage: `radial-gradient(${c} 28%, transparent 30%)`, backgroundSize: `${size}px ${size}px`}} />
);
/** Extruded display type: stacked hard shadows give it a physical thickness. */
export const Extruded: React.FC<{text: string; size: number; fill: string; side: string; depth?: number; stroke?: number; font?: string}> = ({text, size, fill, side, depth = 14, stroke = 8, font = F.punch}) => {
  const sh = Array.from({length: depth}).map((_, i) => `${i + 1}px ${i + 1}px 0 ${side}`).join(',') + `,${depth + 6}px ${depth + 8}px 0 ${K.ink}`;
  return <div style={{fontFamily: font, fontSize: size, lineHeight: 1.05, color: fill, WebkitTextStroke: `${stroke}px ${K.ink}`, paintOrder: 'stroke fill', textShadow: sh, direction: 'rtl', whiteSpace: 'nowrap'}}>{text}</div>;
};
export const Shock: React.FC<{k: number; color?: string; size?: number}> = ({k, color = K.paper, size = 520}) => (
  <div style={{position: 'absolute', width: size, height: size, left: -size / 2, top: -size / 2, borderRadius: '50%', border: `${Math.max(2, 22 * (1 - k))}px solid ${color}`, opacity: 1 - k, transform: `scale(${0.2 + k * 1.1})`}} />
);
export const sparkle = (i: number, k: number, r: number, c = K.yellow) => {
  const a = (i / 8) * Math.PI * 2 + 0.3; const d = r * eo(k);
  return <div key={i} style={{position: 'absolute', left: Math.cos(a) * d - 8, top: Math.sin(a) * d - 8, width: 16, height: 16, background: c, border: `3px solid ${K.ink}`, transform: `rotate(45deg) scale(${1 - k})`}} />;
};
