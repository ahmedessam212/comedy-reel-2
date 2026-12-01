import React from 'react';
import {continueRender, delayRender} from 'remotion';
import '@fontsource/lalezar/arabic-400.css';
import '@fontsource/lalezar/latin-400.css';
import '@fontsource/cairo/arabic-900.css';
import '@fontsource/cairo/latin-900.css';
import '@fontsource/cairo/arabic-700.css';
import '@fontsource/cairo/latin-700.css';
import '@fontsource/ibm-plex-sans-arabic/arabic-700.css';
import '@fontsource/ibm-plex-sans-arabic/latin-700.css';
import '@fontsource/ibm-plex-sans-arabic/arabic-500.css';
import '@fontsource/ibm-plex-sans-arabic/latin-500.css';
import '@fontsource/jetbrains-mono/latin-500.css';
import '@fontsource/jetbrains-mono/latin-700.css';
import '@fontsource/rubik/latin-800.css';
import '@fontsource/rubik/latin-600.css';

// Visual identity: warm screen-print / street-poster. Flat inks, hard offset shadows, halftone, one loud accent per beat.
export const K = {
  paper: '#FFF3D6', cream: '#F6E7C1', ink: '#1B1713', red: '#FF3B2F', redDeep: '#B3150F', yellow: '#FFC21A', orange: '#FF8A1F',
  cash: '#17B05A', cashDeep: '#0A6B38', cashLight: '#A6EBBF', teal: '#0E7C73', tealDeep: '#08443F', tealLight: '#BFE6DD',
  pink: '#EA4B71', steel: '#7C8A93', white: '#FFFDF6',
};
export const F = {
  punch: "'Lalezar','Cairo',sans-serif",
  bold: "'Cairo','IBM Plex Sans Arabic',sans-serif",
  clean: "'IBM Plex Sans Arabic','Cairo',sans-serif",
  mono: "'JetBrains Mono','IBM Plex Sans Arabic',monospace",
  latin: "'Rubik','Cairo',sans-serif",
};
export const hard = (n = 8, c = K.ink) => `${n}px ${n}px 0 ${c}`;
export const FontGate: React.FC<{children: React.ReactNode}> = ({children}) => {
  const [h] = React.useState(() => delayRender('fonts'));
  React.useEffect(() => {
    const txt = 'سلبي خلصانة دولارات اتعلم افهم مشكلة العميل استقالة Automation n8n AI AGENT 0123456789٠١٢٣٤٥٦٧٨٩';
    Promise.all([
      document.fonts.load("400 60px 'Lalezar'", txt), document.fonts.load("900 60px 'Cairo'", txt), document.fonts.load("700 60px 'Cairo'", txt),
      document.fonts.load("700 60px 'IBM Plex Sans Arabic'", txt), document.fonts.load("500 60px 'IBM Plex Sans Arabic'", txt),
      document.fonts.load("500 30px 'JetBrains Mono'", 'AI AGENT 0123'), document.fonts.load("700 30px 'JetBrains Mono'", 'AI AGENT 0123'),
      document.fonts.load("800 60px 'Rubik'", 'Week 1 2 n8n'), document.fonts.load("600 60px 'Rubik'", 'Week 1 2 n8n'),
    ]).then(() => document.fonts.ready).then(() => continueRender(h));
  }, [h]);
  return <>{children}</>;
};
