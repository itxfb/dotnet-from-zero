/** AI Refactoring Day 8 storyboard: "Migrate a Codebase in Batches" (timed from cues in script.json). */
import React from 'react';
import {ShieldCheck} from 'lucide-react';
import {useCurrentFrame} from 'remotion';
import {Captions} from '../../components/Captions';
import type {Tok} from '../../components/CodeEditor';
import {Editor, editorKeyFrames, EdLine, EdEdit, SYN2} from '../../components/Editor';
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

const CMD = 'dotnet test';
const CODE = [
  'git switch -c migrate-batch-1',
  '# AI: migrate only these 5 files',
  'dotnet test',
  'git commit -am "migrate batch 1"',
];
const OUT = 'Passed! Failed: 0, Passed: 12';
const at = (row: number, s: string) => ({row, from: CODE[row].indexOf(s), to: CODE[row].indexOf(s) + s.length});
const txt = (line: string): Tok[] => [{t: line, c: line.startsWith('#') ? SYN2.comment : SYN2.plain}];

/** Frame-0 payoff: hook text over the batch steps and the passing tests. */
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
        Migrate in batches
        <br />
        <span style={{color: col}}>not all at once</span>
      </div>
      <div
        style={{
          ...box,
          top: 500,
          padding: '22px 30px',
          border: `3px solid ${hexA(col, 0.8)}`,
          boxShadow: `0 0 36px ${hexA(col, 0.3)}`,
          fontFamily: FONT.mono,
          fontSize: 36,
          color: C.paper,
          lineHeight: 1.5,
          whiteSpace: 'pre',
        }}
      >
        {'# AI: migrate only these 5 files\ndotnet test\ngit commit -am "migrate batch 1"'}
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
        ✓ Passed! Failed: 0, Passed: 12
      </div>
    </>
  );
};

export const RefactorDay08: React.FC = () => {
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
    tokens: txt(t),
    typeAt: i === 0 ? code.from + 2 : 'chain',
    speed: 0.08,
  }));

  const direction: Direction = {
    gestures: [
      {at: 0, pose: 'explain'},
      {at: 'hookW', pose: 'shrug'},
      {at: code.from, pose: 'explain'},
      {at: 'hiW', pose: {point: [400, 400]}},
      {at: 'teW', pose: {point: [400, 700]}},
      {at: 'line:ru:end', pose: 'openToViewer'},
      {at: recap.from, pose: 'explain'},
      {at: outro.from, pose: 'explain'},
      {at: 'end', pose: 'wave'},
    ],
    smile: [
      {at: 0, v: 0.55},
      {at: 'coW', v: 0.9},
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
          filename="migrate.sh"
          lang="Bash"
          command={CMD}
          lines={lines}
          edits={EDITS}
          fontSize={26}
          lineHeight={48}
          rows={4}
          termHeight={260}
          highlights={[
            {at: c('hiW'), until: c('hiW') + 40, spans: [at(1, 'only these 5 files')], tone: 'csharp'},
            {at: c('teW'), until: c('teW') + 40, spans: [at(2, 'dotnet test')], tone: 'csharp'},
            {at: c('coW'), until: c('coW') + 40, spans: [at(3, 'git commit')], tone: 'csharp'},
          ]}
          runs={[{at: c('teW') + 20, output: OUT, lineAt: [c('teW') + 26, c('teW') + 34]}]}
        />
      </Within>

      <Within from={recap.from} to={recap.to + 4}>
        <Module x={540} y={470} w={760} h={150} tone="csharp" label="Batch loop" labelSize={40} Icon={ShieldCheck} appear={c('tkW')} exit={recap.to - 8} />
        <Tag x={540} y={720} at={c('tkW') + 12} exit={recap.to - 8} text="Small, tested steps" color={CONCEPT.csharp.main} size={38} />
      </Within>

      <Within from={outro.from} to={outro.to + 1}>
        <div style={{position: 'absolute', inset: 0, transform: 'translateY(-60px) scale(0.62)', transformOrigin: '50% 0'}}>
          <EndCard day={8} nextDay={9} nextTitle="Delete Dead Code with AI Evidence" doneAt={c('end') - 40} nextAt={c('plug')} glowAt={c('plug') + 4} compact />
        </div>
      </Within>

      <SeriesBadge pulseAt={c('teW')} />
      <Captions />

      {[recap.from - 6, outro.from - 6].map((f) => (
        <Sfx key={`w${f}`} at={f} name="whoosh" volume={0.3} />
      ))}
      {['hookW', 'teW', 'coW', 'tkW', 'plug'].map((key) => (
        <Sfx key={key} at={c(key)} name="pop" volume={0.22} />
      ))}
      {keyFrames.map((f, i) => (
        <Sfx key={`k${f}`} at={f} name={`key${(i % 4) + 1}`} volume={0.3} />
      ))}
      <Sfx at={c('end')} name="chime" volume={0.32} />
    </ShotProvider>
  );
};
