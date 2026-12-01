import React from 'react';
import {K} from './theme';
const C = {pink: K.pink};
import {N8N_PATH} from './n8nPath';

export const N8nLogo: React.FC<{size?: number; color?: string}> = ({size = 90, color = C.pink}) => (
  <svg width={size} height={size} viewBox="0 0 24 24"><path d={N8N_PATH} fill={color} /></svg>
);
export const Bill: React.FC<{w?: number; hue?: number}> = ({w = 170, hue = 0}) => (
  <svg width={w} height={w * 0.46} viewBox="0 0 170 78" style={{filter: `hue-rotate(${hue}deg)`}}>
    <rect x="2" y="2" width="166" height="74" rx="8" fill="#9ED3A7" stroke="#2F6B45" strokeWidth="4" />
    <rect x="12" y="11" width="146" height="56" rx="5" fill="none" stroke="#2F6B45" strokeWidth="2" strokeDasharray="5 4" />
    <circle cx="85" cy="39" r="21" fill="#CBEBD0" stroke="#2F6B45" strokeWidth="3" />
    <text x="85" y="49" textAnchor="middle" fontFamily="Rubik" fontWeight="800" fontSize="30" fill="#2F6B45">$</text>
    <text x="20" y="30" fontFamily="Rubik" fontWeight="800" fontSize="16" fill="#2F6B45">100</text>
    <text x="124" y="64" fontFamily="Rubik" fontWeight="800" fontSize="16" fill="#2F6B45">100</text>
  </svg>
);
export const Coin: React.FC<{s?: number}> = ({s = 50}) => (
  <svg width={s} height={s} viewBox="0 0 50 50"><circle cx="25" cy="25" r="22" fill="#F5C24B" stroke="#B9832A" strokeWidth="4" />
    <circle cx="25" cy="25" r="15" fill="none" stroke="#B9832A" strokeWidth="2" />
    <text x="25" y="32" textAnchor="middle" fontFamily="Rubik" fontWeight="800" fontSize="20" fill="#8A5F18">$</text></svg>
);
export const Doc: React.FC<{s?: number; check?: boolean}> = ({s = 80, check}) => (
  <svg width={s} height={s} viewBox="0 0 80 80"><path d="M16 6h34l16 16v52H16z" fill="#FFF9EC" stroke="#8A7A58" strokeWidth="4" strokeLinejoin="round" />
    <path d="M50 6v16h16" fill="#E9DAB9" stroke="#8A7A58" strokeWidth="4" strokeLinejoin="round" />
    <path d="M26 40h28M26 50h28M26 60h18" stroke="#BBA77C" strokeWidth="4" strokeLinecap="round" />
    {check && <g><circle cx="58" cy="62" r="16" fill="#2F9E5E" stroke="#fff" strokeWidth="3" /><path d="M50 62l6 6 11-12" stroke="#fff" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>}
  </svg>
);
export const Folder: React.FC<{s?: number}> = ({s = 80}) => (
  <svg width={s} height={s} viewBox="0 0 80 80"><path d="M6 20h26l8 8h34v44H6z" fill="#F2A93B" stroke="#A8691A" strokeWidth="4" strokeLinejoin="round" />
    <path d="M6 34h68v38H6z" fill="#F7C46A" stroke="#A8691A" strokeWidth="4" strokeLinejoin="round" /></svg>
);
export const Mail: React.FC<{s?: number}> = ({s = 80}) => (
  <svg width={s} height={s} viewBox="0 0 80 80"><rect x="6" y="18" width="68" height="46" rx="6" fill="#FFF9EC" stroke="#6E7F9A" strokeWidth="4" />
    <path d="M8 22l32 24 32-24" fill="none" stroke="#6E7F9A" strokeWidth="4" strokeLinejoin="round" /></svg>
);
export const Chart: React.FC<{s?: number}> = ({s = 80}) => (
  <svg width={s} height={s} viewBox="0 0 80 80"><rect x="6" y="8" width="68" height="64" rx="8" fill="#FFF9EC" stroke="#4B8F73" strokeWidth="4" />
    <rect x="18" y="42" width="10" height="20" fill="#8DB89A" /><rect x="35" y="30" width="10" height="32" fill="#4B8F73" /><rect x="52" y="20" width="10" height="42" fill="#2F9E5E" /></svg>
);
export const Check: React.FC<{s?: number; bg?: string}> = ({s = 80, bg = '#2F9E5E'}) => (
  <svg width={s} height={s} viewBox="0 0 80 80"><circle cx="40" cy="40" r="34" fill={bg} stroke="#fff" strokeWidth="5" />
    <path d="M24 41l11 11 22-24" stroke="#fff" strokeWidth="9" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
);
export const Trophy: React.FC<{s?: number}> = ({s = 80}) => (
  <svg width={s} height={s} viewBox="0 0 80 80"><path d="M24 10h32v22a16 16 0 0 1-32 0z" fill="#F5C24B" stroke="#B9832A" strokeWidth="4" strokeLinejoin="round" />
    <path d="M24 16H10c0 14 6 20 15 22M56 16h14c0 14-6 20-15 22" fill="none" stroke="#B9832A" strokeWidth="4" />
    <rect x="34" y="46" width="12" height="12" fill="#D9A23A" /><rect x="24" y="58" width="32" height="10" rx="3" fill="#B9832A" /></svg>
);
export const Star: React.FC<{s?: number; c?: string}> = ({s = 40, c = '#F5C24B'}) => (
  <svg width={s} height={s} viewBox="0 0 40 40"><path d="M20 2l5 12 13 1-10 9 3 13-11-7-11 7 3-13L2 15l13-1z" fill={c} stroke="#B9832A" strokeWidth="2" strokeLinejoin="round" /></svg>
);
export const Book: React.FC<{s?: number; c?: string}> = ({s = 70, c = '#F7EFDF'}) => (
  <svg width={s} height={s} viewBox="0 0 70 70"><path d="M35 17c-7-5-17-6-26-4v38c9-2 19-1 26 4 7-5 17-6 26-4V13c-9-2-19-1-26 4z" fill="none" stroke={c} strokeWidth="5" strokeLinejoin="round" /><path d="M35 17v38" stroke={c} strokeWidth="5" /></svg>
);
export const Magnifier: React.FC<{s?: number; c?: string}> = ({s = 70, c = '#F7EFDF'}) => (
  <svg width={s} height={s} viewBox="0 0 70 70"><circle cx="30" cy="30" r="18" fill="none" stroke={c} strokeWidth="6" /><path d="M44 44l18 18" stroke={c} strokeWidth="8" strokeLinecap="round" />
    <circle cx="30" cy="25" r="5" fill={c} /><path d="M20 40c3-7 17-7 20 0" fill="none" stroke={c} strokeWidth="4" strokeLinecap="round" /></svg>
);
export const Target: React.FC<{s?: number; c?: string}> = ({s = 70, c = '#F7EFDF'}) => (
  <svg width={s} height={s} viewBox="0 0 70 70"><circle cx="35" cy="35" r="26" fill="none" stroke={c} strokeWidth="5" /><circle cx="35" cy="35" r="14" fill="none" stroke={c} strokeWidth="5" />
    <circle cx="35" cy="35" r="4" fill={c} /><path d="M35 35l24-24M50 8v12h12" stroke={c} strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
);
export const Bubble: React.FC<{s?: number}> = ({s = 160}) => (
  <svg width={s} height={s} viewBox="0 0 160 160"><path d="M24 30a16 16 0 0 1 16-16h80a16 16 0 0 1 16 16v64a16 16 0 0 1-16 16H70l-30 28v-28h0a16 16 0 0 1-16-16z" fill="#EA4B71" stroke="#8E2440" strokeWidth="6" strokeLinejoin="round" />
    <circle cx="56" cy="62" r="8" fill="#fff" /><circle cx="80" cy="62" r="8" fill="#fff" /><circle cx="104" cy="62" r="8" fill="#fff" />
    <rect x="50" y="26" width="60" height="8" rx="4" fill="#fff" opacity=".7" /></svg>
);
export const gearPath = (n: number, ro: number, ri: number) => {
  const pts: string[] = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2, w = Math.PI / n;
    for (const [da, r] of [[-0.55 * w, ri], [-0.3 * w, ro], [0.3 * w, ro], [0.55 * w, ri]] as [number, number][]) {
      pts.push(`${(Math.cos(a + da) * r).toFixed(1)},${(Math.sin(a + da) * r).toFixed(1)}`);
    }
  }
  return 'M' + pts.join('L') + 'Z';
};
