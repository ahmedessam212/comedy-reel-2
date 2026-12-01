import React from 'react';
import {Easing, Sequence, interpolate, spring} from 'remotion';
import tl from './timeline.json';
export const T = tl.t as Record<string, number>;
export const f = (t: number) => Math.round(t * 30);
export const sp = (frame: number, delay = 0, cfg: any = {}) =>
  spring({frame: frame - delay, fps: 30, config: {damping: 11, stiffness: 200, mass: 0.55, ...cfg}});
export const lin = (v: number, a: number[], b: number[], easing?: (t: number) => number) =>
  interpolate(v, a, b, {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing});
export const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
export const Seg: React.FC<{a: number; b: number; children: React.ReactNode}> = ({a, b, children}) => (
  <Sequence from={f(a)} durationInFrames={Math.max(1, f(b) - f(a))} layout="none">{children}</Sequence>
);
export const eo = Easing.out(Easing.cubic);
export const ei = Easing.in(Easing.cubic);
export const eio = Easing.inOut(Easing.cubic);
export const eoe = Easing.out(Easing.exp);
export const back = Easing.out(Easing.back(1.8));
export const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
