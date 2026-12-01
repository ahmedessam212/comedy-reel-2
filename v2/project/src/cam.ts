import face from './face_track.json';
import {T} from './util';

type Ease = 'l' | 'io' | 'o';
// [t, zoom, anchorX, anchorY, ease]  — the tracked face is placed at (anchorX, anchorY) of the screen at the given zoom.
type KF = [number, number, number, number, Ease];
const SHOTS: {a: number; b: number; kf: KF[]; tilt?: [number, number, number][]}[] = [
  {a: 0, b: 3.067, kf: [[0, 1.10, .60, .43, 'l'], [.9, 1.12, .60, .43, 'l'], [1.28, 1.27, .60, .42, 'o'], [2.46, 1.35, .60, .42, 'l'], [2.62, 1.53, .58, .43, 'o'], [3.067, 1.57, .58, .43, 'l']]},
  {a: 3.067, b: 4.733, kf: [[3.067, 1.30, .40, .41, 'l'], [4.733, 1.43, .40, .41, 'l']]},
  {a: 4.733, b: 9.833, kf: [[4.733, 1.12, .60, .43, 'l'], [5.7, 1.22, .60, .43, 'io'], [6.46, 1.25, .60, .43, 'l'], [6.62, 1.40, .58, .42, 'o'], [7.4, 1.42, .58, .42, 'l'], [7.52, 1.54, .56, .42, 'o'], [7.92, 1.34, .60, .43, 'io'], [8.55, 1.10, .62, .45, 'io'], [9.833, 1.17, .62, .45, 'l']]},
  {a: 9.833, b: 12.233, kf: [[9.833, 1.36, .40, .41, 'l'], [12.233, 1.52, .40, .41, 'l']]},
  {a: 12.233, b: 13.7, kf: [[12.233, 1.12, .60, .43, 'l'], [12.6, 1.15, .60, .43, 'l'], [12.76, 1.31, .58, .42, 'o'], [13.7, 1.38, .58, .42, 'l']]},
  {a: 13.7, b: 16.067, kf: [[13.7, 1.40, .40, .41, 'l'], [16.066, 1.52, .40, .41, 'l']]},
  {a: 16.067, b: 18.633, kf: [[16.067, 1.06, .62, .44, 'l'], [16.4, 1.14, .62, .44, 'io'], [17.0, 1.16, .62, .44, 'l'], [17.1, 1.47, .58, .42, 'o'], [17.76, 1.49, .58, .42, 'l'], [17.88, 1.60, .56, .42, 'o'], [18.2, 1.52, .58, .42, 'io'], [18.633, 1.42, .58, .42, 'l']],
    tilt: [[16.2, 0, 0], [16.5, -1.6, 0], [17.0, -1.6, 0], [17.1, 0, 0]]},
  {a: 18.633, b: 25.467, kf: [[18.633, 1.10, .46, .43, 'l'], [19.5, 1.15, .45, .43, 'io'], [19.84, 1.36, .42, .41, 'o'], [25.467, 1.47, .42, .41, 'l']]},
  {a: 25.467, b: 33.333, kf: [[25.467, 1.03, .66, .41, 'l'], [28.6, 1.07, .64, .42, 'io'], [33.333, 1.12, .62, .42, 'l']]},
  {a: 33.333, b: 36.033, kf: [[33.333, 1.22, .44, .43, 'l'], [34.0, 1.24, .44, .43, 'l'], [35.1, 1.47, .40, .41, 'io'], [36.033, 1.52, .40, .41, 'l']]},
  {a: 36.033, b: 41.533, kf: [[36.033, 1.10, .60, .43, 'l'], [38.3, 1.24, .58, .42, 'l'], [38.64, 1.38, .57, .42, 'o'], [39.45, 1.40, .57, .42, 'l'], [39.68, 1.56, .55, .42, 'o'], [40.3, 1.52, .56, .42, 'l'], [40.62, 1.28, .60, .43, 'io'], [41.533, 1.34, .60, .43, 'l']]},
  {a: 41.533, b: 43.7, kf: [[41.533, 1.30, .42, .41, 'l'], [43.659, 1.50, .42, .41, 'l']]},
];
const E = {l: (x: number) => x, io: (x: number) => (x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2), o: (x: number) => 1 - Math.pow(1 - x, 4)};
export const SHAKES: [number, number, number][] = [ // [time, seconds, amplitude px]
  [T.hook_stamp, .12, 5], [2.60, .14, 8], [7.52, .12, 6], [17.10, .12, 7], [17.88, .22, 11], [T.laptop, .16, 7], [T.done, .16, 6], [T.sal1, .12, 6], [T.sal2, .32, 15],
];
export type Cam = {s: number; tx: number; ty: number; rot: number; sx: number; sy: number};
export const camAt = (t: number, W = 1080, H = 1920): Cam => {
  const n = Math.min(face.length - 1, Math.max(0, Math.floor(t * 30)));
  const sh = SHOTS.find((x) => t >= x.a - 1e-6 && t < x.b) ?? SHOTS[SHOTS.length - 1];
  let s = sh.kf[0][1], ax = sh.kf[0][2], ay = sh.kf[0][3];
  for (let i = 0; i < sh.kf.length - 1; i++) {
    const A = sh.kf[i], B = sh.kf[i + 1];
    if (t >= A[0] && t <= B[0]) { const k = E[B[4]]((t - A[0]) / Math.max(1e-6, B[0] - A[0])); s = A[1] + (B[1] - A[1]) * k; ax = A[2] + (B[2] - A[2]) * k; ay = A[3] + (B[3] - A[3]) * k; break; }
    if (t > B[0]) { s = B[1]; ax = B[2]; ay = B[3]; }
  }
  const [fx, fy] = face[n] as number[];
  const hx = Math.sin(t * 1.3) * 0.002, hy = Math.cos(t * 1.7) * 0.0015; // tiny handheld drift
  let tx = ax * W - (fx + hx) * W * s, ty = ay * H - (fy + hy) * H * s;
  tx = Math.min(0, Math.max(W - W * s, tx)); ty = Math.min(0, Math.max(H - H * s, ty));
  let rot = 0;
  if (sh.tilt) { const k = sh.tilt; for (let i = 0; i < k.length - 1; i++) if (t >= k[i][0] && t <= k[i + 1][0]) rot = k[i][1] + (k[i + 1][1] - k[i][1]) * ((t - k[i][0]) / (k[i + 1][0] - k[i][0])); }
  let sx = 0, sy = 0;
  for (const [t0, d, amp] of SHAKES) { const k = t - t0; if (k >= 0 && k < d) { const dec = Math.pow(1 - k / d, 2); sx += Math.sin(k * 110) * amp * dec; sy += Math.cos(k * 93) * amp * 0.7 * dec; } }
  return {s, tx, ty, rot, sx, sy};
};
export const faceAt = (t: number): [number, number] => { const n = Math.min(face.length - 1, Math.max(0, Math.floor(t * 30))); return face[n] as [number, number]; };
