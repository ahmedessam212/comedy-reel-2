import React from 'react';
import {useCurrentFrame} from 'remotion';
import {K} from './theme';
import {gearPath} from './icons';


const GEAR_A = gearPath(10, 42, 33), GEAR_B = gearPath(8, 31, 24);

/** The fictional AI Agent machine. t = seconds; power 0..1 */
export const Machine: React.FC<{t: number; power: number; state: 'idle' | 'busy' | 'done' | 'off'; progress: number; labelChars: number; width?: number}> = ({t, power, state, progress, labelChars, width = 500}) => {
  const on = power > 0.5;
  const spin = t * (on ? 140 : 140 * power);
  const blink = (k: number) => (on ? (Math.sin(t * 9 + k * 2) > -0.2 ? 1 : 0.25) : 0.12);
  const label = 'AI AGENT'.slice(0, labelChars);
  const lightC = state === 'done' ? ['#43C37B', '#43C37B', '#43C37B'] : ['#E5484D', '#F5B93B', '#43C37B'];
  const shake = state === 'busy' ? Math.sin(t * 60) * 1.6 : 0;
  return (
    <svg width={width} height={width * 0.94} viewBox="0 0 500 470" style={{overflow: 'visible', filter: `grayscale(${1 - power}) brightness(${0.75 + 0.25 * power})`, transform: `translateY(${shake}px)`}}>
      <ellipse cx="250" cy="452" rx="200" ry="14" fill="rgba(60,45,20,.22)" />
      {/* antenna */}
      <line x1="250" y1="62" x2="250" y2="26" stroke="#24493F" strokeWidth="8" strokeLinecap="round" />
      <circle cx="250" cy="22" r="13" fill={on ? '#F5B93B' : '#8a8a80'} opacity={blink(5)} />
      {/* label plate */}
      <rect x="105" y="50" width="290" height="58" rx="14" fill="#F7EFDF" stroke="#24493F" strokeWidth="6" />
      <text x="250" y="94" textAnchor="middle" fontFamily="Rubik" fontWeight="800" fontSize="40" letterSpacing="5" fill="#24493F">{label}<tspan fill="#EA4B71">{labelChars < 8 ? '_' : ''}</tspan></text>
      {/* body */}
      <rect x="82" y="108" width="336" height="300" rx="38" fill="#8DB89A" stroke="#24493F" strokeWidth="7" />
      <rect x="96" y="122" width="308" height="14" rx="7" fill="rgba(255,255,255,.28)" />
      {/* hopper (input) */}
      <path d="M8 218h84v96H8z" fill="#E9DAB9" stroke="#24493F" strokeWidth="6" />
      <rect x="62" y="250" width="34" height="36" rx="6" fill="#1E3B33" />
      <text x="38" y="248" textAnchor="middle" fontFamily="Rubik" fontWeight="800" fontSize="22" fill="#24493F">IN</text>
      <path d="M26 272h26M44 262l10 10-10 10" stroke="#24493F" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      {/* output chute */}
      <path d="M418 134l70-44v70l-70 38z" fill="#E9DAB9" stroke="#24493F" strokeWidth="6" strokeLinejoin="round" />
      <text x="456" y="152" textAnchor="middle" fontFamily="Rubik" fontWeight="800" fontSize="22" fill="#24493F">OUT</text>
      {/* screen */}
      <rect x="118" y="146" width="264" height="104" rx="16" fill="#1E3B33" stroke="#24493F" strokeWidth="5" />
      <text x="250" y="186" textAnchor="middle" fontFamily="JetBrains Mono" fontWeight="500" fontSize="26" fill={state === 'off' ? '#3b5a50' : state === 'done' ? '#7BE0A3' : '#F5C24B'}>
        {state === 'off' ? 'OFF' : state === 'done' ? 'DONE ✓ 100%' : state === 'busy' ? 'PROCESSING...' : 'READY'}</text>
      <rect x="138" y="206" width="224" height="20" rx="10" fill="#2F5D50" />
      <rect x="138" y="206" width={224 * (on ? progress : 0)} height="20" rx="10" fill={state === 'done' ? '#7BE0A3' : '#F5C24B'} />
      {/* lights */}
      {[0, 1, 2].map((i) => <circle key={i} cx={150 + i * 44} cy="284" r="14" fill={lightC[i]} stroke="#24493F" strokeWidth="4" opacity={state === 'done' && on ? 1 : blink(i)} />)}
      <rect x="296" y="268" width="84" height="32" rx="8" fill="#E9DAB9" stroke="#24493F" strokeWidth="4" />
      <circle cx="320" cy="284" r="8" fill="#24493F" /><circle cx="354" cy="284" r="8" fill="#24493F" />
      {/* gears */}
      <g transform={`translate(190 355) rotate(${spin})`}><path d={GEAR_A} fill="#F2A93B" stroke="#A8691A" strokeWidth="5" strokeLinejoin="round" /><circle r="12" fill="#24493F" /></g>
      <g transform={`translate(265 363) rotate(${-spin * 1.3 + 12})`}><path d={GEAR_B} fill="#EA4B71" stroke="#8E2440" strokeWidth="5" strokeLinejoin="round" /><circle r="9" fill="#24493F" /></g>
      <g transform={`translate(345 350) rotate(${spin * 0.8})`}><path d={gearPath(6, 24, 18)} fill="#7BAFD4" stroke="#31597A" strokeWidth="4" strokeLinejoin="round" /><circle r="7" fill="#24493F" /></g>
      {/* feet */}
      <rect x="120" y="408" width="54" height="26" rx="8" fill="#24493F" /><rect x="326" y="408" width="54" height="26" rx="8" fill="#24493F" />
      {/* steam */}
      {on && [0, 1, 2].map((i) => { const p = ((t * 0.9 + i / 3) % 1); return <circle key={i} cx={140 + i * 110 + Math.sin(p * 6 + i) * 10} cy={104 - p * 70} r={8 + p * 16} fill="#fff" opacity={0.5 * (1 - p)} />; })}
    </svg>
  );
};

