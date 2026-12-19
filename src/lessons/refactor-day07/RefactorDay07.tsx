/** AI Refactoring Day 7 storyboard: "Upgrade a Dependency with an AI Fix Loop" (timed from cues in script.json). */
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

const CMD = 'dotnet build';
const CODE = [
  'git switch -c upgrade-json',
  'dotnet add package Newtonsoft.Json',
  'dotnet build',
  '# error? paste it to AI, fix, rebuild',
];
const FAIL = 'Build FAILED.\n    1 Error(s)';
const OUT = 'Build succeeded.\n    0 Error(s)';
const at = (row: number, s: string) => ({row, from: CODE[row].indexOf(s), to: CODE[row].indexOf(s) + s.length});
const txt = (line: string): Tok[] => [{t: line, c: line.startsWith('#') ? SYN2.comment : SYN2.plain}];

/** Frame-0 payoff: hook text over the commands and the green build. */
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
        Upgrade without
        <br />
        <span style={{color: col}}>breaking your build</span>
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
        {'git switch -c upgrade-json\ndotnet add package Newtonsoft.Json\ndotnet build'}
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
        ✓ Build succeeded. 0 Error(s)
      </div>
    </>
  );
};

export const RefactorDay07: React.FC = () => {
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
      {at: 'errW', pose: {point: [400, 700]}},
      {at: 'line:ru:end', pose: 'openToViewer'},
      {at: recap.from, pose: 'explain'},
      {at: outro.from, pose: 'explain'},
      {at: 'end', pose: 'wave'},
    ],
    smile: [
      {at: 0, v: 0.55},
      {at: 'grW', v: 0.9},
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
          filename="upgrade.sh"
          lang="Bash"
          command={CMD}
          lines={lines}
          edits={EDITS}
          fontSize={26}
          lineHeight={48}
          rows={4}
          termHeight={260}
          highlights={[
            {at: c('hiW'), until: c('hiW') + 40, spans: [at(1, 'Newtonsoft.Json')], tone: 'csharp'},
            {at: c('errW'), until: c('errW') + 40, spans: [at(3, 'error')], tone: 'csharp'},
          ]}
          runs={[
            {at: c('errW') + 20, output: FAIL, lineAt: [c('errW') + 26, c('errW') + 34]},
            {at: c('grW') + 2, output: OUT, lineAt: [c('grW') + 8, c('grW') + 20]},
          ]}
        />
      </Within>

      <Within from={recap.from} to={recap.to + 4}>
        <Module x={540} y={470} w={760} h={150} tone="csharp" label="Fix loop" labelSize={40} Icon={ShieldCheck} appear={c('tkW')} exit={recap.to - 8} />
        <Tag x={540} y={720} at={c('tkW') + 12} exit={recap.to - 8} text="Until green" color={CONCEPT.csharp.main} size={38} />
      </Within>

      <Within from={outro.from} to={outro.to + 1}>
        <div style={{position: 'absolute', inset: 0, transform: 'translateY(-60px) scale(0.62)', transformOrigin: '50% 0'}}>
          <EndCard day={7} nextDay={8} nextTitle="Migrate a Codebase in Batches" doneAt={c('end') - 40} nextAt={c('plug')} glowAt={c('plug') + 4} compact />
        </div>
      </Within>

      <SeriesBadge pulseAt={c('errW')} />
      <Captions />

      {[recap.from - 6, outro.from - 6].map((f) => (
        <Sfx key={`w${f}`} at={f} name="whoosh" volume={0.3} />
      ))}
      {['hookW', 'errW', 'grW', 'tkW', 'plug'].map((key) => (
        <Sfx key={key} at={c(key)} name="pop" volume={0.22} />
      ))}
      {keyFrames.map((f, i) => (
        <Sfx key={`k${f}`} at={f} name={`key${(i % 4) + 1}`} volume={0.3} />
      ))}
      <Sfx at={c('end')} name="chime" volume={0.32} />
    </ShotProvider>
  );
};
