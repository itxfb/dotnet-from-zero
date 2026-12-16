/** AI Refactoring Day 5 storyboard: "Split a Giant Function with AI" (timed from cues in script.json). */
import React from 'react';
import {ShieldCheck} from 'lucide-react';
import {useCurrentFrame} from 'remotion';
import {Captions} from '../../components/Captions';
import {Editor, editorKeyFrames, EdLine, EdEdit, cs} from '../../components/Editor';
import {EndCard} from '../../components/EndCard';
import {Direction} from '../../components/instructor/Instructor';
import {Module, Tag} from '../../components/Module';
import {SeriesBadge} from '../../components/SeriesBadge';
import {Studio} from '../../components/Studio';
import {Sfx, ShotKey, ShotProvider, Within} from '../../engine/direction';
import {CueRef, getScene, ramp, resolveCue, useTimeline} from '../../engine/timeline';
import {C, CONCEPT, FONT, hexA} from '../../theme';

const useCues = () => {
  const tl = useTimeline();
  return {c: (r: CueRef) => resolveCue(tl, r), scene: (id: string) => getScene(tl, id)};
};

const CMD = 'dotnet run';
const CODE = [
  '// Ask AI: split into small steps',
  'static decimal Sum(decimal[] p) => p.Sum();',
  'static decimal AddTax(decimal t) => t * 1.08m;',
  '',
  'Console.WriteLine(AddTax(Sum(new[] { 20m, 30m, 50m })));',
];
const OUT = '108.00';
const at = (row: number, s: string) => ({row, from: CODE[row].indexOf(s), to: CODE[row].indexOf(s) + s.length});

/** Frame-0 payoff: hook text over the before/after and the unchanged output. */
const Payoff: React.FC<{exit: number}> = ({exit}) => {
  const frame = useCurrentFrame();
  const out = ramp(frame, exit, 10);
  const col = CONCEPT.csharp.main;
  const box = {
    position: 'absolute' as const,
    left: 70,
    width: 940,
    borderRadius: 28,
    background: 'rgba(14,14,42,0.92)',
    opacity: 1 - out,
  };
  return (
    <>
      <div
        style={{
          position: 'absolute',
          left: 40,
          width: 1000,
          top: 205,
          textAlign: 'center',
          fontFamily: FONT.display,
          fontWeight: 800,
          fontSize: 80,
          lineHeight: 1.05,
          color: C.paper,
          opacity: 1 - out,
          textShadow: '0 6px 30px rgba(0,0,0,0.6)',
        }}
      >
        One giant function
        <br />
        <span style={{color: col}}>into small steps</span>
      </div>
      <div
        style={{
          ...box,
          top: 500,
          padding: '22px 30px',
          border: `3px solid ${hexA(col, 0.8)}`,
          boxShadow: `0 0 36px ${hexA(col, 0.3)}`,
          fontFamily: FONT.mono,
          fontSize: 40,
          color: C.paper,
          lineHeight: 1.4,
          whiteSpace: 'pre',
        }}
      >
        {'// before: one giant Report()\n// after: two small methods\nAddTax(Sum(prices))'}
      </div>
      <div
        style={{
          ...box,
          top: 960,
          padding: '18px 30px',
          border: '3px solid #56D98A',
          fontFamily: FONT.display,
          fontWeight: 800,
          fontSize: 44,
          color: '#56D98A',
        }}
      >
        ✓ Same output: 108.00
      </div>
    </>
  );
};

export const RefactorDay05: React.FC = () => {
  const {c, scene} = useCues();
  const code = scene('code');
  const recap = scene('recap');
  const outro = scene('outro');

  const shots: ShotKey[] = [
    {at: 0, shot: 'code'},
    {at: recap.from - 6, shot: 'teach', dur: 26},
    {at: outro.from - 6, shot: 'outro', dur: 28},
  ];

  const EDITS: EdEdit[] = [];

  const lines: EdLine[] = CODE.map((t, i) => ({
    tokens: cs(t),
    typeAt: i === 0 ? code.from + 2 : 'chain',
    speed: 0.08,
  }));

  const direction: Direction = {
    gestures: [
      {at: 0, pose: 'explain'},
      {at: 'hookW', pose: 'shrug'},
      {at: code.from, pose: 'explain'},
      {at: 'sumW', pose: {point: [400, 400]}},
      {at: 'taxW', pose: {point: [400, 450]}},
      {at: 'ruW', pose: {point: [400, 700]}},
      {at: 'line:ru:end', pose: 'openToViewer'},
      {at: recap.from, pose: 'explain'},
      {at: outro.from, pose: 'explain'},
      {at: 'end', pose: 'wave'},
    ],
    smile: [
      {at: 0, v: 0.55},
      {at: 'ruW', v: 0.9},
      {at: 'line:tk', v: 0.7},
      {at: 'line:bye', v: 0.9},
    ],
    brows: [
      {at: 'line:hook', v: 0.7, hold: 40},
      {at: 'line:q', v: 0.5, hold: 30},
    ],
  };

  const keyFrames = editorKeyFrames(lines, EDITS);

  return (
    <ShotProvider keys={shots}>
      <Studio direction={direction} />

      <Within from={0} to={code.from + 8}>
        <Payoff exit={code.from - 4} />
      </Within>

      <Within from={code.from - 2} to={code.to + 6}>
        <Editor
          rect={{x: 40, y: 215, w: 1000, h: 900}}
          enter={code.from}
          exit={code.to - 4}
          filename="Program.cs"
          lang="C#"
          command={CMD}
          lines={lines}
          edits={EDITS}
          fontSize={26}
          lineHeight={48}
          rows={5}
          termHeight={260}
          highlights={[
            {at: c('sumW'), until: c('sumW') + 20, spans: [at(1, 'Sum')], tone: 'csharp'},
            {at: c('taxW'), until: c('taxW') + 24, spans: [at(2, 'AddTax')], tone: 'csharp'},
          ]}
          runs={[{at: c('ruW') + 2, output: OUT, lineAt: [c('ruW') + 8, c('ruW') + 20]}]}
        />
      </Within>

      <Within from={recap.from} to={recap.to + 4}>
        <Module x={540} y={470} w={760} h={150} tone="csharp" label="Split" labelSize={40} Icon={ShieldCheck} appear={c('tkW')} exit={recap.to - 8} />
        <Tag x={540} y={720} at={c('tkW') + 12} exit={recap.to - 8} text="Then retest" color={CONCEPT.csharp.main} size={38} />
      </Within>

      <Within from={outro.from} to={outro.to + 1}>
        <div style={{position: 'absolute', inset: 0, transform: 'translateY(-60px) scale(0.62)', transformOrigin: '50% 0'}}>
          <EndCard day={5} nextDay={6} nextTitle="Replace Magic Values with Constants" doneAt={c('end') - 40} nextAt={c('plug')} glowAt={c('plug') + 4} compact />
        </div>
      </Within>

      <SeriesBadge pulseAt={c('sumW')} />
      <Captions />

      {[recap.from - 6, outro.from - 6].map((f) => (
        <Sfx key={`w${f}`} at={f} name="whoosh" volume={0.3} />
      ))}
      {['hookW', 'sumW', 'taxW', 'ruW', 'tkW', 'plug'].map((key) => (
        <Sfx key={key} at={c(key)} name="pop" volume={0.22} />
      ))}
      {keyFrames.map((f, i) => (
        <Sfx key={`k${f}`} at={f} name={`key${(i % 4) + 1}`} volume={0.3} />
      ))}
      <Sfx at={c('end')} name="chime" volume={0.32} />
    </ShotProvider>
  );
};
