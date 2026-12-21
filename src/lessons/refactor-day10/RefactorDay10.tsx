/** AI Refactoring Day 10 storyboard: "Prove a Refactor Changed No Behavior" (timed from cues in script.json). */
import React from 'react';
import {Equal} from 'lucide-react';
import {useCurrentFrame} from 'remotion';
import {Captions} from '../../components/Captions';
import {cs, Editor, editorKeyFrames, EdLine, EdEdit, SYN2} from '../../components/Editor';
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

/** Compiles as a top-level Program.cs; with ">=" it prints "100: 100 vs 90", with ">" it prints "0 different". */
const CODE = [
  'int Old(int t) {',
  '  if (t > 100) return t - 10;',
  '  return t;',
  '}',
  'int New(int t) => t >= 100 ? t - 10 : t;',
  'var diff = 0;',
  'for (var t = 0; t <= 1000; t++)',
  '  if (Old(t) != New(t)) {',
  '    diff++;',
  '    Console.WriteLine($"{t}: {Old(t)} vs {New(t)}");',
  '  }',
  'Console.WriteLine($"{diff} different");',
];
const span = (row: number, s: string) => ({from: CODE[row].indexOf(s), to: CODE[row].indexOf(s) + s.length});
const at = (row: number, s: string) => ({row, ...span(row, s)});

/** Frame-0 payoff: hook text over the compare loop and its clean result. */
const Payoff: React.FC<{exit: number}> = ({exit}) => {
  const frame = useCurrentFrame();
  const out = ramp(frame, exit, 10);
  const col = CONCEPT.csharp.main;
  const box = {
    position: 'absolute' as const,
    left: 70,
    width: 940,
    boxSizing: 'border-box' as const,
    borderRadius: 28,
    background: 'rgba(14,14,42,0.94)',
    opacity: 1 - out,
    fontFamily: FONT.mono,
    fontVariantLigatures: 'none' as const,
    whiteSpace: 'pre' as const,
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
          fontSize: 86,
          lineHeight: 1.08,
          color: C.paper,
          opacity: 1 - out,
          textShadow: '0 6px 30px rgba(0,0,0,0.6)',
        }}
      >
        AI refactored it.
        <br />
        <span style={{color: col}}>Same behavior?</span>
      </div>
      <div style={{...box, top: 450, padding: '26px 34px', border: '2px solid rgba(214,208,255,0.2)', fontSize: 40, lineHeight: 1.55}}>
        {['for (var t = 0; t <= 1000; t++)', '  if (Old(t) != New(t))', '    diff++;'].map((line) => (
          <div key={line}>
            {cs(line).map((tok, i) => (
              <span key={i} style={{color: tok.c}}>
                {tok.t}
              </span>
            ))}
          </div>
        ))}
      </div>
      <div style={{...box, top: 730, padding: '24px 34px', border: `4px solid ${col}`, boxShadow: `0 0 40px ${hexA(col, 0.35)}`}}>
        <div style={{fontSize: 34, color: C.muted}}>{'> dotnet run'}</div>
        <div style={{fontSize: 76, fontWeight: 700, color: C.paper, marginTop: 6}}>0 different</div>
        <div style={{fontFamily: FONT.display, fontWeight: 800, fontSize: 44, color: col, marginTop: 8}}>✓ 1,001 inputs compared</div>
      </div>
    </>
  );
};

export const RefactorDay10: React.FC = () => {
  const {c, scene} = useCues();
  const code = scene('code');
  const recap = scene('recap');
  const outro = scene('outro');

  const shots: ShotKey[] = [
    {at: 0, shot: 'code'},
    {at: recap.from - 6, shot: 'teach', dur: 26},
    {at: outro.from - 6, shot: 'outro', dur: 28},
  ];

  const EDITS: EdEdit[] = [{at: c('fixW'), row: 4, ...span(4, '>='), text: '>', color: SYN2.punct}];

  // Old and New are already there; the compare loop types in.
  const lines: EdLine[] = CODE.map((t, i) => ({
    tokens: cs(t),
    typeAt: i < 5 ? undefined : i === 5 ? c('newW') + 8 : 'chain',
    speed: 0.55,
  }));

  const run1 = c('runW') + 4;
  const run2 = c('againW');

  const direction: Direction = {
    gestures: [
      {at: 0, pose: 'explain'},
      {at: 'hookW', pose: 'shrug'},
      {at: code.from, pose: 'explain'},
      {at: 'loopW', pose: {point: [400, 600]}},
      {at: 'badW', pose: 'shrug'},
      {at: 'fixW', pose: {point: [500, 450]}},
      {at: 'zeroW', pose: 'openToViewer'},
      {at: recap.from, pose: 'explain'},
      {at: outro.from, pose: 'explain'},
      {at: 'end', pose: 'wave'},
    ],
    smile: [
      {at: 0, v: 0.55},
      {at: 'badW', v: 0.35},
      {at: 'zeroW', v: 0.9},
      {at: 'line:tk', v: 0.7},
      {at: 'line:bye', v: 0.9},
    ],
    brows: [
      {at: 'line:hook', v: 0.7, hold: 40},
      {at: 'badW', v: 0.8, hold: 30},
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
          rect={{x: 40, y: 215, w: 1000, h: 920}}
          enter={code.from}
          exit={code.to - 4}
          filename="Program.cs"
          lang="C#"
          command="dotnet run"
          lines={lines}
          edits={EDITS}
          fontSize={28}
          lineHeight={45}
          rows={12}
          termHeight={240}
          highlights={[
            {at: c('keepW'), until: c('newW'), spans: [{row: 0, rowEnd: 3, from: 0, to: CODE[1].length}], label: 'old', tone: 'csharp'},
            {at: c('newW'), until: c('newW') + 36, spans: [at(4, CODE[4])], tone: 'api'},
            {at: c('loopW'), until: run1, spans: [at(6, 't = 0; t <= 1000')], tone: 'csharp'},
            {at: c('badW'), until: c('fixW'), spans: [at(4, '>=')], tone: 'api'},
            {at: c('fixW') + 14, until: run2 + 20, spans: [{row: 4, from: CODE[4].indexOf('>='), to: CODE[4].indexOf('>=') + 1}], tone: 'csharp'},
          ]}
          runs={[
            {at: run1, output: '100: 100 vs 90\n1 different', lineAt: [run1 + 14, run1 + 20]},
            {at: run2, output: '0 different'},
          ]}
        />
      </Within>

      <Within from={recap.from} to={recap.to + 4}>
        <Module x={540} y={470} w={760} h={150} tone="csharp" label="Same in, same out" labelSize={40} Icon={Equal} appear={c('tkW')} exit={recap.to - 8} />
        <Tag x={540} y={720} at={c('tkW') + 20} exit={recap.to - 8} text="Old vs new, then compare" color={CONCEPT.csharp.main} size={38} />
      </Within>

      <Within from={outro.from} to={outro.to + 1}>
        <div style={{position: 'absolute', inset: 0, transform: 'translateY(-60px) scale(0.62)', transformOrigin: '50% 0'}}>
          <EndCard day={10} nextDay={1} nextTitle="Write Your First SKILL.md" doneAt={c('end') - 40} nextAt={c('plug')} glowAt={c('plug') + 4} compact />
        </div>
        <Tag x={540} y={350} at={c('plug') + 8} exit={outro.to + 10} text="New series: Agent Skills" color={CONCEPT.csharp.main} size={38} />
      </Within>

      <SeriesBadge pulseAt={c('runW')} />
      <Captions />

      {[recap.from - 6, outro.from - 6].map((f) => (
        <Sfx key={`w${f}`} at={f} name="whoosh" volume={0.3} />
      ))}
      {['hookW', 'runW', 'badW', 'zeroW', 'tkW', 'plug'].map((key) => (
        <Sfx key={key} at={c(key)} name="pop" volume={0.22} />
      ))}
      {keyFrames.map((f, i) => (
        <Sfx key={`k${f}`} at={f} name={`key${(i % 4) + 1}`} volume={0.3} />
      ))}
      <Sfx at={c('end')} name="chime" volume={0.32} />
    </ShotProvider>
  );
};
