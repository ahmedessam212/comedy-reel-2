import React from 'react';
import {AbsoluteFill, Img, OffthreadVideo, staticFile, useCurrentFrame} from 'remotion';
import {camAt} from './cam';

export const VID = {width: 1080, height: 1920} as const;
// frames for which a person matte / hands matte exists
const inR = (n: number, r: [number, number][]) => r.some(([a, b]) => n >= a && n <= b);
export const PERSON_R: [number, number][] = [[0, 92], [142, 295], [367, 411], [482, 559], [764, 1000], [1081, 1245]];
export const HANDS_R: [number, number][] = [[764, 1000]];
const pad = (n: number) => String(n).padStart(4, '0');

const Matted: React.FC<{kind: 'masks' | 'hands'; n: number}> = ({kind, n}) => {
  const url = staticFile(`${kind}/${kind === 'masks' ? 'm' : 'h'}_${pad(n)}.png`);
  return (
    <>
      <Img src={url} style={{position: 'absolute', width: 2, height: 2, opacity: 0.01}} />
      <AbsoluteFill style={{WebkitMaskImage: `url(${url})`, maskImage: `url(${url})`, WebkitMaskSize: '100% 100%', maskSize: '100% 100%'}}>
        <OffthreadVideo src={staticFile('source.mp4')} muted style={{width: 1080, height: 1920}} />
      </AbsoluteFill>
    </>
  );
};

/** Layers: video -> behind-person world -> person cut -> front world -> hands cut -> hands-front world. Screen layer sits outside the camera. */
export const Stage: React.FC<{behind?: React.ReactNode; front?: React.ReactNode; handsFront?: React.ReactNode; screen?: React.ReactNode; mid?: React.ReactNode}> = ({behind, mid, front, handsFront, screen}) => {
  const frame = useCurrentFrame(), t = frame / 30, c = camAt(t);
  const hasP = inR(frame, PERSON_R), hasH = inR(frame, HANDS_R);
  return (
    <AbsoluteFill style={{background: '#000', overflow: 'hidden'}}>
      <AbsoluteFill style={{transform: `translate(${c.sx}px,${c.sy}px) rotate(${c.rot}deg)`, transformOrigin: '50% 50%'}}>
        <AbsoluteFill style={{transform: `translate(${c.tx}px,${c.ty}px) scale(${c.s})`, transformOrigin: '0 0'}}>
          <OffthreadVideo src={staticFile('source.mp4')} muted style={{width: 1080, height: 1920}} />
          {behind}
          {hasP && <Matted kind="masks" n={frame} />}
          {mid}
          {front}
          {hasH && <Matted kind="hands" n={frame} />}
          {handsFront}
        </AbsoluteFill>
        <AbsoluteFill style={{transform: `translate(${c.sx * 0.6}px,${c.sy * 0.6}px)`}}>{screen}</AbsoluteFill>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
