import React from 'react';
import {FontGate} from './theme';
import {Stage} from './Stage';
import {Seg, T} from './util';
import {Speedrun} from './S2';
import {ResignLetter, BankPing, HookMoney, Flash} from './S1';
import {ChatAd, DollarBehind, DollarFront, DollarWord, QMark, Explainer, LaptopSnap, MachineBehind, MachineFlow, DoneBadge, GhostMachine, Sal1, Sal2Behind, Sal2Screen} from './S3';

export const Reel: React.FC = () => (
  <FontGate>
    <Stage
      behind={<>
        <Seg a={T.dollar_punch} b={3.067}><HookMoney near={false} /></Seg>
        <Seg a={17.1} b={18.55}><DollarBehind /></Seg>
        <Seg a={T.machine_in} b={T.machine_cut}><MachineBehind /></Seg>
        <Seg a={T.sal2} b={T.clear2 + 0.15}><Sal2Behind /></Seg>
      </>}
      front={<>
        <Seg a={T.hook_letter} b={2.25}><ResignLetter /></Seg>
        <Seg a={T.dollar_punch} b={3.067}><HookMoney near /></Seg>
        <Seg a={T.dollar_slam} b={18.55}><DollarFront /></Seg>
        <Seg a={T.sal1} b={T.clear1 + 0.2}><Sal1 /></Seg>
      </>}
      handsFront={<>
        <Seg a={T.machine_in} b={T.machine_cut}><MachineFlow /></Seg>
      </>}
      screen={<>
        <Seg a={T.notif_in} b={3.067}><BankPing /></Seg>
        <Seg a={T.n8n_in} b={T.plan_out + 0.3}><Speedrun /></Seg>
        <Seg a={T.dollar_punch} b={T.dollar_punch + 0.2}><Flash dur={0.2} color="#FFF3D6" /></Seg>
        <Seg a={T.ad_in} b={13.7}><ChatAd /></Seg>
        <Seg a={T.q_in} b={17.1}><QMark /></Seg>
        <Seg a={T.dollar_slam} b={18.55}><DollarWord /></Seg>
        <Seg a={T.dollar_slam} b={T.dollar_slam + 0.14}><Flash dur={0.14} color="#FFFFFF" /></Seg>
        <Seg a={T.laptop} b={T.edu_out + 0.3}><Explainer /></Seg>
        <Seg a={T.laptop} b={T.laptop + 0.15}><LaptopSnap /></Seg>
        <Seg a={T.done} b={T.machine_cut}><DoneBadge /></Seg>
        <Seg a={T.machine_cut} b={T.machine_gone + 0.1}><GhostMachine /></Seg>
        <Seg a={T.sal2} b={T.sal2 + 0.5}><Sal2Screen /></Seg>
      </>}
    />
  </FontGate>
);
